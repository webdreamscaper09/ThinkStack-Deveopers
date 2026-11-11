import "server-only";
import { createHash, randomBytes } from "node:crypto";
import type { NextRequest, NextResponse } from "next/server";
import { db } from "./supabase";
import { checkSameOrigin, errorResponse } from "./http";

export const SESSION_COOKIE = "ts_admin_session";
/** Absolute session lifetime. */
export const SESSION_TTL_SECONDS = 60 * 60 * 8;
/** Session is dropped if unused for this long. */
export const SESSION_IDLE_SECONDS = 60 * 60 * 2;

export interface AdminIdentity {
  id: string;
  name: string;
  email: string;
  role: string;
  sessionId: string;
}

export function hashToken(token: string): string {
  return createHash("sha256").update(token).digest("hex");
}

export async function createSession(adminId: string, ip: string, userAgent: string | null) {
  const token = randomBytes(32).toString("base64url"); // 256 bits of entropy
  const expiresAt = new Date(Date.now() + SESSION_TTL_SECONDS * 1000);

  const { error } = await db().from("admin_sessions").insert({
    admin_id: adminId,
    token_hash: hashToken(token), // only the hash is persisted
    expires_at: expiresAt.toISOString(),
    ip_address: ip,
    user_agent: userAgent?.slice(0, 300) ?? null,
  });
  if (error) throw new Error("Could not create session.");

  return { token, expiresAt };
}

export function setSessionCookie(response: NextResponse, token: string, expiresAt: Date) {
  response.cookies.set(SESSION_COOKIE, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "strict",
    path: "/",
    expires: expiresAt,
  });
}

export function clearSessionCookie(response: NextResponse) {
  response.cookies.set(SESSION_COOKIE, "", {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "strict",
    path: "/",
    maxAge: 0,
  });
}

/** Validates a raw cookie token against the database. Returns null if invalid. */
export async function validateSessionToken(token: string | undefined | null): Promise<AdminIdentity | null> {
  if (!token || token.length < 32 || token.length > 128) return null;

  const { data: session } = await db()
    .from("admin_sessions")
    .select("id, admin_id, expires_at, last_seen_at, revoked_at")
    .eq("token_hash", hashToken(token))
    .maybeSingle();

  if (!session || session.revoked_at) return null;

  const now = Date.now();
  if (new Date(session.expires_at).getTime() <= now) return null;
  if (now - new Date(session.last_seen_at).getTime() > SESSION_IDLE_SECONDS * 1000) return null;

  const { data: admin } = await db()
    .from("admin_users")
    .select("id, name, email, role, is_active")
    .eq("id", session.admin_id)
    .maybeSingle();

  if (!admin || !admin.is_active) return null;

  // Refresh idle timer at most once a minute to limit writes.
  if (now - new Date(session.last_seen_at).getTime() > 60_000) {
    await db().from("admin_sessions").update({ last_seen_at: new Date().toISOString() }).eq("id", session.id);
  }

  return { id: admin.id, name: admin.name, email: admin.email, role: admin.role, sessionId: session.id };
}

type AuthResult = { ok: true; admin: AdminIdentity } | { ok: false; response: NextResponse };

/**
 * Guard for every protected admin endpoint. Validates the session server-side and,
 * for state-changing methods, the request origin (CSRF).
 */
export async function requireAdmin(request: NextRequest): Promise<AuthResult> {
  const method = request.method.toUpperCase();
  if (method !== "GET" && method !== "HEAD" && !checkSameOrigin(request, true)) {
    return { ok: false, response: errorResponse(403, "Cross-site request blocked.") };
  }

  const admin = await validateSessionToken(request.cookies.get(SESSION_COOKIE)?.value);
  if (!admin) {
    const response = errorResponse(401, "Authentication required.");
    clearSessionCookie(response);
    return { ok: false, response };
  }
  return { ok: true, admin };
}

export async function revokeSession(sessionId: string) {
  await db()
    .from("admin_sessions")
    .update({ revoked_at: new Date().toISOString() })
    .eq("id", sessionId)
    .is("revoked_at", null);
}

export async function revokeAllSessionsForAdmin(adminId: string, exceptSessionId?: string) {
  let query = db()
    .from("admin_sessions")
    .update({ revoked_at: new Date().toISOString() })
    .eq("admin_id", adminId)
    .is("revoked_at", null);
  if (exceptSessionId) query = query.neq("id", exceptSessionId);
  await query;
}
