import { NextResponse, type NextRequest } from "next/server";
import { clearSessionCookie, requireAdmin, revokeSession } from "@/lib/server/auth";
import { json, safeHandler } from "@/lib/server/http";

export const POST = safeHandler(async (request: NextRequest): Promise<NextResponse> => {
  const auth = await requireAdmin(request);
  if (!auth.ok) {
    // Already logged out: still clear the cookie and report success.
    if (auth.response.status === 401) {
      const res = json({ success: true });
      clearSessionCookie(res);
      return res;
    }
    return auth.response;
  }

  await revokeSession(auth.admin.sessionId);
  const response = json({ success: true });
  clearSessionCookie(response);
  return response;
});
