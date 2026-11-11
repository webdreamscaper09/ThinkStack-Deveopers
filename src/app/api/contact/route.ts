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
import { contactSchema } from "@/lib/validation";

export const POST = safeHandler(async (request: NextRequest): Promise<NextResponse> => {
  if (!checkSameOrigin(request, false)) return errorResponse(403, "Cross-site request blocked.");

  const ip = getClientIp(request);
  const allowed = await rateLimit(`contact:${ip}`, 5, 60 * 60);
  if (!allowed) {
    return errorResponse(429, "Too many submissions. Please try again later.", undefined, {
      "Retry-After": "3600",
    });
  }

  const parsed = await parseJson(request, contactSchema);
  if (!parsed.ok) return parsed.response;
  const input = parsed.data;

  // Honeypot: pretend success so bots get no signal, but store nothing.
  if (input.website) return json({ success: true });

  const { error } = await db().from("contacts").insert({
    full_name: input.fullName,
    email: input.email,
    phone: input.phone ?? null,
    subject: input.subject,
    message: input.message,
  });
  if (error) {
    console.error("[contact] insert failed:", error.message);
    return errorResponse(500, "We could not save your message. Please try again.");
  }

  return json({ success: true, message: "Thanks! Your message has been received." }, 201);
});
