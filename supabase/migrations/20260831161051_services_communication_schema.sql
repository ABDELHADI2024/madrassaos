-- Remote migration 20260831161051 (services_communication_schema)
-- Source: supabase_migrations.schema_migrations, project zgdjnaycsydohikejskk
-- Extracted verbatim for versioning (V4). Do not edit: already applied remotely.

-- ============ PILIER 5 : CANTINE ============
create table if not exists public.canteen_plans (
  id uuid primary key default gen_random_uuid(),
  school_id uuid not null references public.schools(id) on delete cascade,
  name text not null,
  price numeric(12,2) not null default 0,
  description text,
  is_active boolean not null default true,
  created_at timestamptz not null default now()
);

create table if not exists public.student_canteen_subscriptions (
  id uuid primary key default gen_random_uuid(),
  school_id uuid not null references public.schools(id) on delete cascade,
  student_id uuid not null references public.students(id) on delete cascade,
  plan_id uuid references public.canteen_plans(id) on delete set null,
  start_date date not null default current_date,
  end_date date,
  status text not null default 'active' check (status in ('active','paused','cancelled')),
  created_at timestamptz not null default now()
);

create table if not exists public.canteen_attendance (
  id uuid primary key default gen_random_uuid(),
  school_id uuid not null references public.schools(id) on delete cascade,
  student_id uuid not null references public.students(id) on delete cascade,
  meal_date date not null default current_date,
  meal_type text not null default 'lunch' check (meal_type in ('lunch','snack')),
  status text not null default 'served' check (status in ('served','absent','excused')),
  recorded_by uuid references auth.users(id) on delete set null,
  created_at timestamptz not null default now(),
  unique (student_id, meal_date, meal_type)
);

-- ============ PILIER 5 : TRANSPORT ============
create table if not exists public.bus_lines (
  id uuid primary key default gen_random_uuid(),
  school_id uuid not null references public.schools(id) on delete cascade,
  name text not null,
  zone text,
  driver_name text,
  driver_phone text,
  is_active boolean not null default true,
  created_at timestamptz not null default now()
);

create table if not exists public.bus_stops (
  id uuid primary key default gen_random_uuid(),
  school_id uuid not null references public.schools(id) on delete cascade,
  line_id uuid not null references public.bus_lines(id) on delete cascade,
  name text not null,
  stop_order integer not null default 0,
  is_active boolean not null default true,
  created_at timestamptz not null default now()
);

create table if not exists public.bus_assignments (
  id uuid primary key default gen_random_uuid(),
  school_id uuid not null references public.schools(id) on delete cascade,
  student_id uuid not null references public.students(id) on delete cascade,
  line_id uuid not null references public.bus_lines(id) on delete cascade,
  stop_id uuid references public.bus_stops(id) on delete set null,
  direction text not null default 'both' check (direction in ('morning','evening','both')),
  is_active boolean not null default true,
  created_at timestamptz not null default now()
);

-- ============ PILIER 6 : COMMUNICATION ============
create table if not exists public.announcements (
  id uuid primary key default gen_random_uuid(),
  school_id uuid not null references public.schools(id) on delete cascade,
  title text not null,
  content text,
  target text not null default 'all' check (target in ('all','classes')),
  created_by uuid references auth.users(id) on delete set null,
  created_at timestamptz not null default now()
);

create table if not exists public.announcement_targets (
  id uuid primary key default gen_random_uuid(),
  announcement_id uuid not null references public.announcements(id) on delete cascade,
  class_id uuid not null references public.classes(id) on delete cascade
);

create table if not exists public.notifications_log (
  id uuid primary key default gen_random_uuid(),
  school_id uuid not null references public.schools(id) on delete cascade,
  student_id uuid references public.students(id) on delete cascade,
  type text not null default 'info' check (type in ('absence_late','finance_due','payment_receipt','announcement','info')),
  message text not null,
  read_by uuid references auth.users(id) on delete set null,
  created_at timestamptz not null default now()
);

-- ============ MODULE CATALOG : COMMUNICATION ============
insert into public.modules (id, name, pillar) values
  ('communication', 'Annonces & Notifications', 'communication')
on conflict (id) do nothing;
