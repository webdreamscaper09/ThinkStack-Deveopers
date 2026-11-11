# Supabase Setup Guide

ThinkStack Developers uses **Supabase PostgreSQL as a database only** (no Supabase Auth or Supabase client-side queries). All privileged database operations run server-side inside Next.js Route Handlers and Server Components via `src/lib/server/supabase.ts` using `SUPABASE_SECRET_KEY`.

---

## 1. Environment Variables

Copy `.env.example` to `.env.local` and populate all values from your Supabase Dashboard (**Project Settings → API** and **Project Settings → Database**):

```env
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=
SUPABASE_SECRET_KEY=
SUPABASE_DB_PASSWORD=
ADMIN_SETUP_EMAIL=
ADMIN_SETUP_PASSWORD=
```

> **Security Rule:** Never expose `SUPABASE_SECRET_KEY` or `SUPABASE_DB_PASSWORD` in client-side code (`NEXT_PUBLIC_*`), Git commits, logs, or API responses. `.env.local` is ignored by `.gitignore`.

### IPv4 / Pooler Override (If Needed)
If your local machine or network cannot reach the direct IPv6 host (`db.<project-ref>.supabase.co`), set the Supabase Session Pooler overrides in `.env.local` for running scripts (`npm run db:migrate` and `npm run admin:create`):

```env
SUPABASE_DB_HOST=aws-1-<region>.pooler.supabase.com
SUPABASE_DB_USER=postgres.<project-ref>
```

---

## 2. Running SQL Migrations

Migrations are version-controlled under `supabase/migrations/` and applied in order by `scripts/migrate.mjs`, which records applied filenames in `public.schema_migrations`:

```bash
npm run db:migrate
```

You can also inspect or run `supabase/migrations/20261111000001_initial_schema.sql` directly via the Supabase SQL Editor if needed, though `npm run db:migrate` is recommended so `schema_migrations` stays synchronized.

---

## 3. Row Level Security (RLS)

All tables in `public` have RLS enabled (`ALTER TABLE ... ENABLE ROW LEVEL SECURITY`) with **no public/anon policies** and all privileges revoked from `anon` and `authenticated` roles. Only `service_role` (used exclusively server-side via `SUPABASE_SECRET_KEY`) can read or write data.

---

## 4. Running Locally

```bash
npm install
npm run db:migrate
npm run admin:create
npm run dev
```

Visit:
- Public site: `http://localhost:3000`
- Admin login: `http://localhost:3000/admin/login`
