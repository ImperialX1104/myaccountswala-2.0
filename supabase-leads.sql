-- MyAccountsWala lead capture. Execute in Supabase SQL Editor.
create table if not exists public.website_leads (
  id uuid primary key default gen_random_uuid(),
  name text not null check (char_length(name) between 1 and 120),
  email text not null check (char_length(email) <= 254),
  phone text,
  business_type text,
  topic text not null,
  message text not null check (char_length(message) between 1 and 2000),
  consent boolean not null default false check (consent = true),
  source_page text,
  created_at timestamptz not null default now()
);
alter table public.website_leads enable row level security;
-- Public insert only; no public select, update, or delete.
drop policy if exists "public can submit leads" on public.website_leads;
create policy "public can submit leads" on public.website_leads
for insert to anon, authenticated with check (
  consent = true and char_length(name) between 1 and 120
  and char_length(email) <= 254 and char_length(message) between 1 and 2000
);
revoke select, update, delete on public.website_leads from anon, authenticated;
grant insert on public.website_leads to anon, authenticated;
