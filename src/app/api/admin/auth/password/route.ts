import { NextResponse, type NextRequest } from "next/server";
import bcrypt from "bcryptjs";
import { db } from "@/lib/server/supabase";
import { requireAdmin, revokeAllSessionsForAdmin } from "@/lib/server/auth";
import { rateLimit } from "@/lib/server/rate-limit";
import { errorResponse, json, parseJson, safeHandler } from "@/lib/server/http";
import { changePasswordSchema } from "@/lib/validation";

export const POST = safeHandler(async (request: NextRequest): Promise<NextResponse> => {
  const auth = await requireAdmin(request);
  if (!auth.ok) return auth.response;

  if (!(await rateLimit(`pwd-change:${auth.admin.id}`, 5, 15 * 60))) {
    return errorResponse(429, "Too many attempts. Please try again later.");
  }

  const parsed = await parseJson(request, changePasswordSchema);
  if (!parsed.ok) return parsed.response;
  const { currentPassword, newPassword } = parsed.data;

  const { data: row } = await db()
    .from("admin_users")
    .select("password_hash")
    .eq("id", auth.admin.id)
    .single();

  if (!row || !(await bcrypt.compare(currentPassword, row.password_hash))) {
    return errorResponse(400, "Current password is incorrect.", { fields: { currentPassword: "Incorrect password." } });
  }

  const hash = await bcrypt.hash(newPassword, 12);
  const { error } = await db().from("admin_users").update({ password_hash: hash }).eq("id", auth.admin.id);
  if (error) return errorResponse(500, "Could not update password.");

  // Sign out every other device.
  await revokeAllSessionsForAdmin(auth.admin.id, auth.admin.sessionId);
  return json({ success: true });
});
