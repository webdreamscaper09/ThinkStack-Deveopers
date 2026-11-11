import { NextResponse, type NextRequest } from "next/server";
import { db } from "@/lib/server/supabase";
import { requireAdmin } from "@/lib/server/auth";
import { errorResponse, isUuid, json, parseJson, safeHandler } from "@/lib/server/http";
import { followUpUpdateSchema } from "@/lib/validation";

type Ctx = { params: Promise<{ id: string }> };

export const PATCH = safeHandler(async (request: NextRequest, { params }: Ctx): Promise<NextResponse> => {
  const auth = await requireAdmin(request);
  if (!auth.ok) return auth.response;

  const { id } = await params;
  if (!isUuid(id)) return errorResponse(400, "Invalid follow-up id.");

  const parsed = await parseJson(request, followUpUpdateSchema);
  if (!parsed.ok) return parsed.response;
  const input = parsed.data;

  const patch: Record<string, unknown> = {};
  if (input.status !== undefined) patch.status = input.status;
  if (input.followUpDate !== undefined) patch.follow_up_date = input.followUpDate;
  if (input.notes !== undefined) patch.notes = input.notes || null;

  const { data, error } = await db().from("follow_ups").update(patch).eq("id", id).select("*").maybeSingle();
  if (error) throw new Error(error.message);
  if (!data) return errorResponse(404, "Follow-up not found.");

  if (input.status !== undefined) {
    await db().from("inquiry_activity").insert({
      inquiry_id: data.inquiry_id,
      activity_type: `follow_up_${input.status}`,
      description: `Follow-up marked ${input.status} by ${auth.admin.name}.`,
    });
  }

  return json({ success: true, item: data });
});

export const DELETE = safeHandler(async (request: NextRequest, { params }: Ctx): Promise<NextResponse> => {
  const auth = await requireAdmin(request);
  if (!auth.ok) return auth.response;

  const { id } = await params;
  if (!isUuid(id)) return errorResponse(400, "Invalid follow-up id.");

  const { data, error } = await db()
    .from("follow_ups")
    .delete()
    .eq("id", id)
    .select("id, inquiry_id")
    .maybeSingle();
  if (error) throw new Error(error.message);
  if (!data) return errorResponse(404, "Follow-up not found.");

  await db().from("inquiry_activity").insert({
    inquiry_id: data.inquiry_id,
    activity_type: "follow_up_deleted",
    description: `A follow-up was deleted by ${auth.admin.name}.`,
  });

  return json({ success: true });
});
