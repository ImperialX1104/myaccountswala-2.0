-- MyAccountsWala enquiry storage and server-side submission support.
-- Run in the Supabase SQL Editor. Never expose the service-role key in the browser.
create extension if not exists pgcrypto;

create table if not exists public.website_leads (
  id uuid primary key default gen_random_uuid(),
  name text not null check (char_length(name) between 1 and 120),
  email text not null check (char_length(email) between 3 and 254),
  phone text,
  business_type text,
  topic text not null,
  message text not null check (char_length(message) between 1 and 3000),
  consent boolean not null default false check (consent = true),
  source_page text,
  created_at timestamptz not null default now()
);

alter table public.website_leads add column if not exists business_name text;
alter table public.website_leads add column if not exists subject text;
alter table public.website_leads add column if not exists submission_id uuid;
alter table public.website_leads add column if not exists delivery_status text not null default 'legacy';
create unique index if not exists website_leads_submission_id_uq on public.website_leads(submission_id) where submission_id is not null;
create index if not exists website_leads_created_at_idx on public.website_leads(created_at desc);

alter table public.website_leads enable row level security;
revoke all on public.website_leads from anon, authenticated;
grant usage on schema public to anon, authenticated;
-- Enquiries are written only by the Edge Function using its server-side service-role key.
-- No public SELECT/INSERT/UPDATE/DELETE policies are intentionally created.

create table if not exists public.website_lead_rate_limits (
  id bigint generated always as identity primary key,
  ip_hash text not null,
  created_at timestamptz not null default now()
);
alter table public.website_lead_rate_limits enable row level security;
revoke all on public.website_lead_rate_limits from anon, authenticated;
create index if not exists website_lead_rate_limits_ip_created_idx on public.website_lead_rate_limits(ip_hash, created_at desc);

create or replace function public.cleanup_old_rate_limits()
returns void
language sql
security definer
set search_path = public
as $$ delete from public.website_lead_rate_limits where created_at < now() - interval '2 hours'; $$;

revoke all on function public.cleanup_old_rate_limits() from public, anon, authenticated;