create table if not exists public.projects (
  id text primary key,
  title text not null,
  category text not null,
  status text not null default 'Demonstration Project',
  short_desc text not null,
  full_desc text not null,
  architecture text[] not null default '{}',
  features text[] not null default '{}',
  tech_stack text[] not null default '{}',
  visual_type text not null default 'aether',
  demo_label text,
  repo_url text,
  live_url text,
  is_featured boolean not null default false,
  is_published boolean not null default false,
  sort_order integer not null default 0,
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now())
);

create index if not exists projects_published_featured_idx
  on public.projects (is_published, is_featured, sort_order);

create index if not exists projects_category_idx
  on public.projects (category);

drop trigger if exists set_projects_updated_at on public.projects;
create trigger set_projects_updated_at
before update on public.projects
for each row execute function public.set_updated_at();

alter table public.projects enable row level security;

revoke all on table public.projects from anon, authenticated;

drop policy if exists "Published projects are publicly readable" on public.projects;
create policy "Published projects are publicly readable"
on public.projects for select
using (is_published = true);

drop policy if exists "Admins can manage projects" on public.projects;
create policy "Admins can manage projects"
on public.projects for all
using (public.is_admin())
with check (public.is_admin());

grant select on table public.projects to anon, authenticated;
