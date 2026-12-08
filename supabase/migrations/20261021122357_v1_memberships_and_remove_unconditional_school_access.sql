-- Remote migration 20261021122357 (v1_memberships_and_remove_unconditional_school_access)
-- Source: supabase_migrations.schema_migrations, project zgdjnaycsydohikejskk
-- Extracted verbatim for versioning (V4). Do not edit: already applied remotely.


create table if not exists public.school_memberships (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  school_id uuid not null references public.schools(id) on delete cascade,
  role text not null check (role in ('school_admin','director','staff','teacher','parent','student','finance')),
  status text not null default 'active' check (status in ('active','suspended','revoked')),
  effective_from timestamptz not null default now(),
  effective_to timestamptz,
  created_at timestamptz not null default now(),
  unique (user_id, school_id),
  constraint membership_period_valid check (effective_to is null or effective_to > effective_from)
);
create index if not exists school_memberships_school_role_idx on public.school_memberships (school_id,role,status);
alter table public.school_memberships enable row level security;
revoke all on public.school_memberships from anon, authenticated;
grant select on public.school_memberships to authenticated;
drop policy if exists "membership_select_self" on public.school_memberships;
create policy "membership_select_self" on public.school_memberships
for select to authenticated
using (user_id = (select auth.uid()));
-- Existing super admin is global, not a school membership; do not manufacture one.
-- Remove unconditional policies. Existing conditional school policies remain in place.
drop policy if exists "Allow full access on schools" on public.schools;
drop policy if exists "Allow public read on schools" on public.schools;
drop policy if exists "Authenticated users can read schools" on public.schools;
drop policy if exists "v1_schools_authorized_select" on public.schools;
create policy "v1_schools_authorized_select" on public.schools
for select to authenticated using (
  (select public.is_super_admin()) or exists (
    select 1 from public.school_memberships m
    where m.school_id=schools.id and m.user_id=(select auth.uid())
      and m.status='active' and m.effective_from<=now()
      and (m.effective_to is null or m.effective_to>now())
  )
);
drop policy if exists "Allow full access on profiles" on public.profiles;
drop policy if exists "v1_profiles_authorized_select" on public.profiles;
create policy "v1_profiles_authorized_select" on public.profiles
for select to authenticated using (
  id=(select auth.uid()) or (select public.is_super_admin())
  or exists (
    select 1 from public.school_memberships m
    where m.school_id=profiles.school_id and m.user_id=(select auth.uid())
      and m.role in ('school_admin','director')
      and m.status='active' and m.effective_from<=now()
      and (m.effective_to is null or m.effective_to>now())
  )
);
drop policy if exists "Allow full access on school_modules" on public.school_modules;
drop policy if exists "Modification school_modules" on public.school_modules;
drop policy if exists "Lecture school_modules" on public.school_modules;
drop policy if exists "Allow all on classes" on public.classes;
drop policy if exists "Allow all on subjects" on public.subjects;
-- Anonymous clients must not discover or mutate private school records.
revoke all on public.schools,public.profiles,public.school_modules,public.classes,public.subjects,public.school_memberships from anon;
