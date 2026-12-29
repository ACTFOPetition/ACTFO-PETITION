-- Run this once in Supabase > SQL Editor.
-- Email addresses are stored privately. The public website accesses the data
-- only through Netlify Functions using the server-side service role key.

create table if not exists public.signatures (
  id bigint generated always as identity primary key,
  full_name text not null,
  email text not null,
  country text not null,
  consent boolean not null default false,
  created_at timestamptz not null default now()
);

-- Normalize email addresses so casing/whitespace cannot create duplicate votes.
create unique index if not exists signatures_email_lower_unique
  on public.signatures (lower(trim(email)));

alter table public.signatures enable row level security;

-- Intentionally create NO anon/public SELECT or INSERT policies.
-- Netlify Functions use SUPABASE_SERVICE_ROLE_KEY on the server only.
-- Never put the service role key in frontend code or Vite environment variables.