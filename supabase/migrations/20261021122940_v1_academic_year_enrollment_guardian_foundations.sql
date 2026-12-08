-- Remote migration 20261021122940 (v1_academic_year_enrollment_guardian_foundations)
-- Source: supabase_migrations.schema_migrations, project zgdjnaycsydohikejskk
-- Extracted verbatim for versioning (V4). Do not edit: already applied remotely.


create table if not exists public.academic_years (
  id uuid primary key default gen_random_uuid(),
  school_id uuid not null references public.schools(id),
  name text not null,
  starts_on date not null,
  ends_on date not null,
  status text not null default 'draft' check (status in ('draft','active','closed')),
  created_at timestamptz not null default now(),
  unique (school_id,name),
  unique (id,school_id),
  check (starts_on < ends_on)
);
create table if not exists public.student_enrollments (
  id uuid primary key default gen_random_uuid(),
  school_id uuid not null references public.schools(id),
  student_id uuid not null references public.students(id),
  academic_year_id uuid not null,
  class_id uuid not null references public.classes(id),
  status text not null default 'active' check (status in ('active','transferred','withdrawn','completed')),
  enrolled_on date not null default current_date,
  created_at timestamptz not null default now(),
  unique (student_id,academic_year_id),
  foreign key (academic_year_id,school_id) references public.academic_years(id,school_id)
);
create table if not exists public.guardian_relationships (
  id uuid primary key default gen_random_uuid(),
  school_id uuid not null references public.schools(id),
  student_id uuid not null references public.students(id),
  guardian_user_id uuid not null references auth.users(id),
  relationship text not null check (relationship in ('mother','father','legal_guardian','other')),
  is_primary boolean not null default false,
  is_active boolean not null default true,
  created_at timestamptz not null default now(),
  unique(school_id,student_id,guardian_user_id)
);
create index if not exists student_enrollments_school_year_idx on public.student_enrollments (school_id,academic_year_id,class_id);
create index if not exists guardian_relations_guardian_idx on public.guardian_relationships (guardian_user_id,school_id);

do $$
declare t text;
begin
 foreach t in array array['academic_years','student_enrollments','guardian_relationships'] loop
   execute format('alter table public.%I enable row level security',t);
   execute format('revoke all on public.%I from anon,authenticated',t);
   execute format('grant select on public.%I to authenticated',t);
   execute format('drop policy if exists v1_membership_read on public.%I',t);
   execute format('create policy v1_membership_read on public.%I for select to authenticated using (
    exists(select 1 from public.school_memberships m where m.school_id=%I.school_id
      and m.user_id=(select auth.uid()) and m.status=''active''
      and m.effective_from<=now() and (m.effective_to is null or m.effective_to>now())
      and m.role in (''school_admin'',''director'',''staff'',''finance''))
   )',t,t);
 end loop;
end $$;
 drop policy if exists v1_guardians_own_relationships on public.guardian_relationships;
create policy v1_guardians_own_relationships on public.guardian_relationships
for select to authenticated using (
  guardian_user_id=(select auth.uid()) and is_active
  and exists (select 1 from public.school_memberships m
    where m.school_id=guardian_relationships.school_id
      and m.user_id=(select auth.uid()) and m.status='active'
      and m.effective_from<=now() and (m.effective_to is null or m.effective_to>now()))
);
-- Writes are intentionally server-side only pending tested administrative RPCs.
