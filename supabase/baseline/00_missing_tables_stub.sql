-- ============================================================================
-- 00_missing_tables_stub.sql — STUB DE BASELINE (PAS UNE MIGRATION)
-- ============================================================================
-- Ce fichier n'appartient PAS à l'historique des migrations. Il est appliqué
-- en préambule du replay par le job CI `phase-1-validation.yml` AVANT le
-- replay des migrations, puis ignoré ensuite.
--
-- Pourquoi : les migrations "extracted verbatim" (v1, pilier pédagogie)
-- référencent public.schools, public.profiles, public.classes, public.subjects,
-- public.students, public.school_memberships, public.academic_years sans
-- jamais les créer — ces tables existaient uniquement dans le baseline du
-- projet Supabase d'origine (cf. docs/LOT-A-BASELINE-DEPENDENCY-MAP.md).
-- Le replay échoue donc dès 20260831132818 (ALTER TABLE classes).
--
-- Contenu : structure requise par les premières migrations (clés primaires +
-- colonnes référencées immédiatement : school_id pour les index initiaux,
-- matricule pour l'UPDATE de v3_02, FK vers auth.users pour memberships).
-- Aucune donnée, aucune RLS, aucune politique. Ne pas enrichir ici.
-- Provenance des définitions : migrations historiques 20261021122357 (school_memberships),
-- 20261021122940 (academic_years), 20260831132818 (classes, subjects, students).
-- ============================================================================

create table if not exists public.schools (
  id uuid primary key default gen_random_uuid(),
  name text,
  slug text,
  logo_url text,
  primary_color text,
  secondary_color text,
  is_active boolean default true,
  created_at timestamptz not null default now()
);

create table if not exists public.profiles (
  id uuid primary key, -- aligné sur auth.users.id par les migrations ultérieures
  school_id uuid references public.schools(id),
  role text,
  first_name text,
  last_name text,
  email text,
  is_active boolean default true,
  created_at timestamptz not null default now()
);

create table if not exists public.classes (
  id uuid primary key default gen_random_uuid(),
  school_id uuid not null references public.schools(id),
  name text,
  level_name text,
  created_at timestamptz not null default now()
);

create table if not exists public.subjects (
  id uuid primary key default gen_random_uuid(),
  school_id uuid not null references public.schools(id),
  name text,
  code text,
  name_fr text,
  created_at timestamptz not null default now()
);

create table if not exists public.students (
  id uuid primary key default gen_random_uuid(),
  school_id uuid not null references public.schools(id),
  matricule text,
  user_id uuid references auth.users(id),
  parent_user_id uuid references auth.users(id),
  class_id uuid references public.classes(id),
  first_name text,
  last_name text,
  student_number text,
  is_active boolean default true,
  created_at timestamptz not null default now()
);

create table if not exists public.school_memberships (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  school_id uuid not null references public.schools(id) on delete cascade,
  role text not null check (role in ('school_admin','director','staff','teacher','parent','student','finance')),
  status text not null default 'active' check (status in ('active','suspended','revoked')),
  effective_from timestamptz not null default now(),
  effective_to timestamptz,
  created_at timestamptz not null default now(),
  unique (user_id, school_id)
);

create table if not exists public.academic_years (
  id uuid primary key default gen_random_uuid(),
  school_id uuid not null references public.schools(id),
  name text not null,
  starts_on date not null,
  ends_on date not null,
  status text not null default 'draft' check (status in ('draft','active','closed')),
  created_at timestamptz not null default now(),
  unique (school_id, name),
  unique (id, school_id),
  check (starts_on < ends_on)
);

create table if not exists public.modules (
  id character varying(50) primary key,
  name character varying(100) not null,
  description text,
  is_core boolean default false,
  pillar text
);

create table if not exists public.school_modules (
  id uuid primary key default gen_random_uuid(),
  school_id uuid not null references public.schools(id),
  module_id character varying(50) not null references public.modules(id),
  is_enabled boolean default true,
  activated_at timestamptz default now(),
  created_at timestamptz not null default now(),
  unique (school_id, module_id)
);

create table if not exists public.user_modules (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  school_id uuid not null references public.schools(id),
  module_id text not null,
  created_at timestamptz not null default now(),
  unique (user_id, school_id, module_id)
);

-- Objets historiques référencés avant leurs migrations d'évolution.
-- Définitions minimales croisées avec les migrations source et supabase/live-baseline.
create table if not exists public.user_profiles (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  full_name text,
  role text not null default 'school_admin',
  school_id uuid references public.schools(id),
  created_at timestamptz not null default now()
);

create table if not exists public.fee_types (
  id uuid primary key default gen_random_uuid(),
  school_id uuid not null references public.schools(id),
  name text,
  amount numeric default 0,
  created_at timestamptz not null default now()
);

create table if not exists public.invoices (
  id uuid primary key default gen_random_uuid(),
  school_id uuid not null references public.schools(id),
  student_id uuid references public.students(id),
  fee_type_id uuid references public.fee_types(id),
  title text,
  amount_due numeric default 0,
  amount_paid numeric default 0,
  due_date date,
  status text,
  note text,
  reference text,
  created_at timestamptz not null default now()
);

create table if not exists public.payments (
  id uuid primary key default gen_random_uuid(),
  school_id uuid not null references public.schools(id),
  invoice_id uuid references public.invoices(id),
  amount_paid numeric default 0,
  payment_method text,
  payment_date date default current_date,
  reference text,
  note text,
  recorded_by uuid,
  idempotency_key uuid,
  created_at timestamptz default now()
);

create table if not exists public.evaluations (
  id uuid primary key default gen_random_uuid(),
  school_id uuid not null references public.schools(id),
  class_id uuid references public.classes(id),
  subject_id uuid references public.subjects(id),
  title text,
  max_score numeric,
  status text,
  created_at timestamptz not null default now()
);

create table if not exists public.grades (
  id uuid primary key default gen_random_uuid(),
  school_id uuid not null references public.schools(id),
  student_id uuid references public.students(id),
  evaluation_id uuid references public.evaluations(id),
  score numeric,
  comment text,
  special_status text,
  submitted_by uuid,
  created_at timestamptz not null default now()
);

create table if not exists public.rooms (
  id uuid primary key default gen_random_uuid(),
  school_id uuid not null references public.schools(id),
  name text,
  capacity integer,
  created_at timestamptz default now()
);

create table if not exists public.attendance (
  id uuid primary key default gen_random_uuid(),
  school_id uuid not null references public.schools(id),
  class_id uuid references public.classes(id),
  student_id uuid references public.students(id),
  attendance_date date,
  status text,
  created_at timestamptz default now()
);

create table if not exists public.class_subjects (
  id uuid primary key default gen_random_uuid(),
  school_id uuid not null references public.schools(id),
  class_id uuid not null references public.classes(id),
  subject_id uuid not null references public.subjects(id),
  teacher_id uuid,
  coefficient numeric default 1,
  created_at timestamptz default now()
);

create table if not exists public.announcements (
  id uuid primary key default gen_random_uuid(),
  school_id uuid not null references public.schools(id),
  title text,
  content text,
  target text,
  created_by uuid,
  created_at timestamptz default now()
);

create table if not exists public.announcement_targets (
  id uuid primary key default gen_random_uuid(),
  announcement_id uuid not null references public.announcements(id),
  class_id uuid references public.classes(id),
  school_id uuid references public.schools(id),
  created_at timestamptz default now()
);

create table if not exists public.teachers (
  id uuid primary key default gen_random_uuid(),
  school_id uuid not null references public.schools(id),
  user_id uuid references auth.users(id),
  first_name text,
  last_name text,
  created_at timestamptz default now()
);

create table if not exists public.timetable_slots (
  id uuid primary key default gen_random_uuid(),
  school_id uuid not null references public.schools(id),
  class_id uuid references public.classes(id),
  subject_id uuid references public.subjects(id),
  teacher_id uuid references public.teachers(id),
  teacher_user_id uuid references auth.users(id),
  day_of_week integer,
  start_time time,
  end_time time,
  created_at timestamptz default now()
);

-- Helpers historiques requis dès les premières migrations RLS.
-- Provenance: supabase/live-baseline/05-functions.sql.
create or replace function public.is_super_admin()
returns boolean
language sql
stable
security definer
set search_path = public
set row_security = off
as $$
  select exists (
    select 1
    from public.user_profiles as up
    where up.user_id = auth.uid()
      and up.role = 'super_admin'
  );
$$;

create or replace function public.is_school_member(target_school_id uuid)
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1
    from public.user_profiles up
    where up.user_id = auth.uid()
      and up.school_id = target_school_id
  );
$$;

create or replace function public.is_school_staff(target_school_id uuid)
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1
    from public.user_profiles
    where user_id = auth.uid()
      and school_id = target_school_id
      and role in ('school_admin','director','staff','teacher')
  );
$$;

create or replace function public.is_staff_member()
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1
    from public.user_profiles up
    where up.user_id = auth.uid()
      and up.role in ('school_admin','director','staff','teacher')
  );
$$;

create or replace function public.is_staff_or_admin()
returns boolean
language sql
stable
security definer
set search_path = public
set row_security = off
as $$
  select exists (
    select 1
    from public.user_profiles up
    where up.user_id = auth.uid()
      and up.role in ('super_admin','school_admin','owner','director','teacher','staff')
  );
$$;

create or replace function public.is_student_self(p_student_id uuid)
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1
    from public.students s
    where s.id = p_student_id
      and s.user_id = auth.uid()
  );
$$;

create or replace function public.get_user_school_id()
returns uuid
language sql
stable
security definer
set search_path = public
set row_security = off
as $$
  select up.school_id
  from public.user_profiles as up
  where up.user_id = auth.uid()
  limit 1;
$$;

create or replace function public.debug_rls_context()
returns json
language sql
stable
security definer
set search_path = public
set row_security = off
as $$
  select json_build_object(
    'auth_uid', auth.uid(),
    'is_staff_or_admin', public.is_staff_or_admin(),
    'is_super_admin', public.is_super_admin(),
    'school_id', public.get_user_school_id()
  );
$$;
