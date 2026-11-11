import { NextResponse, type NextRequest } from "next/server";
import { db } from "@/lib/server/supabase";
import { requireAdmin } from "@/lib/server/auth";
import { errorResponse, isUuid, json, parseJson, safeHandler } from "@/lib/server/http";
import { inquiryUpdateSchema } from "@/lib/validation";

type Ctx = { params: Promise<{ id: string }> };

const label = (s: string) => s.replace(/_/g, " ");

export const GET = safeHandler(async (request: NextRequest, { params }: Ctx): Promise<NextResponse> => {
  const auth = await requireAdmin(request);
  if (!auth.ok) return auth.response;

  const { id } = await params;
  if (!isUuid(id)) return errorResponse(400, "Invalid inquiry id.");

  const { data, error } = await db().from("project_inquiries").select("*").eq("id", id).maybeSingle();
  if (error) throw new Error(error.message);
  if (!data) return errorResponse(404, "Inquiry not found.");

  return json({ success: true, item: data });
});

export const PATCH = safeHandler(async (request: NextRequest, { params }: Ctx): Promise<NextResponse> => {
  const auth = await requireAdmin(request);
  if (!auth.ok) return auth.response;

  const { id } = await params;
  if (!isUuid(id)) return errorResponse(400, "Invalid inquiry id.");

  const parsed = await parseJson(request, inquiryUpdateSchema);
  if (!parsed.ok) return parsed.response;
  const input = parsed.data;

  const { data: current, error: findErr } = await db()
    .from("project_inquiries")
    .select("status, admin_notes")
    .eq("id", id)
    .maybeSingle();
  if (findErr) throw new Error(findErr.message);
  if (!current) return errorResponse(404, "Inquiry not found.");

  const patch: Record<string, unknown> = {};
  const activity: { activity_type: string; description: string }[] = [];

  if (input.status !== undefined && input.status !== current.status) {
    patch.status = input.status;
    activity.push({
      activity_type: "status_changed",
      description: `Status changed from ${label(current.status)} to ${label(input.status)} by ${auth.admin.name}.`,
    });
  }
  if (input.adminNotes !== undefined && input.adminNotes !== (current.admin_notes ?? "")) {
    patch.admin_notes = input.adminNotes.length ? input.adminNotes : null;
    activity.push({ activity_type: "notes_updated", description: `Internal notes updated by ${auth.admin.name}.` });
  }

  if (Object.keys(patch).length === 0) {
    const { data } = await db().from("project_inquiries").select("*").eq("id", id).single();
    return json({ success: true, item: data });
  }

  const { data, error } = await db()
    .from("project_inquiries")
    .update(patch)
    .eq("id", id)
    .select("*")
    .single();
  if (error) throw new Error(error.message);

  await db()
    .from("inquiry_activity")
    .insert(activity.map((a) => ({ ...a, inquiry_id: id })));

  return json({ success: true, item: data });
});

export const DELETE = safeHandler(async (request: NextRequest, { params }: Ctx): Promise<NextResponse> => {
  const auth = await requireAdmin(request);
  if (!auth.ok) return auth.response;

  const { id } = await params;
  if (!isUuid(id)) return errorResponse(400, "Invalid inquiry id.");

  // Activity and follow-ups are removed by ON DELETE CASCADE.
  const { data, error } = await db().from("project_inquiries").delete().eq("id", id).select("id").maybeSingle();
  if (error) throw new Error(error.message);
  if (!data) return errorResponse(404, "Inquiry not found.");

  return json({ success: true });
});
