// Minimal .env.local loader for the standalone setup scripts (no extra dependency).
import { readFileSync, existsSync } from "node:fs";
import { resolve } from "node:path";

export function loadEnv() {
  for (const file of [".env.local", ".env"]) {
    const p = resolve(process.cwd(), file);
    if (!existsSync(p)) continue;
    for (const raw of readFileSync(p, "utf8").split(/\r?\n/)) {
      const line = raw.trim();
      if (!line || line.startsWith("#")) continue;
      const i = line.indexOf("=");
      if (i === -1) continue;
      const key = line.slice(0, i).trim();
      const value = line.slice(i + 1).trim().replace(/^['"]|['"]$/g, "");
      if (!(key in process.env)) process.env[key] = value;
    }
  }
}

export function projectRef() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  if (!url) throw new Error("NEXT_PUBLIC_SUPABASE_URL is not set.");
  return new URL(url).hostname.split(".")[0];
}

/** Connection settings for the direct Postgres connection (scripts only). */
export function dbConfig() {
  const password = process.env.SUPABASE_DB_PASSWORD;
  if (!password) throw new Error("SUPABASE_DB_PASSWORD is not set.");
  const host = process.env.SUPABASE_DB_HOST || `db.${projectRef()}.supabase.co`;
  const user = process.env.SUPABASE_DB_USER || "postgres";
  return {
    host,
    port: Number(process.env.SUPABASE_DB_PORT || 5432),
    user,
    password,
    database: "postgres",
    ssl: { rejectUnauthorized: false },
    connectionTimeoutMillis: 15000,
  };
}
