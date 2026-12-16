-- Waitlist signups for the landing page.
-- Only the app's server (using the Supabase secret key) can read or write this
-- table. Row level security is on with no policies, so the public key that ships
-- to browsers cannot see anyone's email.
create table if not exists public.waitlist (
  id uuid primary key default gen_random_uuid(),
  email text not null unique,
  first_name text not null,
  university text not null,
  looking_for text not null,
  code_hash text,
  code_expires_at timestamptz,
  code_sent_at timestamptz,
  failed_attempts integer not null default 0,
  verified_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

alter table public.waitlist enable row level security;
revoke all on table public.waitlist from anon, authenticated;
-- Newer Supabase projects do not grant table access to the server role
-- automatically, so grant it explicitly.
grant select, insert, update on table public.waitlist to service_role;
