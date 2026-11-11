# Admin Authentication & Setup Guide

ThinkStack Developers implements custom server-side admin authentication without Supabase Auth or third-party identity providers.

---

## 1. Security Architecture

- **Password Hashing:** `bcryptjs` with cost factor `12`.
- **Session Tokens:** Cryptographically random 256-bit tokens (`crypto.randomBytes(32).toString("base64url")`).
- **Database Storage:** Only the SHA-256 hash (`token_hash`) is stored in `public.admin_sessions` — raw tokens are never stored in the database or `localStorage`.
- **Cookies:** Stored in an `HttpOnly`, `SameSite=Strict`, `Secure` (in production) cookie named `ts_admin_session`.
- **Session Expiration & Idle Timeout:**
  - Absolute lifetime: **8 hours**
  - Idle timeout: **2 hours** (refreshed at most once per minute on activity)
  - Explicit revocation (`revoked_at`) on logout or password change
- **Brute-Force Protection:** Database-backed rate limiting (`rate_limit_hits`) limits login attempts to **20 per IP / 15 min** and **5 failed attempts per email / 15 min**. Unknown emails run through a dummy `bcrypt.compare` so timing matches real accounts (preventing user enumeration).
- **CSRF Protection:** `checkSameOrigin(request, true)` verifies `Origin` matches `Host` (or `Sec-Fetch-Site: same-origin`) on all state-changing admin requests.
- **Route Protection:**
  - `src/proxy.ts` redirects unauthenticated `/admin/*` browser requests to `/admin/login` and returns `401` on `/api/admin/*` when the session cookie is absent.
  - `src/app/admin/(protected)/layout.tsx` validates the session token against PostgreSQL server-side before rendering any admin layout.
  - Every `/api/admin/*` Route Handler calls `requireAdmin(request)` before touching data.

---

## 2. Creating the First Admin Account

Public registration is disabled. Create your initial admin account using the one-time server-side script:

1. Ensure `ADMIN_SETUP_EMAIL` and `ADMIN_SETUP_PASSWORD` are set in `.env.local` (password must be at least 12 characters with uppercase, lowercase, and a number).
2. Run:

```bash
npm run admin:create
```

The script refuses to overwrite or add an admin once an `admin_users` record already exists unless `--force` is explicitly passed:

```bash
npm run admin:create -- --force
```

When `--force` updates an existing user's password, any active sessions for that admin are automatically revoked.

---

## 3. Changing Your Password

Signed-in administrators can update their password from `/admin/settings`. Changing your password revokes all other active sessions across devices (`revokeAllSessionsForAdmin`).
