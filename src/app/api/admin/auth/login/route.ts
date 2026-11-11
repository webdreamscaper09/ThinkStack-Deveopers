import { randomBytes } from "node:crypto";
import { NextResponse, type NextRequest } from "next/server";
import bcrypt from "bcryptjs";
import { db } from "@/lib/server/supabase";
import {
  createSession,
  setSessionCookie,
} from "@/lib/server/auth";
import {
  rateLimit,
  rateLimitCount,
  rateLimitRecord,
  rateLimitReset,
} from "@/lib/server/rate-limit";
import {
  checkSameOrigin,
  errorResponse,
  getClientIp,
  json,
  parseJson,
  safeHandler,
} from "@/lib/server/http";
import { loginSchema } from "@/lib/validation";

const WINDOW_SECONDS = 15 * 60;
const MAX_FAILURES_PER_EMAIL = 5;
const MAX_ATTEMPTS_PER_IP = 20;

// Real (random) bcrypt hash so unknown e-mails cost the same time as wrong passwords (no user enumeration).
const DUMMY_HASH = bcrypt.hashSync(randomBytes(16).toString("hex"), 12);

export const POST = safeHandler(async (request: NextRequest): Promise<NextResponse> => {
  if (!checkSameOrigin(request, true)) return errorResponse(403, "Cross-site request blocked.");

  const ip = getClientIp(request);
  const retryHeaders = { "Retry-After": String(WINDOW_SECONDS) };

  if (!(await rateLimit(`login-ip:${ip}`, MAX_ATTEMPTS_PER_IP, WINDOW_SECONDS))) {
    return errorResponse(429, "Too many login attempts. Please try again later.", undefined, retryHeaders);
  }

  const parsed = await parseJson(request, loginSchema);
  if (!parsed.ok) return parsed.response;
  const { email, password } = parsed.data;

  const emailBucket = `login-email:${email}`;
  if ((await rateLimitCount(emailBucket, WINDOW_SECONDS)) >= MAX_FAILURES_PER_EMAIL) {
    return errorResponse(429, "Too many failed attempts. Please try again later.", undefined, retryHeaders);
  }

  const { data: admin } = await db()
    .from("admin_users")
    .select("id, name, email, role, password_hash, is_active")
    .eq("email", email)
    .maybeSingle();

  const passwordOk = await bcrypt.compare(password, admin?.password_hash ?? DUMMY_HASH);

  if (!admin || !admin.is_active || !passwordOk) {
    await rateLimitRecord(emailBucket);
    return errorResponse(401, "Invalid email or password.");
  }

  await rateLimitReset(emailBucket);

  const { token, expiresAt } = await createSession(admin.id, ip, request.headers.get("user-agent"));
  await db().from("admin_users").update({ last_login_at: new Date().toISOString() }).eq("id", admin.id);

  const response = json({
    success: true,
    admin: { id: admin.id, name: admin.name, email: admin.email, role: admin.role },
  });
  setSessionCookie(response, token, expiresAt);
  return response;
});
