import { NextResponse, type NextRequest } from "next/server";
import { requireAdmin } from "@/lib/server/auth";
import { json, safeHandler } from "@/lib/server/http";

export const GET = safeHandler(async (request: NextRequest): Promise<NextResponse> => {
  const auth = await requireAdmin(request);
  if (!auth.ok) return auth.response;

  const { id, name, email, role } = auth.admin;
  return json({ success: true, admin: { id, name, email, role } });
});
