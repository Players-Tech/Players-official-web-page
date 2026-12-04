create extension if not exists pgcrypto;

create type public.enquiry_status as enum (
  'new',
  'pending',
  'in_progress',
  'completed',
  'archived'
);

create table if not exists public.enquiries (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  email text not null,
  company text,
  project_type text not null,
  budget text,
  timeline text,
  description text not null,
  status public.enquiry_status not null default 'new',
  source_ip_hash text,
  duplicate_fingerprint text,
  submitted_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now())
);

create unique index if not exists enquiries_duplicate_fingerprint_idx
  on public.enquiries (duplicate_fingerprint)
  where duplicate_fingerprint is not null;

create index if not exists enquiries_status_submitted_idx
  on public.enquiries (status, submitted_at desc);

create or replace function public.set_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = timezone('utc', now());
  return new;
end;
$$;

drop trigger if exists set_enquiries_updated_at on public.enquiries;
create trigger set_enquiries_updated_at
before update on public.enquiries
for each row execute function public.set_updated_at();

alter table public.enquiries enable row level security;

-- The API uses the Supabase service-role key and never grants browser access.
revoke all on table public.enquiries from anon, authenticated;
