import { NextResponse, type NextRequest } from "next/server";
import { db } from "@/lib/server/supabase";
import { requireAdmin } from "@/lib/server/auth";
import { errorResponse, isUuid, json, parseJson, safeHandler } from "@/lib/server/http";
import { followUpCreateSchema } from "@/lib/validation";

type Ctx = { params: Promise<{ id: string }> };

export const GET = safeHandler(async (request: NextRequest, { params }: Ctx): Promise<NextResponse> => {
  const auth = await requireAdmin(request);
  if (!auth.ok) return auth.response;

  const { id } = await params;
  if (!isUuid(id)) return errorResponse(400, "Invalid inquiry id.");

  const { data, error } = await db()
    .from("follow_ups")
    .select("*")
    .eq("inquiry_id", id)
    .order("follow_up_date", { ascending: true });
  if (error) throw new Error(error.message);

  return json({ success: true, items: data });
});

export const POST = safeHandler(async (request: NextRequest, { params }: Ctx): Promise<NextResponse> => {
  const auth = await requireAdmin(request);
  if (!auth.ok) return auth.response;

  const { id } = await params;
  if (!isUuid(id)) return errorResponse(400, "Invalid inquiry id.");

  const parsed = await parseJson(request, followUpCreateSchema);
  if (!parsed.ok) return parsed.response;

  const { data: inquiry } = await db().from("project_inquiries").select("id").eq("id", id).maybeSingle();
  if (!inquiry) return errorResponse(404, "Inquiry not found.");

  const { data, error } = await db()
    .from("follow_ups")
    .insert({
      inquiry_id: id,
      follow_up_date: parsed.data.followUpDate,
      notes: parsed.data.notes || null,
    })
    .select("*")
    .single();
  if (error) throw new Error(error.message);

  await db().from("inquiry_activity").insert({
    inquiry_id: id,
    activity_type: "follow_up_scheduled",
    description: `Follow-up scheduled for ${new Date(parsed.data.followUpDate).toUTCString()} by ${auth.admin.name}.`,
  });

  return json({ success: true, item: data }, 201);
});
