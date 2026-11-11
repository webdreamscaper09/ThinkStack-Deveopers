import "server-only";
import { NextResponse, type NextRequest } from "next/server";
import { ZodError, type ZodType } from "zod";

const MAX_BODY_BYTES = 32 * 1024;

export function json(data: unknown, status = 200, headers?: HeadersInit) {
  return NextResponse.json(data, {
    status,
    headers: { "Cache-Control": "no-store", ...headers },
  });
}

export function errorResponse(
  status: number,
  message: string,
  extra?: Record<string, unknown>,
  headers?: HeadersInit
) {
  return json({ success: false, error: message, ...extra }, status, headers);
}

export function getClientIp(request: NextRequest): string {
  const fwd = request.headers.get("x-forwarded-for");
  if (fwd) return fwd.split(",")[0].trim().slice(0, 64);
  return (request.headers.get("x-real-ip") || "unknown").slice(0, 64);
}

/**
 * CSRF defence-in-depth (on top of SameSite=Strict cookies): for state-changing
 * requests the Origin must match the host being requested.
 * `strict` (admin) additionally requires the browser to prove same-origin.
 */
export function checkSameOrigin(request: NextRequest, strict: boolean): boolean {
  const origin = request.headers.get("origin");
  const host = request.headers.get("x-forwarded-host") || request.headers.get("host");

  if (origin) {
    try {
      return !!host && new URL(origin).host === host;
    } catch {
      return false;
    }
  }
  if (!strict) return true;
  return request.headers.get("sec-fetch-site") === "same-origin";
}

type ParseResult<T> = { ok: true; data: T } | { ok: false; response: NextResponse };

export async function parseJson<T>(request: NextRequest, schema: ZodType<T>): Promise<ParseResult<T>> {
  const declared = Number(request.headers.get("content-length") || 0);
  if (declared > MAX_BODY_BYTES) {
    return { ok: false, response: errorResponse(413, "Request body is too large.") };
  }

  let raw: string;
  try {
    raw = await request.text();
  } catch {
    return { ok: false, response: errorResponse(400, "Invalid request body.") };
  }
  if (raw.length > MAX_BODY_BYTES) {
    return { ok: false, response: errorResponse(413, "Request body is too large.") };
  }

  let body: unknown;
  try {
    body = JSON.parse(raw);
  } catch {
    return { ok: false, response: errorResponse(400, "Request body must be valid JSON.") };
  }

  const parsed = schema.safeParse(body);
  if (!parsed.success) {
    return { ok: false, response: validationError(parsed.error) };
  }
  return { ok: true, data: parsed.data };
}

export function validationError(error: ZodError) {
  const fields: Record<string, string> = {};
  for (const issue of error.issues) {
    const key = issue.path.join(".") || "_";
    if (!fields[key]) fields[key] = issue.message;
  }
  return errorResponse(400, "Please check the highlighted fields and try again.", { fields });
}

/** Wraps a handler so unexpected failures never leak internals. */
export function safeHandler<A extends unknown[]>(
  fn: (...args: A) => Promise<NextResponse>
): (...args: A) => Promise<NextResponse> {
  return async (...args: A) => {
    try {
      return await fn(...args);
    } catch (err) {
      if (
        (err && typeof err === "object" && "digest" in err) ||
        (err instanceof Error && err.message.includes("bail out of prerendering"))
      ) {
        throw err;
      }
      const msg = err instanceof Error ? err.message : "unknown error";
      console.error("[api] unhandled error:", msg);
      return errorResponse(500, "Something went wrong. Please try again later.");
    }
  };
}

const UUID_RE = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
export function isUuid(value: string): boolean {
  return UUID_RE.test(value);
}

/** Strips characters that have meaning inside PostgREST `or()` / `ilike` filters. */
export function sanitizeSearch(term: string): string {
  return term.replace(/[,()*%\\:"'`;]/g, " ").replace(/\s+/g, " ").trim().slice(0, 80);
}
