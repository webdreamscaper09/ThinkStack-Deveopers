import "server-only";
import { db } from "./supabase";

/** Atomically records a hit; returns false when the bucket is over its limit. */
export async function rateLimit(bucket: string, limit: number, windowSeconds: number): Promise<boolean> {
  const { data, error } = await db().rpc("rate_limit_hit", {
    p_bucket: bucket,
    p_limit: limit,
    p_window_seconds: windowSeconds,
  });
  if (error) {
    // Fail closed on public write endpoints: if limiting is unavailable, refuse.
    console.error("[rate-limit] rpc failed:", error.message);
    return false;
  }
  return data === true;
}

export async function rateLimitCount(bucket: string, windowSeconds: number): Promise<number> {
  const { data, error } = await db().rpc("rate_limit_count", {
    p_bucket: bucket,
    p_window_seconds: windowSeconds,
  });
  if (error) {
    console.error("[rate-limit] count failed:", error.message);
    return Number.MAX_SAFE_INTEGER;
  }
  return Number(data ?? 0);
}

export async function rateLimitRecord(bucket: string): Promise<void> {
  const { error } = await db().rpc("rate_limit_record", { p_bucket: bucket });
  if (error) console.error("[rate-limit] record failed:", error.message);
}

export async function rateLimitReset(bucket: string): Promise<void> {
  const { error } = await db().rpc("rate_limit_reset", { p_bucket: bucket });
  if (error) console.error("[rate-limit] reset failed:", error.message);
}
