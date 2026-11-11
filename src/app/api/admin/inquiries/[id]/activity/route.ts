import { NextResponse, type NextRequest } from "next/server";
import { db } from "@/lib/server/supabase";
import { requireAdmin } from "@/lib/server/auth";
import { errorResponse, isUuid, json, safeHandler } from "@/lib/server/http";

type Ctx = { params: Promise<{ id: string }> };

export const GET = safeHandler(async (request: NextRequest, { params }: Ctx): Promise<NextResponse> => {
  const auth = await requireAdmin(request);
  if (!auth.ok) return auth.response;

  const { id } = await params;
  if (!isUuid(id)) return errorResponse(400, "Invalid inquiry id.");

  const { data, error } = await db()
    .from("inquiry_activity")
    .select("*")
    .eq("inquiry_id", id)
    .order("created_at", { ascending: false })
    .limit(200);
  if (error) throw new Error(error.message);

  return json({ success: true, items: data });
});
