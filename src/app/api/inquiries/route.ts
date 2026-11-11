import { randomInt } from "node:crypto";
import { NextResponse, type NextRequest } from "next/server";
import { db } from "@/lib/server/supabase";
import { rateLimit } from "@/lib/server/rate-limit";
import {
  checkSameOrigin,
  errorResponse,
  getClientIp,
  json,
  parseJson,
  safeHandler,
} from "@/lib/server/http";
import { inquirySchema } from "@/lib/validation";

// Unambiguous alphabet (no 0/O/1/I) for human-friendly reference numbers.
const REF_ALPHABET = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";

function generateReference(): string {
  const d = new Date();
  const date = `${d.getUTCFullYear()}${String(d.getUTCMonth() + 1).padStart(2, "0")}${String(
    d.getUTCDate()
  ).padStart(2, "0")}`;
  let suffix = "";
  for (let i = 0; i < 6; i++) suffix += REF_ALPHABET[randomInt(REF_ALPHABET.length)];
  return `TSD-${date}-${suffix}`;
}

export const POST = safeHandler(async (request: NextRequest): Promise<NextResponse> => {
  if (!checkSameOrigin(request, false)) return errorResponse(403, "Cross-site request blocked.");

  const ip = getClientIp(request);
  const allowed = await rateLimit(`inquiry:${ip}`, 5, 60 * 60);
  if (!allowed) {
    return errorResponse(429, "Too many submissions. Please try again later.", undefined, {
      "Retry-After": "3600",
    });
  }

  const parsed = await parseJson(request, inquirySchema);
  if (!parsed.ok) return parsed.response;
  const input = parsed.data;

  // Honeypot: look successful, store nothing.
  if (input.website) return json({ success: true, referenceNumber: generateReference() });

  // Only whitelisted fields are ever written; status/admin_notes are never client-controlled.
  for (let attempt = 0; attempt < 5; attempt++) {
    const referenceNumber = generateReference();
    const { data, error } = await db()
      .from("project_inquiries")
      .insert({
        reference_number: referenceNumber,
        full_name: input.fullName,
        email: input.email,
        phone: input.phone ?? null,
        company_name: input.company ?? null,
        service: input.service,
        budget: input.budget,
        timeline: input.timeline,
        project_title: input.projectTitle,
        project_details: input.description,
        selected_features: input.selectedFeatures,
      })
      .select("id")
      .single();

    if (error) {
      if (error.code === "23505") continue; // reference collision: try a new one
      console.error("[inquiries] insert failed:", error.message);
      return errorResponse(500, "We could not save your enquiry. Please try again.");
    }

    await db().from("inquiry_activity").insert({
      inquiry_id: data.id,
      activity_type: "created",
      description: "Enquiry submitted through the website project wizard.",
    });

    return json({ success: true, referenceNumber }, 201);
  }

  return errorResponse(500, "We could not save your enquiry. Please try again.");
});
