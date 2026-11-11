import { NextResponse, type NextRequest } from "next/server";
import { db } from "@/lib/server/supabase";
import { requireAdmin } from "@/lib/server/auth";
import { errorResponse, isUuid, json, parseJson, safeHandler } from "@/lib/server/http";
import { contactUpdateSchema } from "@/lib/validation";

type Ctx = { params: Promise<{ id: string }> };

export const GET = safeHandler(async (request: NextRequest, { params }: Ctx): Promise<NextResponse> => {
  const auth = await requireAdmin(request);
  if (!auth.ok) return auth.response;

  const { id } = await params;
  if (!isUuid(id)) return errorResponse(400, "Invalid contact id.");

  const { data, error } = await db().from("contacts").select("*").eq("id", id).maybeSingle();
  if (error) throw new Error(error.message);
  if (!data) return errorResponse(404, "Contact not found.");

  return json({ success: true, item: data });
});

export const PATCH = safeHandler(async (request: NextRequest, { params }: Ctx): Promise<NextResponse> => {
  const auth = await requireAdmin(request);
  if (!auth.ok) return auth.response;

  const { id } = await params;
  if (!isUuid(id)) return errorResponse(400, "Invalid contact id.");

  const parsed = await parseJson(request, contactUpdateSchema);
  if (!parsed.ok) return parsed.response;

  const { data, error } = await db()
    .from("contacts")
    .update({ status: parsed.data.status })
    .eq("id", id)
    .select("*")
    .maybeSingle();
  if (error) throw new Error(error.message);
  if (!data) return errorResponse(404, "Contact not found.");

  return json({ success: true, item: data });
});

export const DELETE = safeHandler(async (request: NextRequest, { params }: Ctx): Promise<NextResponse> => {
  const auth = await requireAdmin(request);
  if (!auth.ok) return auth.response;

  const { id } = await params;
  if (!isUuid(id)) return errorResponse(400, "Invalid contact id.");

  const { data, error } = await db().from("contacts").delete().eq("id", id).select("id").maybeSingle();
  if (error) throw new Error(error.message);
  if (!data) return errorResponse(404, "Contact not found.");

  return json({ success: true });
});
