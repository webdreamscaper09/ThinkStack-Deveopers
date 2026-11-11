-- ThinkStack Developers — initial backend schema
-- Supabase Postgres is used as a plain database only (no Supabase Auth).
-- All privileged access happens server-side with the secret (service_role) key.

create extension if not exists pgcrypto;

-- ---------------------------------------------------------------------------
-- Shared trigger: keep updated_at current
-- ---------------------------------------------------------------------------
create or replace function public.set_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

-- ---------------------------------------------------------------------------
-- admin_users
-- ---------------------------------------------------------------------------
create table public.admin_users (
  id            uuid primary key default gen_random_uuid(),
  name          text not null check (char_length(name) between 1 and 120),
  email         text not null unique check (email = lower(email) and char_length(email) <= 254),
  password_hash text not null,
  role          text not null default 'admin' check (role in ('owner', 'admin')),
  is_active     boolean not null default true,
  created_at    timestamptz not null default now(),
  updated_at    timestamptz not null default now(),
  last_login_at timestamptz
);

create trigger admin_users_set_updated_at
  before update on public.admin_users
  for each row execute function public.set_updated_at();

-- ---------------------------------------------------------------------------
-- admin_sessions (only the SHA-256 hash of the session token is stored)
-- ---------------------------------------------------------------------------
create table public.admin_sessions (
  id           uuid primary key default gen_random_uuid(),
  admin_id     uuid not null references public.admin_users (id) on delete cascade,
  token_hash   text not null unique,
  created_at   timestamptz not null default now(),
  expires_at   timestamptz not null,
  last_seen_at timestamptz not null default now(),
  revoked_at   timestamptz,
  ip_address   text,
  user_agent   text
);

create index admin_sessions_admin_id_idx on public.admin_sessions (admin_id);
create index admin_sessions_expires_at_idx on public.admin_sessions (expires_at);

-- ---------------------------------------------------------------------------
-- contacts
-- ---------------------------------------------------------------------------
create table public.contacts (
  id         uuid primary key default gen_random_uuid(),
  full_name  text not null check (char_length(full_name) between 1 and 120),
  email      text not null check (char_length(email) <= 254),
  phone      text check (phone is null or char_length(phone) <= 40),
  subject    text not null check (char_length(subject) between 1 and 200),
  message    text not null check (char_length(message) between 1 and 5000),
  status     text not null default 'new' check (status in ('new', 'read', 'replied', 'archived')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index contacts_email_idx on public.contacts (lower(email));
create index contacts_status_idx on public.contacts (status);
create index contacts_created_at_idx on public.contacts (created_at desc);

create trigger contacts_set_updated_at
  before update on public.contacts
  for each row execute function public.set_updated_at();

-- ---------------------------------------------------------------------------
-- project_inquiries
-- ---------------------------------------------------------------------------
create table public.project_inquiries (
  id                uuid primary key default gen_random_uuid(),
  reference_number  text not null unique,
  full_name         text not null check (char_length(full_name) between 1 and 120),
  email             text not null check (char_length(email) <= 254),
  phone             text check (phone is null or char_length(phone) <= 40),
  company_name      text check (company_name is null or char_length(company_name) <= 160),
  service           text not null check (char_length(service) between 1 and 120),
  budget            text not null check (char_length(budget) between 1 and 80),
  timeline          text not null check (char_length(timeline) between 1 and 80),
  project_title     text check (project_title is null or char_length(project_title) <= 200),
  project_details   text not null check (char_length(project_details) between 1 and 5000),
  selected_features jsonb not null default '[]'::jsonb check (jsonb_typeof(selected_features) = 'array'),
  status            text not null default 'new'
                      check (status in ('new', 'reviewing', 'contacted', 'in_progress', 'completed', 'rejected')),
  admin_notes       text check (admin_notes is null or char_length(admin_notes) <= 10000),
  created_at        timestamptz not null default now(),
  updated_at        timestamptz not null default now()
);

create index project_inquiries_email_idx on public.project_inquiries (lower(email));
create index project_inquiries_status_idx on public.project_inquiries (status);
create index project_inquiries_service_idx on public.project_inquiries (service);
create index project_inquiries_created_at_idx on public.project_inquiries (created_at desc);

create trigger project_inquiries_set_updated_at
  before update on public.project_inquiries
  for each row execute function public.set_updated_at();

-- ---------------------------------------------------------------------------
-- inquiry_activity
-- ---------------------------------------------------------------------------
create table public.inquiry_activity (
  id            uuid primary key default gen_random_uuid(),
  inquiry_id    uuid not null references public.project_inquiries (id) on delete cascade,
  activity_type text not null check (char_length(activity_type) between 1 and 60),
  description   text not null check (char_length(description) between 1 and 1000),
  created_at    timestamptz not null default now()
);

create index inquiry_activity_inquiry_id_created_idx
  on public.inquiry_activity (inquiry_id, created_at desc);

-- ---------------------------------------------------------------------------
-- follow_ups
-- ---------------------------------------------------------------------------
create table public.follow_ups (
  id             uuid primary key default gen_random_uuid(),
  inquiry_id     uuid not null references public.project_inquiries (id) on delete cascade,
  follow_up_date timestamptz not null,
  notes          text check (notes is null or char_length(notes) <= 2000),
  status         text not null default 'pending' check (status in ('pending', 'completed', 'cancelled')),
  created_at     timestamptz not null default now(),
  updated_at     timestamptz not null default now()
);

create index follow_ups_inquiry_id_idx on public.follow_ups (inquiry_id);
create index follow_ups_status_idx on public.follow_ups (status);
create index follow_ups_date_idx on public.follow_ups (follow_up_date);
create index follow_ups_created_at_idx on public.follow_ups (created_at desc);

create trigger follow_ups_set_updated_at
  before update on public.follow_ups
  for each row execute function public.set_updated_at();

-- ---------------------------------------------------------------------------
-- Rate limiting (DB-backed so it works across serverless instances)
-- ---------------------------------------------------------------------------
create table public.rate_limit_hits (
  id         bigint generated always as identity primary key,
  bucket     text not null,
  created_at timestamptz not null default now()
);

create index rate_limit_hits_bucket_created_idx on public.rate_limit_hits (bucket, created_at desc);

-- Atomically records a hit and returns true if it is within the limit.
create or replace function public.rate_limit_hit(
  p_bucket text,
  p_limit integer,
  p_window_seconds integer
)
returns boolean
language plpgsql
as $$
declare
  v_count integer;
begin
  perform pg_advisory_xact_lock(hashtext(p_bucket));

  delete from public.rate_limit_hits
   where created_at < now() - interval '1 day';

  select count(*) into v_count
    from public.rate_limit_hits
   where bucket = p_bucket
     and created_at > now() - make_interval(secs => p_window_seconds);

  if v_count >= p_limit then
    return false;
  end if;

  insert into public.rate_limit_hits (bucket) values (p_bucket);
  return true;
end;
$$;

-- Counts hits in a window without recording (used for failed-login throttling).
create or replace function public.rate_limit_count(
  p_bucket text,
  p_window_seconds integer
)
returns integer
language sql
stable
as $$
  select count(*)::integer
    from public.rate_limit_hits
   where bucket = p_bucket
     and created_at > now() - make_interval(secs => p_window_seconds);
$$;

create or replace function public.rate_limit_record(p_bucket text)
returns void
language sql
as $$
  insert into public.rate_limit_hits (bucket) values (p_bucket);
$$;

create or replace function public.rate_limit_reset(p_bucket text)
returns void
language sql
as $$
  delete from public.rate_limit_hits where bucket = p_bucket;
$$;

-- ---------------------------------------------------------------------------
-- Row Level Security: deny-by-default. No policies are created, so the anon and
-- authenticated roles can never read or write. The server uses the secret
-- (service_role) key, which bypasses RLS.
-- ---------------------------------------------------------------------------
alter table public.admin_users       enable row level security;
alter table public.admin_sessions    enable row level security;
alter table public.contacts          enable row level security;
alter table public.project_inquiries enable row level security;
alter table public.inquiry_activity  enable row level security;
alter table public.follow_ups        enable row level security;
alter table public.rate_limit_hits   enable row level security;

revoke all on all tables    in schema public from anon, authenticated;
revoke all on all sequences in schema public from anon, authenticated;
revoke execute on all functions in schema public from public, anon, authenticated;

grant all on all tables    in schema public to service_role;
grant all on all sequences in schema public to service_role;
grant execute on all functions in schema public to service_role;
