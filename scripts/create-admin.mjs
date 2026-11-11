// One-time first-admin bootstrap. Reads ADMIN_SETUP_EMAIL / ADMIN_SETUP_PASSWORD from the
// environment (never from source code). Refuses to run if an admin already exists unless
// --force is passed.
// Usage: npm run admin:create
import bcrypt from "bcryptjs";
import pg from "pg";
import { loadEnv, dbConfig } from "./env.mjs";

loadEnv();

const email = (process.env.ADMIN_SETUP_EMAIL || "").trim().toLowerCase();
const password = process.env.ADMIN_SETUP_PASSWORD || "";
const name = (process.env.ADMIN_SETUP_NAME || "ThinkStack Admin").trim();
const force = process.argv.includes("--force");

if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
  console.error("ADMIN_SETUP_EMAIL is missing or invalid.");
  process.exit(1);
}
if (
  password.length < 12 ||
  !/[a-z]/.test(password) ||
  !/[A-Z]/.test(password) ||
  !/[0-9]/.test(password)
) {
  console.error(
    "ADMIN_SETUP_PASSWORD must be at least 12 characters and include upper-case, lower-case and a number."
  );
  process.exit(1);
}

const client = new pg.Client(dbConfig());
await client.connect();

try {
  const { rows } = await client.query("select count(*)::int as n from public.admin_users");
  if (rows[0].n > 0 && !force) {
    console.error("An admin user already exists. Re-run with --force to add or update one.");
    process.exit(1);
  }

  const hash = await bcrypt.hash(password, 12);
  const res = await client.query(
    `insert into public.admin_users (name, email, password_hash, role)
     values ($1, $2, $3, 'owner')
     on conflict (email) do update
       set password_hash = excluded.password_hash, is_active = true
     returning id, email`,
    [name, email, hash]
  );
  // Invalidate any existing sessions for this admin when the password is (re)set.
  await client.query(
    "update public.admin_sessions set revoked_at = now() where admin_id = $1 and revoked_at is null",
    [res.rows[0].id]
  );
  console.log(`Admin ready: ${res.rows[0].email}`);
} finally {
  await client.end();
}
