-- ============================================================================
-- SMS PRO — Baseline de schéma PostgreSQL Supabase
-- Projet : ABDELHADI2024/madrassaos
-- Branche : dev/supabase-schema-baseline
-- Commit de référence : 7ca67a63a43169d70ce6383606411d4e2d491991
-- Source : 47 migrations du répertoire supabase/migrations/
-- Mode : SCHÉMA UNIQUEMENT — AUCUNE DONNÉE, AUCUN UTILISATEUR AUTH, AUCUN SECRET
-- Généré par concaténation ordonnée des migrations (source de vérité Git)
-- ============================================================================
-- ---------------- MIGRATION 1 / 47: 20260831132818_pedagogy_pillar_1_schema.sql ----------------
-- Remote migration 20260831132818 (pedagogy_pillar_1_schema)
-- Source: supabase_migrations.schema_migrations, project zgdjnaycsydohikejskk
-- Extracted verbatim for versioning (V4). Do not edit: already applied remotely.

-- Pillier 1 PÃ©dagogie : algÃ¨bre additions sur classes, subjects, students + table class_subjects

-- â”€â”€ 1. CLASSES : colonnes manquantes â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
ALTER TABLE classes
  ADD COLUMN IF NOT EXISTS max_students INTEGER,
  ADD COLUMN IF NOT EXISTS main_teacher_id UUID;

-- â”€â”€ 2. SUBJECTS : colonnes manquantes â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
ALTER TABLE subjects
  ADD COLUMN IF NOT EXISTS coefficient NUMERIC DEFAULT 1.0,
  ADD COLUMN IF NOT EXISTS default_color VARCHAR DEFAULT '#4F46E5';

-- â”€â”€ 3. STUDENTS : colonne statut â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
ALTER TABLE students
  ADD COLUMN IF NOT EXISTS status VARCHAR DEFAULT 'active'
    CHECK (status IN ('active', 'suspended', 'inactive'));

-- Index de support
CREATE INDEX IF NOT EXISTS idx_classes_school ON classes(school_id);
CREATE INDEX IF NOT EXISTS idx_subjects_school ON subjects(school_id);
CREATE INDEX IF NOT EXISTS idx_students_school ON students(school_id);

-- â”€â”€ 4. CLASS_SUBJECTS : table de liaison (matiÃ¨res par classe) â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
CREATE TABLE IF NOT EXISTS class_subjects (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  class_id UUID NOT NULL REFERENCES classes(id) ON DELETE CASCADE,
  subject_id UUID NOT NULL REFERENCES subjects(id) ON DELETE CASCADE,
  teacher_id UUID,
  coefficient NUMERIC DEFAULT 1.0,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE (class_id, subject_id)
);

CREATE INDEX IF NOT EXISTS idx_class_subjects_class ON class_subjects(class_id);
CREATE INDEX IF NOT EXISTS idx_class_subjects_subject ON class_subjects(subject_id);

-- â”€â”€ 5. RLS sur class_subjects (cohÃ©rent avec les autres tables Ã©cole) â”€â”€â”€â”€â”€â”€â”€
ALTER TABLE class_subjects ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "School members can read class_subjects" ON class_subjects;
DROP POLICY IF EXISTS "School members can insert class_subjects" ON class_subjects;
DROP POLICY IF EXISTS "School members can update class_subjects" ON class_subjects;
DROP POLICY IF EXISTS "School members can delete class_subjects" ON class_subjects;

CREATE POLICY "School members can read class_subjects" ON class_subjects
  FOR SELECT
  USING (public.is_super_admin() OR public.is_school_member(
    (SELECT school_id FROM classes WHERE classes.id = class_subjects.class_id)
  ));

CREATE POLICY "School members can insert class_subjects" ON class_subjects
  FOR INSERT
  WITH CHECK (public.is_super_admin() OR public.is_school_member(
    (SELECT school_id FROM classes WHERE classes.id = class_subjects.class_id)
  ));

CREATE POLICY "School members can update class_subjects" ON class_subjects
  FOR UPDATE
  USING (public.is_super_admin() OR public.is_school_member(
    (SELECT school_id FROM classes WHERE classes.id = class_subjects.class_id)
  ))
  WITH CHECK (public.is_super_admin() OR public.is_school_member(
    (SELECT school_id FROM classes WHERE classes.id = class_subjects.class_id)
  ));

CREATE POLICY "School members can delete class_subjects" ON class_subjects
  FOR DELETE
  USING (public.is_super_admin() OR public.is_school_member(
    (SELECT school_id FROM classes WHERE classes.id = class_subjects.class_id)
  ));

-- â”€â”€ 6. Contrainte UNIQUE composite sur students (dÃ©jÃ  en place, garantie) â”€â”€â”€
DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM pg_constraint
    WHERE conname = 'students_school_id_matricule_key' AND conrelid = 'students'::regclass
  ) THEN
    ALTER TABLE students ADD CONSTRAINT students_school_id_matricule_key UNIQUE (school_id, matricule);
  END IF;
END;
$$;


-- ---------------- MIGRATION 2 / 47: 20260831134851_student_profile_fields.sql ----------------
-- Remote migration 20260831134851 (student_profile_fields)
-- Source: supabase_migrations.schema_migrations, project zgdjnaycsydohikejskk
-- Extracted verbatim for versioning (V4). Do not edit: already applied remotely.

-- Fiche Ã©lÃ¨ve : extension de la table students
ALTER TABLE public.students
  ADD COLUMN IF NOT EXISTS address TEXT,
  ADD COLUMN IF NOT EXISTS medical_notes TEXT,
  ADD COLUMN IF NOT EXISTS remarks TEXT;

COMMENT ON COLUMN public.students.address IS 'Adresse postale de l''Ã©lÃ¨ve (fiche Ã©lÃ¨ve)';
COMMENT ON COLUMN public.students.medical_notes IS 'AntÃ©cÃ©dents / remarques mÃ©dicales';
COMMENT ON COLUMN public.students.remarks IS 'Remarques gÃ©nÃ©rales / apprÃ©ciations diverses';


-- ---------------- MIGRATION 3 / 47: 20260831142450_finance_pillar2_schema.sql ----------------
-- Remote migration 20260831142450 (finance_pillar2_schema)
-- Source: supabase_migrations.schema_migrations, project zgdjnaycsydohikejskk
-- Extracted verbatim for versioning (V4). Do not edit: already applied remotely.

-- 1. fee_types : ajouter une catÃ©gorie de frais
alter table public.fee_types
  add column if not exists category text not null default 'ecolage'
  check (category in ('inscription','ecolage','cantine','transport','autres'));

-- 2. Tarification par classe (grille tarifaire) : prix spÃ©cifique voir dÃ©faut
create table if not exists public.fee_class_prices (
  id uuid primary key default gen_random_uuid(),
  fee_type_id uuid not null references public.fee_types(id) on delete cascade,
  class_id uuid not null references public.classes(id) on delete cascade,
  amount numeric not null default 0,
  created_at timestamptz not null default now(),
  unique (fee_type_id, class_id)
);

-- 3. invoices : numÃ©ro de facture pour l'affichage
alter table public.invoices
  add column if not exists reference text;

create unique index if not exists invoices_school_reference_idx on public.invoices(school_id, reference) where reference is not null;

-- RLS pour fee_class_prices
alter table public.fee_class_prices enable row level security;

create policy "School members can insert fee_class_prices"
  on public.fee_class_prices for insert
  with check (exists (
    select 1 from public.user_profiles up
    where up.user_id = auth.uid() and up.school_id = (
      select ft.school_id from public.fee_types ft where ft.id = fee_class_prices.fee_type_id
    )
  ));

create policy "School members can select fee_class_prices"
  on public.fee_class_prices for select
  using (is_super_admin() or exists (
    select 1 from public.user_profiles up
    where up.user_id = auth.uid() and up.school_id = (
      select ft.school_id from public.fee_types ft where ft.id = fee_class_prices.fee_type_id
    )
  ));

create policy "School members can update fee_class_prices"
  on public.fee_class_prices for update
  using (exists (
    select 1 from public.user_profiles up
    where up.user_id = auth.uid() and up.school_id = (
      select ft.school_id from public.fee_types ft where ft.id = fee_class_prices.fee_type_id
    )
  ))
  with check (exists (
    select 1 from public.user_profiles up
    where up.user_id = auth.uid() and up.school_id = (
      select ft.school_id from public.fee_types ft where ft.id = fee_class_prices.fee_type_id
    )
  ));

create policy "School members can delete fee_class_prices"
  on public.fee_class_prices for delete
  using (exists (
    select 1 from public.user_profiles up
    where up.user_id = auth.uid() and up.school_id = (
      select ft.school_id from public.fee_types ft where ft.id = fee_class_prices.fee_type_id
    )
  ));

-- 4. Fonction pour calculer le statut d'une facture (paid / partial / overdue / pending)
create or replace function public.invoice_status(
  p_amount_due numeric,
  p_amount_paid numeric,
  p_due_date date
) returns text language sql immutable as $$
  select case
    when p_amount_paid >= p_amount_due and p_amount_due > 0 then 'paid'
    when p_amount_paid > 0 then 'partial'
    when p_due_date is not null and p_due_date < current_date then 'overdue'
    else 'pending'
  end;
$$;


-- ---------------- MIGRATION 4 / 47: 20260831142815_finance_record_payment_rpc.sql ----------------
-- Remote migration 20260831142815 (finance_record_payment_rpc)
-- Source: supabase_migrations.schema_migrations, project zgdjnaycsydohikejskk
-- Extracted verbatim for versioning (V4). Do not edit: already applied remotely.

-- RPC atomique : enregistre un paiement et met Ã  jour la facture dans la mÃªme transaction
create or replace function public.record_payment(
  p_school_id uuid,
  p_invoice_id uuid,
  p_amount_paid numeric,
  p_payment_method text,
  p_payment_date date,
  p_reference text,
  p_note text,
  p_recorded_by uuid
) returns jsonb
language plpgsql
security definer
set search_path = public
as $$
declare
  v_invoice invoices%rowtype;
  v_new_paid numeric;
  v_new_status text;
  v_payment_id uuid;
  v_receipt_no text;
  v_payment_count integer;
  v_school_ok boolean;
begin
  -- VÃ©rifie que la facture appartient Ã  l'Ã©cole
  select exists(
    select 1 from public.invoices i
    where i.id = p_invoice_id and i.school_id = p_school_id
  ) into v_school_ok;

  if not v_school_ok then
    raise exception 'Facture introuvable pour cette Ã©cole';
  end if;

  select * into v_invoice from public.invoices where id = p_invoice_id for update;

  if v_invoice.amount_paid + p_amount_paid > v_invoice.amount_due + 0.001 then
    raise exception 'Le montant payÃ© dÃ©passe le montant restant dÃ»';
  end if;

  -- Compte les paiements prÃ©cÃ©dents pour le nÂ° de reÃ§u
  select count(*) into v_payment_count
  from public.payments where invoice_id = p_invoice_id;

  v_receipt_no := coalesce(v_invoice.reference, 'INV')
    || '-R' || lpad((v_payment_count + 1)::text, 2, '0');

  -- InsÃ¨re le paiement
  insert into public.payments (
    school_id, invoice_id, amount_paid, payment_method,
    payment_date, reference, note, recorded_by
  ) values (
    p_school_id, p_invoice_id, p_amount_paid, p_payment_method,
    p_payment_date, coalesce(p_reference, v_receipt_no), p_note, p_recorded_by
  ) returning id into v_payment_id;

  -- Met Ã  jour la facture
  v_new_paid := v_invoice.amount_paid + p_amount_paid;
  v_new_status := public.invoice_status(v_invoice.amount_due, v_new_paid, v_invoice.due_date);

  update public.invoices
    set amount_paid = v_new_paid,
        status = v_new_status
  where id = p_invoice_id;

  return jsonb_build_object(
    'payment_id', v_payment_id,
    'receipt_no', v_receipt_no,
    'invoice_id', p_invoice_id,
    'invoice_reference', v_invoice.reference,
    'amount_paid', v_new_paid,
    'amount_due', v_invoice.amount_due,
    'remaining', greatest(0, v_invoice.amount_due - v_new_paid),
    'status', v_new_status
  );
end;
$$;

revoke all on function public.record_payment(uuid, uuid, numeric, text, date, text, text, uuid) from public;
grant execute on function public.record_payment(uuid, uuid, numeric, text, date, text, text, uuid) to service_role;


-- ---------------- MIGRATION 5 / 47: 20260831152845_evaluations_add_type.sql ----------------
-- Remote migration 20260831152845 (evaluations_add_type)
-- Source: supabase_migrations.schema_migrations, project zgdjnaycsydohikejskk
-- Extracted verbatim for versioning (V4). Do not edit: already applied remotely.

alter table public.evaluations
  add column if not exists type text not null default 'devoir'
  check (type in ('devoir','interro','examen'));


-- ---------------- MIGRATION 6 / 47: 20260831153911_grading_school_scoped_rls.sql ----------------
-- Remote migration 20260831153911 (grading_school_scoped_rls)
-- Source: supabase_migrations.schema_migrations, project zgdjnaycsydohikejskk
-- Extracted verbatim for versioning (V4). Do not edit: already applied remotely.

drop policy if exists "Allow all on evaluations" on public.evaluations;
drop policy if exists "Allow all on grades" on public.grades;

create policy "School members read evaluations"
on public.evaluations for select
to authenticated
using (
  is_super_admin()
  or exists (
    select 1 from public.user_profiles up
    where up.user_id = auth.uid() and up.school_id = evaluations.school_id
  )
);

create policy "School members insert evaluations"
on public.evaluations for insert
to authenticated
with check (
  exists (
    select 1 from public.user_profiles up
    where up.user_id = auth.uid() and up.school_id = evaluations.school_id
  )
);

create policy "School members update evaluations"
on public.evaluations for update
to authenticated
using (
  exists (
    select 1 from public.user_profiles up
    where up.user_id = auth.uid() and up.school_id = evaluations.school_id
  )
);

create policy "School members delete evaluations"
on public.evaluations for delete
to authenticated
using (
  exists (
    select 1 from public.user_profiles up
    where up.user_id = auth.uid() and up.school_id = evaluations.school_id
  )
);

-- grades: scoped through their evaluation's school_id
create policy "School members read grades"
on public.grades for select
to authenticated
using (
  is_super_admin()
  or exists (
    select 1
    from public.evaluations e
    join public.user_profiles up on up.user_id = auth.uid() and up.school_id = e.school_id
    where e.id = grades.evaluation_id
  )
);

create policy "School members insert grades"
on public.grades for insert
to authenticated
with check (
  exists (
    select 1
    from public.evaluations e
    join public.user_profiles up on up.user_id = auth.uid() and up.school_id = e.school_id
    where e.id = grades.evaluation_id
  )
);

create policy "School members update grades"
on public.grades for update
to authenticated
using (
  exists (
    select 1
    from public.evaluations e
    join public.user_profiles up on up.user_id = auth.uid() and up.school_id = e.school_id
    where e.id = grades.evaluation_id
  )
);

create policy "School members delete grades"
on public.grades for delete
to authenticated
using (
  exists (
    select 1
    from public.evaluations e
    join public.user_profiles up on up.user_id = auth.uid() and up.school_id = e.school_id
    where e.id = grades.evaluation_id
  )
);


-- ---------------- MIGRATION 7 / 47: 20260831161051_services_communication_schema.sql ----------------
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


-- ---------------- MIGRATION 8 / 47: 20260831161318_fix_announcement_targets_rls.sql ----------------
-- Remote migration 20260831161318 (fix_announcement_targets_rls)
-- Source: supabase_migrations.schema_migrations, project zgdjnaycsydohikejskk
-- Extracted verbatim for versioning (V4). Do not edit: already applied remotely.

drop policy if exists "atargets write" on public.announcement_targets;
create policy "atargets write" on public.announcement_targets for all to authenticated using (
  public.is_super_admin()
  or (public.is_staff_member() and exists (select 1 from public.announcements a where a.id = announcement_targets.announcement_id and public.is_school_member(a.school_id)))
) with check (
  public.is_super_admin()
  or (public.is_staff_member() and exists (select 1 from public.announcements a where a.id = announcement_targets.announcement_id and public.is_school_member(a.school_id)))
);


-- ---------------- MIGRATION 9 / 47: 20260831161504_services_communication_rls_full.sql ----------------
-- Remote migration 20260831161504 (services_communication_rls_full)
-- Source: supabase_migrations.schema_migrations, project zgdjnaycsydohikejskk
-- Extracted verbatim for versioning (V4). Do not edit: already applied remotely.

alter table public.canteen_plans enable row level security;
alter table public.student_canteen_subscriptions enable row level security;
alter table public.canteen_attendance enable row level security;
alter table public.bus_lines enable row level security;
alter table public.bus_stops enable row level security;
alter table public.bus_assignments enable row level security;
alter table public.announcements enable row level security;
alter table public.announcement_targets enable row level security;
alter table public.notifications_log enable row level security;

create policy "cplans read" on public.canteen_plans for select to authenticated using (public.is_super_admin() or public.is_school_member(school_id));
create policy "cplans write" on public.canteen_plans for all to authenticated using (public.is_super_admin() or (public.is_school_member(school_id) and public.is_staff_member())) with check (public.is_super_admin() or (public.is_school_member(school_id) and public.is_staff_member()));

create policy "subs read" on public.student_canteen_subscriptions for select to authenticated using (public.is_super_admin() or public.is_school_member(school_id) or exists (select 1 from public.students s where s.id = student_canteen_subscriptions.student_id and s.parent_user_id = auth.uid()));
create policy "subs write" on public.student_canteen_subscriptions for all to authenticated using (public.is_super_admin() or (public.is_school_member(school_id) and public.is_staff_member())) with check (public.is_super_admin() or (public.is_school_member(school_id) and public.is_staff_member()));

create policy "catt read" on public.canteen_attendance for select to authenticated using (public.is_super_admin() or public.is_school_member(school_id) or exists (select 1 from public.students s where s.id = canteen_attendance.student_id and s.parent_user_id = auth.uid()));
create policy "catt write" on public.canteen_attendance for all to authenticated using (public.is_super_admin() or (public.is_school_member(school_id) and public.is_staff_member())) with check (public.is_super_admin() or (public.is_school_member(school_id) and public.is_staff_member()));

create policy "blines read" on public.bus_lines for select to authenticated using (public.is_super_admin() or public.is_school_member(school_id));
create policy "blines write" on public.bus_lines for all to authenticated using (public.is_super_admin() or (public.is_school_member(school_id) and public.is_staff_member())) with check (public.is_super_admin() or (public.is_school_member(school_id) and public.is_staff_member()));

create policy "bstops read" on public.bus_stops for select to authenticated using (public.is_super_admin() or public.is_school_member(school_id));
create policy "bstops write" on public.bus_stops for all to authenticated using (public.is_super_admin() or (public.is_school_member(school_id) and public.is_staff_member())) with check (public.is_super_admin() or (public.is_school_member(school_id) and public.is_staff_member()));

create policy "bassign read" on public.bus_assignments for select to authenticated using (public.is_super_admin() or public.is_school_member(school_id) or exists (select 1 from public.students s where s.id = bus_assignments.student_id and s.parent_user_id = auth.uid()));
create policy "bassign write" on public.bus_assignments for all to authenticated using (public.is_super_admin() or (public.is_school_member(school_id) and public.is_staff_member())) with check (public.is_super_admin() or (public.is_school_member(school_id) and public.is_staff_member()));

create policy "anno read" on public.announcements for select to authenticated using (public.is_super_admin() or public.is_school_member(school_id) or (target = 'all' and exists (select 1 from public.students s where s.school_id = announcements.school_id and s.parent_user_id = auth.uid())) or exists (select 1 from public.announcement_targets at2 join public.classes c on c.id = at2.class_id join public.students s on s.class_id = c.id where at2.announcement_id = announcements.id and s.parent_user_id = auth.uid()));
create policy "anno write" on public.announcements for all to authenticated using (public.is_super_admin() or (public.is_school_member(school_id) and public.is_staff_member())) with check (public.is_super_admin() or (public.is_school_member(school_id) and public.is_staff_member()));

create policy "atargets read" on public.announcement_targets for select to authenticated using (public.is_super_admin() or exists (select 1 from public.announcements a where a.id = announcement_targets.announcement_id and (public.is_school_member(a.school_id) or (a.target = 'all' and exists (select 1 from public.students s where s.school_id = a.school_id and s.parent_user_id = auth.uid())) or exists (select 1 from public.announcement_targets at2 join public.classes c on c.id = at2.class_id join public.students s on s.class_id = c.id where at2.announcement_id = a.id and s.parent_user_id = auth.uid()))));
create policy "atargets write" on public.announcement_targets for all to authenticated using (public.is_super_admin() or (public.is_staff_member() and exists (select 1 from public.announcements a where a.id = announcement_targets.announcement_id and public.is_school_member(a.school_id)))) with check (public.is_super_admin() or (public.is_staff_member() and exists (select 1 from public.announcements a where a.id = announcement_targets.announcement_id and public.is_school_member(a.school_id))));

create policy "nlog read" on public.notifications_log for select to authenticated using (public.is_super_admin() or public.is_school_member(school_id) or exists (select 1 from public.students s where s.id = notifications_log.student_id and s.parent_user_id = auth.uid()));
create policy "nlog write" on public.notifications_log for all to authenticated using (public.is_super_admin() or (public.is_school_member(school_id) and public.is_staff_member())) with check (public.is_super_admin() or (public.is_school_member(school_id) and public.is_staff_member()));


-- ---------------- MIGRATION 10 / 47: 20261021122357_v1_memberships_and_remove_unconditional_school_access.sql ----------------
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


-- ---------------- MIGRATION 11 / 47: 20261021122549_v1_tenant_rls_boundary_and_client_write_guards.sql ----------------
-- Remote migration 20261021122549 (v1_tenant_rls_boundary_and_client_write_guards)
-- Source: supabase_migrations.schema_migrations, project zgdjnaycsydohikejskk
-- Extracted verbatim for versioning (V4). Do not edit: already applied remotely.


-- Tenant isolation guard applied on every school-owned business table.
-- Old permissive policies are intersected, not relied upon.
do $$
declare t text;
begin
 foreach t in array array[
  'announcement_targets','announcements','attendance','bus_assignments',
  'bus_lines','bus_stops','canteen_attendance','canteen_plans',
  'class_subjects','classes','evaluations','fee_class_prices','fee_types',
  'grades','invoices','notifications_log','payments','rooms','school_modules',
  'student_canteen_subscriptions','students','subjects','teachers',
  'timetable_slots','user_modules'
 ] loop
   execute format('alter table public.%I enable row level security',t);
   execute format('drop policy if exists v1_active_tenant_boundary on public.%I',t);
   execute format(
     'create policy v1_active_tenant_boundary on public.%I as restrictive for all to authenticated
      using (exists (select 1 from public.school_memberships m
                     where m.school_id = school_id and m.user_id = (select auth.uid())
                       and m.status = ''active'' and m.effective_from <= now()
                       and (m.effective_to is null or m.effective_to > now())))
      with check (exists (select 1 from public.school_memberships m
                     where m.school_id = school_id and m.user_id = (select auth.uid())
                       and m.status = ''active'' and m.effective_from <= now()
                       and (m.effective_to is null or m.effective_to > now())))',t);
   execute format('revoke all on public.%I from anon',t);
 end loop;
end $$;
-- Membership is not client-writable; school plans are SaaS-controlled.
revoke insert,update,delete on public.school_modules, public.school_memberships from authenticated;
-- Client-side immutable posted payments: use a checked server operation later.
revoke update,delete on public.payments from authenticated;
-- Remove publicly callable security-definer debug endpoint.
revoke execute on function public.debug_rls_context() from public,anon,authenticated;


-- ---------------- MIGRATION 12 / 47: 20261021122603_v1_tenant_policy_explicit_outer_school_reference.sql ----------------
-- Remote migration 20261021122603 (v1_tenant_policy_explicit_outer_school_reference)
-- Source: supabase_migrations.schema_migrations, project zgdjnaycsydohikejskk
-- Extracted verbatim for versioning (V4). Do not edit: already applied remotely.


do $$
declare t text;
begin
 foreach t in array array[
  'announcement_targets','announcements','attendance','bus_assignments',
  'bus_lines','bus_stops','canteen_attendance','canteen_plans',
  'class_subjects','classes','evaluations','fee_class_prices','fee_types',
  'grades','invoices','notifications_log','payments','rooms','school_modules',
  'student_canteen_subscriptions','students','subjects','teachers',
  'timetable_slots','user_modules'
 ] loop
   execute format('drop policy if exists v1_active_tenant_boundary on public.%I',t);
   execute format(
     'create policy v1_active_tenant_boundary on public.%1$I as restrictive for all to authenticated
      using (exists (select 1 from public.school_memberships m
                     where m.school_id = %1$I.school_id and m.user_id = (select auth.uid())
                       and m.status = ''active'' and m.effective_from <= now()
                       and (m.effective_to is null or m.effective_to > now())))
      with check (exists (select 1 from public.school_memberships m
                     where m.school_id = %1$I.school_id and m.user_id = (select auth.uid())
                       and m.status = ''active'' and m.effective_from <= now()
                       and (m.effective_to is null or m.effective_to > now())))',t);
 end loop;
end $$;


-- ---------------- MIGRATION 13 / 47: 20261021122811_v1_guarded_idempotent_school_payment_rpc.sql ----------------
-- Remote migration 20261021122811 (v1_guarded_idempotent_school_payment_rpc)
-- Source: supabase_migrations.schema_migrations, project zgdjnaycsydohikejskk
-- Extracted verbatim for versioning (V4). Do not edit: already applied remotely.


alter table public.payments add column if not exists idempotency_key uuid;
create unique index if not exists payments_school_idempotency_key_unique
  on public.payments (school_id,idempotency_key) where idempotency_key is not null;
revoke delete,update on public.invoices,public.payments from authenticated;
revoke insert on public.payments from authenticated;
create or replace function public.v1_record_payment(
 p_school_id uuid,p_invoice_id uuid,p_amount numeric,p_method text,
 p_idempotency_key uuid,p_reference text default null,p_note text default null
) returns public.payments
language plpgsql security definer set search_path = ''
as $func$
declare
 caller uuid := auth.uid();
 existing public.payments;
 created public.payments;
begin
 if caller is null then
   raise exception 'Authentication required' using errcode='28000';
 end if;
 if p_school_id is null or p_invoice_id is null or p_idempotency_key is null then
   raise exception 'Missing payment identifiers' using errcode='22023';
 end if;
 if p_amount is null or p_amount <= 0 or p_method is null or btrim(p_method)='' then
   raise exception 'Invalid payment data' using errcode='22023';
 end if;
 if not exists (
   select 1 from public.school_memberships m
   where m.user_id=caller and m.school_id=p_school_id
     and m.role in ('finance','school_admin','director')
     and m.status='active' and m.effective_from<=now()
     and (m.effective_to is null or m.effective_to>now())
 ) then
   raise exception 'Payment access denied' using errcode='42501';
 end if;
 perform pg_catalog.pg_advisory_xact_lock(pg_catalog.hashtextextended(p_idempotency_key::text,0));
 select * into existing from public.payments
 where school_id=p_school_id and idempotency_key=p_idempotency_key;
 if found then
   if existing.invoice_id <> p_invoice_id or existing.amount_paid <> p_amount
      or existing.payment_method <> p_method then
       raise exception 'Idempotency key reused for a different payment' using errcode='23505';
   end if;
   return existing;
 end if;
 created := public.record_payment(p_school_id,p_invoice_id,p_amount,p_method,
                  current_date,p_reference,p_note,caller);
 update public.payments set idempotency_key=p_idempotency_key where id=created.id;
 select * into created from public.payments where id=created.id;
 return created;
end;
$func$;
revoke all on function public.v1_record_payment(uuid,uuid,numeric,text,uuid,text,text)
  from public,anon;
grant execute on function public.v1_record_payment(uuid,uuid,numeric,text,uuid,text,text)
  to authenticated;


-- ---------------- MIGRATION 14 / 47: 20261021122940_v1_academic_year_enrollment_guardian_foundations.sql ----------------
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
   execute format('create policy v1_membership_read on public.%I for select to authenticated using (
    exists(select 1 from public.school_memberships m where m.school_id=%I.school_id
      and m.user_id=(select auth.uid()) and m.status=''active''
      and m.effective_from<=now() and (m.effective_to is null or m.effective_to>now())
      and m.role in (''school_admin'',''director'',''staff'',''finance''))
   )',t,t);
 end loop;
end $$;
create policy v1_guardians_own_relationships on public.guardian_relationships
for select to authenticated using (
  guardian_user_id=(select auth.uid()) and is_active
  and exists (select 1 from public.school_memberships m
    where m.school_id=guardian_relationships.school_id
      and m.user_id=(select auth.uid()) and m.status='active'
      and m.effective_from<=now() and (m.effective_to is null or m.effective_to>now()))
);
-- Writes are intentionally server-side only pending tested administrative RPCs.


-- ---------------- MIGRATION 15 / 47: 20261021123005_v1_cross_school_foreign_key_integrity.sql ----------------
-- Remote migration 20261021123005 (v1_cross_school_foreign_key_integrity)
-- Source: supabase_migrations.schema_migrations, project zgdjnaycsydohikejskk
-- Extracted verbatim for versioning (V4). Do not edit: already applied remotely.


create unique index if not exists students_id_school_unique on public.students(id,school_id);
create unique index if not exists classes_id_school_unique on public.classes(id,school_id);
alter table public.student_enrollments
  add constraint enrollment_student_same_school
    foreign key (student_id,school_id) references public.students(id,school_id),
  add constraint enrollment_class_same_school
    foreign key (class_id,school_id) references public.classes(id,school_id);
alter table public.guardian_relationships
  add constraint guardian_student_same_school
    foreign key (student_id,school_id) references public.students(id,school_id);


-- ---------------- MIGRATION 16 / 47: 20261021123559_v1_audited_membership_management_rpc.sql ----------------
-- Remote migration 20261021123559 (v1_audited_membership_management_rpc)
-- Source: supabase_migrations.schema_migrations, project zgdjnaycsydohikejskk
-- Extracted verbatim for versioning (V4). Do not edit: already applied remotely.


create table if not exists public.school_membership_audit (
 id bigint generated always as identity primary key,
 school_id uuid not null references public.schools(id),
 target_user_id uuid not null references auth.users(id),
 changed_by uuid not null references auth.users(id),
 old_role text, old_status text,
 new_role text not null, new_status text not null,
 changed_at timestamptz not null default now()
);
alter table public.school_membership_audit enable row level security;
revoke all on public.school_membership_audit from anon,authenticated;
create or replace function public.v1_manage_school_membership(
 p_school_id uuid,
 p_user_id uuid,
 p_role text,
 p_status text default 'active',
 p_effective_from timestamptz default now(),
 p_effective_to timestamptz default null
) returns public.school_memberships
language plpgsql security definer set search_path = ''
as $fn$
declare
 actor uuid := auth.uid();
 global_admin boolean := false;
 school_admin boolean := false;
 old_row public.school_memberships;
 result_row public.school_memberships;
begin
 if actor is null then raise exception 'Authentication required' using errcode='28000'; end if;
 if p_role is null or p_role not in ('school_admin','director','staff','teacher','parent','student','finance') then
   raise exception 'Invalid school role' using errcode='22023';
 end if;
 if p_status is null or p_status not in ('active','suspended','revoked') then
   raise exception 'Invalid membership status' using errcode='22023';
 end if;
 if p_effective_from is null or (p_effective_to is not null and p_effective_to <= p_effective_from) then
   raise exception 'Invalid membership dates' using errcode='22023';
 end if;
 if not exists (select 1 from public.schools s where s.id=p_school_id and s.is_active is true) then
   raise exception 'School missing or inactive' using errcode='22023';
 end if;
 if not exists (select 1 from auth.users u where u.id=p_user_id) then
   raise exception 'User must exist in Supabase Auth' using errcode='22023';
 end if;
 select exists(select 1 from public.user_profiles up where up.user_id=actor and up.role='super_admin')
 into global_admin;
 select exists(select 1 from public.school_memberships m
   where m.user_id=actor and m.school_id=p_school_id and m.role='school_admin'
     and m.status='active' and m.effective_from <= now()
     and (m.effective_to is null or m.effective_to > now()))
 into school_admin;
 if not global_admin and not school_admin then
   raise exception 'School membership management denied' using errcode='42501';
 end if;
 if not global_admin and p_role in ('school_admin','director','finance') then
   raise exception 'Only platform admin can grant privileged roles' using errcode='42501';
 end if;
 select * into old_row from public.school_memberships
 where school_id=p_school_id and user_id=p_user_id for update;
 if found and not global_admin and old_row.role in ('school_admin','director','finance') then
   raise exception 'Cannot change privileged school membership' using errcode='42501';
 end if;
 insert into public.school_memberships
   (user_id,school_id,role,status,effective_from,effective_to)
 values (p_user_id,p_school_id,p_role,p_status,p_effective_from,p_effective_to)
 on conflict (user_id,school_id) do update set
  role=excluded.role,status=excluded.status,
  effective_from=excluded.effective_from,effective_to=excluded.effective_to
 returning * into result_row;
 insert into public.school_membership_audit
 (school_id,target_user_id,changed_by,old_role,old_status,new_role,new_status)
 values (p_school_id,p_user_id,actor,old_row.role,old_row.status,p_role,p_status);
 return result_row;
end;
$fn$;
revoke all on function public.v1_manage_school_membership(uuid,uuid,text,text,timestamptz,timestamptz) from public,anon;
grant execute on function public.v1_manage_school_membership(uuid,uuid,text,text,timestamptz,timestamptz) to authenticated;
-- Legacy user_profiles currently powers global privilege tests. Prevent browser-side self-promotion.
revoke insert,update,delete on public.user_profiles,public.profiles from anon,authenticated;
revoke delete on public.schools from anon,authenticated;


-- ---------------- MIGRATION 17 / 47: 20261021123654_v1_academic_year_and_enrollment_rpcs.sql ----------------
-- Remote migration 20261021123654 (v1_academic_year_and_enrollment_rpcs)
-- Source: supabase_migrations.schema_migrations, project zgdjnaycsydohikejskk
-- Extracted verbatim for versioning (V4). Do not edit: already applied remotely.


create or replace function public.v1_manage_academic_year(
 p_school_id uuid,p_name text,p_starts_on date,p_ends_on date,p_status text default 'draft'
) returns public.academic_years
language plpgsql security definer set search_path=''
as $fn$
declare actor uuid := auth.uid(); output public.academic_years;
begin
 if actor is null then raise exception 'Authentication required' using errcode='28000'; end if;
 if not exists (select 1 from public.school_memberships m
  where m.user_id=actor and m.school_id=p_school_id and m.role in ('school_admin','director')
   and m.status='active' and m.effective_from<=now() and (m.effective_to is null or m.effective_to>now()))
 then raise exception 'Academic year access denied' using errcode='42501'; end if;
 if p_name is null or btrim(p_name)='' or p_starts_on is null or p_ends_on is null or p_starts_on>=p_ends_on
  or p_status is null or p_status not in ('draft','active','closed')
 then raise exception 'Invalid academic year data' using errcode='22023'; end if;
 if p_status='active' and exists(select 1 from public.academic_years y
    where y.school_id=p_school_id and y.status='active' and y.name<>p_name)
 then raise exception 'Another academic year is already active' using errcode='23505'; end if;
 insert into public.academic_years(school_id,name,starts_on,ends_on,status)
 values (p_school_id,p_name,p_starts_on,p_ends_on,p_status)
 on conflict (school_id,name) do update set
   starts_on=excluded.starts_on,ends_on=excluded.ends_on,status=excluded.status
 returning * into output;
 return output;
end
$fn$;
create unique index if not exists academic_year_one_active_school
  on public.academic_years (school_id) where status='active';

create or replace function public.v1_enroll_student(
 p_school_id uuid,p_student_id uuid,p_year_id uuid,p_class_id uuid,p_enrolled_on date default current_date
) returns public.student_enrollments
language plpgsql security definer set search_path=''
as $fn$
declare actor uuid := auth.uid(); output public.student_enrollments;
begin
 if actor is null then raise exception 'Authentication required' using errcode='28000'; end if;
 if not exists(select 1 from public.school_memberships m
  where m.user_id=actor and m.school_id=p_school_id and m.role in ('school_admin','director','staff')
   and m.status='active' and m.effective_from<=now() and (m.effective_to is null or m.effective_to>now()))
 then raise exception 'Enrollment access denied' using errcode='42501'; end if;
 if not exists(select 1 from public.academic_years y where y.id=p_year_id and y.school_id=p_school_id and y.status in ('draft','active')
    and p_enrolled_on between y.starts_on and y.ends_on)
 then raise exception 'Academic year does not allow enrollment on that date' using errcode='22023'; end if;
 if not exists(select 1 from public.students s where s.id=p_student_id and s.school_id=p_school_id)
    or not exists(select 1 from public.classes c where c.id=p_class_id and c.school_id=p_school_id)
 then raise exception 'Student and class must belong to this school' using errcode='22023'; end if;
 insert into public.student_enrollments(school_id,student_id,academic_year_id,class_id,enrolled_on)
 values(p_school_id,p_student_id,p_year_id,p_class_id,p_enrolled_on)
 on conflict (student_id,academic_year_id) do update set
   class_id=excluded.class_id,status='active',enrolled_on=excluded.enrolled_on
 returning * into output;
 return output;
end
$fn$;
revoke all on function public.v1_manage_academic_year(uuid,text,date,date,text) from public,anon;
grant execute on function public.v1_manage_academic_year(uuid,text,date,date,text) to authenticated;
revoke all on function public.v1_enroll_student(uuid,uuid,uuid,uuid,date) from public,anon;
grant execute on function public.v1_enroll_student(uuid,uuid,uuid,uuid,date) to authenticated;


-- ---------------- MIGRATION 18 / 47: 20261021123752_v1_finance_role_isolation_and_ledger_write_lock.sql ----------------
-- Remote migration 20261021123752 (v1_finance_role_isolation_and_ledger_write_lock)
-- Source: supabase_migrations.schema_migrations, project zgdjnaycsydohikejskk
-- Extracted verbatim for versioning (V4). Do not edit: already applied remotely.


do $$
declare t text;
begin
 foreach t in array array['invoices','payments','fee_types','fee_class_prices'] loop
   execute format('drop policy if exists v1_finance_role_boundary on public.%I',t);
   execute format($policy$
     create policy v1_finance_role_boundary on public.%1$I as restrictive for all
     to authenticated
     using (exists (
       select 1 from public.school_memberships m
       where m.school_id=%1$I.school_id and m.user_id=(select auth.uid())
       and m.role in ('finance','school_admin','director')
       and m.status='active' and m.effective_from<=now()
       and (m.effective_to is null or m.effective_to>now())))
     with check (exists (
       select 1 from public.school_memberships m
       where m.school_id=%1$I.school_id and m.user_id=(select auth.uid())
       and m.role in ('finance','school_admin','director')
       and m.status='active' and m.effective_from<=now()
       and (m.effective_to is null or m.effective_to>now())))
   $policy$,t);
   execute format('drop policy if exists v1_finance_staff_select on public.%I',t);
   execute format($policy$
     create policy v1_finance_staff_select on public.%1$I for select
     to authenticated using (exists (
       select 1 from public.school_memberships m
       where m.school_id=%1$I.school_id and m.user_id=(select auth.uid())
       and m.role in ('finance','school_admin','director')
       and m.status='active' and m.effective_from<=now()
       and (m.effective_to is null or m.effective_to>now())))
   $policy$,t);
 end loop;
end$$;
-- Existing invoice deletion is not a valid financial workflow.
revoke delete on public.invoices,public.payments from authenticated;
-- No unrestricted insert/update of financial documents from browsers.
revoke insert,update on public.invoices from authenticated;


-- ---------------- MIGRATION 19 / 47: 20261021123835_v1_authorized_idempotent_invoice_creation.sql ----------------
-- Remote migration 20261021123835 (v1_authorized_idempotent_invoice_creation)
-- Source: supabase_migrations.schema_migrations, project zgdjnaycsydohikejskk
-- Extracted verbatim for versioning (V4). Do not edit: already applied remotely.


create unique index if not exists invoices_school_reference_unique
 on public.invoices(school_id,reference) where reference is not null;
create or replace function public.v1_create_invoice(
 p_school_id uuid,
 p_student_id uuid,
 p_title text,
 p_amount_due numeric,
 p_reference text,
 p_due_date date default null,
 p_fee_type_id uuid default null,
 p_note text default null
) returns public.invoices
language plpgsql security definer set search_path=''
as $fn$
declare actor uuid := auth.uid(); existing public.invoices; output public.invoices;
begin
 if actor is null then raise exception 'Authentication required' using errcode='28000'; end if;
 if not exists(select 1 from public.school_memberships m where m.user_id=actor and m.school_id=p_school_id
  and m.role in ('finance','school_admin','director') and m.status='active'
  and m.effective_from<=now() and (m.effective_to is null or m.effective_to>now()))
 then raise exception 'Invoice access denied' using errcode='42501'; end if;
 if p_title is null or btrim(p_title)='' or p_reference is null or btrim(p_reference)=''
    or p_amount_due is null or p_amount_due<=0 or p_amount_due>999999999
 then raise exception 'Invalid invoice data' using errcode='22023'; end if;
 if not exists(select 1 from public.students s where s.id=p_student_id and s.school_id=p_school_id)
 then raise exception 'Student does not belong to the school' using errcode='22023'; end if;
 if p_fee_type_id is not null and not exists (
  select 1 from public.fee_types f where f.id=p_fee_type_id and f.school_id=p_school_id)
 then raise exception 'Fee type does not belong to the school' using errcode='22023'; end if;
 perform pg_catalog.pg_advisory_xact_lock(pg_catalog.hashtextextended(p_school_id::text||':'||p_reference,0));
 select * into existing from public.invoices where school_id=p_school_id and reference=p_reference;
 if found then
   if existing.student_id <> p_student_id or existing.title <> p_title or existing.amount_due <> p_amount_due
    or existing.due_date is distinct from p_due_date
    or existing.fee_type_id is distinct from p_fee_type_id
   then raise exception 'Invoice reference reused with different data' using errcode='23505'; end if;
   return existing;
 end if;
 insert into public.invoices(school_id,student_id,fee_type_id,title,amount_due,amount_paid,due_date,status,note,reference)
 values(p_school_id,p_student_id,p_fee_type_id,p_title,p_amount_due,0,p_due_date,
   case when p_due_date is not null and p_due_date<current_date then 'overdue' else 'pending' end,p_note,p_reference)
 returning * into output;
 return output;
end
$fn$;
revoke all on function public.v1_create_invoice(uuid,uuid,text,numeric,text,date,uuid,text) from public,anon;
grant execute on function public.v1_create_invoice(uuid,uuid,text,numeric,text,date,uuid,text) to authenticated;


-- ---------------- MIGRATION 20 / 47: 20261021123920_v1_remove_anonymous_security_definer_function_access.sql ----------------
-- Remote migration 20261021123920 (v1_remove_anonymous_security_definer_function_access)
-- Source: supabase_migrations.schema_migrations, project zgdjnaycsydohikejskk
-- Extracted verbatim for versioning (V4). Do not edit: already applied remotely.


do $$
declare p record;
begin
 for p in
  select oid,proname,pg_get_function_identity_arguments(oid) as args
  from pg_proc where pronamespace='public'::regnamespace and prosecdef
    and proname in ('get_user_school_id','is_school_admin','is_school_manager','is_school_member',
      'is_school_staff','is_staff_member','is_staff_or_admin','is_super_admin')
 loop
   execute format('revoke execute on function public.%I(%s) from public,anon',p.proname,p.args);
   execute format('grant execute on function public.%I(%s) to authenticated',p.proname,p.args);
 end loop;
end $$;


-- ---------------- MIGRATION 21 / 47: 20261021145659_v1_tenant_integrity_students_grades_finance.sql ----------------
-- Remote migration 20261021145659 (v1_tenant_integrity_students_grades_finance)
-- Source: supabase_migrations.schema_migrations, project zgdjnaycsydohikejskk
-- Extracted verbatim for versioning (V4). Do not edit: already applied remotely.


-- Enforce matching tenant identity throughout core schooling and finance references.
create unique index if not exists evaluations_id_school_unique on public.evaluations(id,school_id);
create unique index if not exists invoices_id_school_unique on public.invoices(id,school_id);
create unique index if not exists subjects_id_school_unique on public.subjects(id,school_id);
create unique index if not exists fee_types_id_school_unique on public.fee_types(id,school_id);
alter table public.students add constraint v1_student_class_same_school
 foreign key (class_id,school_id) references public.classes(id,school_id) not valid;
alter table public.evaluations add constraint v1_evaluation_class_same_school
 foreign key (class_id,school_id) references public.classes(id,school_id) not valid;
alter table public.evaluations add constraint v1_evaluation_subject_same_school
 foreign key (subject_id,school_id) references public.subjects(id,school_id) not valid;
alter table public.grades add constraint v1_grade_student_same_school
 foreign key (student_id,school_id) references public.students(id,school_id) not valid;
alter table public.grades add constraint v1_grade_evaluation_same_school
 foreign key (evaluation_id,school_id) references public.evaluations(id,school_id) not valid;
alter table public.invoices add constraint v1_invoice_student_same_school
 foreign key (student_id,school_id) references public.students(id,school_id) not valid;
alter table public.invoices add constraint v1_invoice_fee_same_school
 foreign key (fee_type_id,school_id) references public.fee_types(id,school_id) not valid;
alter table public.payments add constraint v1_payment_invoice_same_school
 foreign key (invoice_id,school_id) references public.invoices(id,school_id) not valid;
-- Explicitly validate the constraints (current business tables are empty).
alter table public.students validate constraint v1_student_class_same_school;
alter table public.evaluations validate constraint v1_evaluation_class_same_school;
alter table public.evaluations validate constraint v1_evaluation_subject_same_school;
alter table public.grades validate constraint v1_grade_student_same_school;
alter table public.grades validate constraint v1_grade_evaluation_same_school;
alter table public.invoices validate constraint v1_invoice_student_same_school;
alter table public.invoices validate constraint v1_invoice_fee_same_school;
alter table public.payments validate constraint v1_payment_invoice_same_school;


-- ---------------- MIGRATION 22 / 47: 20261021145753_v1_school_class_student_guardian_rpcs.sql ----------------
-- Remote migration 20261021145753 (v1_school_class_student_guardian_rpcs)
-- Source: supabase_migrations.schema_migrations, project zgdjnaycsydohikejskk
-- Extracted verbatim for versioning (V4). Do not edit: already applied remotely.


create unique index if not exists v1_students_school_matricule_unique on public.students(school_id,matricule) where school_id is not null;

create or replace function public.v1_create_class(
 p_school_id uuid, p_name text, p_level text, p_year_id uuid, p_capacity integer default null
) returns public.classes
language plpgsql security definer set search_path=''
as $fn$
declare actor uuid := auth.uid(); v_year public.academic_years; result public.classes;
begin
 if actor is null then raise exception 'Authentication required' using errcode='28000'; end if;
 if not exists(select 1 from public.school_memberships m where m.user_id=actor
 and m.school_id=p_school_id and m.role in ('school_admin','director')
 and m.status='active' and m.effective_from<=now()
 and (m.effective_to is null or m.effective_to>now()))
 then raise exception 'Class management denied' using errcode='42501'; end if;
 if p_name is null or btrim(p_name)='' or p_level is null or btrim(p_level)=''
 or p_capacity is not null and (p_capacity<1 or p_capacity>500)
 then raise exception 'Invalid class attributes' using errcode='22023'; end if;
 select * into v_year from public.academic_years
 where id=p_year_id and school_id=p_school_id and status in ('draft','active');
 if not found then raise exception 'Unknown or closed academic year' using errcode='22023'; end if;
 if exists(select 1 from public.classes c
 where c.school_id=p_school_id and c.name=p_name and c.academic_year=v_year.name)
 then raise exception 'Class already exists for this school year' using errcode='23505'; end if;
 insert into public.classes(school_id,name,level,academic_year,max_students)
 values(p_school_id,p_name,p_level,v_year.name,p_capacity) returning * into result;
 return result;
end
$fn$;

create or replace function public.v1_create_student(
 p_school_id uuid, p_matricule text,p_first_name text,p_last_name text,
 p_birth_date date default null,p_gender text default null
) returns public.students
language plpgsql security definer set search_path=''
as $fn$
declare actor uuid:=auth.uid(); result public.students;
begin
 if actor is null then raise exception 'Authentication required' using errcode='28000'; end if;
 if not exists(select 1 from public.school_memberships m where m.user_id=actor
 and m.school_id=p_school_id and m.role in ('school_admin','director','staff')
 and m.status='active' and m.effective_from<=now()
 and (m.effective_to is null or m.effective_to>now()))
 then raise exception 'Student creation denied' using errcode='42501'; end if;
 if p_matricule is null or btrim(p_matricule)='' or p_first_name is null or btrim(p_first_name)=''
 or p_last_name is null or btrim(p_last_name)='' or length(p_matricule)>70
 then raise exception 'Invalid student identity' using errcode='22023'; end if;
 if p_birth_date is not null and p_birth_date>current_date
 then raise exception 'Invalid birth date' using errcode='22023'; end if;
 insert into public.students(school_id,matricule,first_name,last_name,birth_date,gender)
 values(p_school_id,btrim(p_matricule),btrim(p_first_name),btrim(p_last_name),p_birth_date,p_gender)
 returning * into result;
 return result;
end
$fn$;

create or replace function public.v1_link_guardian(
 p_school_id uuid,p_student_id uuid,p_guardian_user_id uuid,
 p_relationship text,p_is_primary boolean default false
) returns public.guardian_relationships
language plpgsql security definer set search_path=''
as $fn$
declare actor uuid:=auth.uid(); result public.guardian_relationships;
begin
 if actor is null then raise exception 'Authentication required' using errcode='28000'; end if;
 if not exists(select 1 from public.school_memberships m where m.user_id=actor
 and m.school_id=p_school_id and m.role in ('school_admin','director','staff')
 and m.status='active' and m.effective_from<=now()
 and (m.effective_to is null or m.effective_to>now()))
 then raise exception 'Guardian linking denied' using errcode='42501'; end if;
 if p_relationship is null or p_relationship not in ('mother','father','legal_guardian','other')
 then raise exception 'Invalid guardian relationship' using errcode='22023'; end if;
 if not exists(select 1 from public.students s where s.id=p_student_id and s.school_id=p_school_id)
 then raise exception 'Student does not belong to school' using errcode='22023'; end if;
 if not exists(select 1 from public.school_memberships m where m.user_id=p_guardian_user_id
 and m.school_id=p_school_id and m.role='parent' and m.status='active'
 and m.effective_from<=now() and (m.effective_to is null or m.effective_to>now()))
 then raise exception 'Guardian must have active parent membership' using errcode='22023'; end if;
 insert into public.guardian_relationships(school_id,student_id,guardian_user_id,relationship,is_primary,is_active)
 values(p_school_id,p_student_id,p_guardian_user_id,p_relationship,coalesce(p_is_primary,false),true)
 on conflict (school_id,student_id,guardian_user_id) do update
 set relationship=excluded.relationship,is_primary=excluded.is_primary,is_active=true
 returning * into result;
 return result;
end
$fn$;

revoke all on function public.v1_create_class(uuid,text,text,uuid,integer) from public,anon;
revoke all on function public.v1_create_student(uuid,text,text,text,date,text) from public,anon;
revoke all on function public.v1_link_guardian(uuid,uuid,uuid,text,boolean) from public,anon;
grant execute on function public.v1_create_class(uuid,text,text,uuid,integer) to authenticated;
grant execute on function public.v1_create_student(uuid,text,text,text,date,text) to authenticated;
grant execute on function public.v1_link_guardian(uuid,uuid,uuid,text,boolean) to authenticated;


-- ---------------- MIGRATION 23 / 47: 20261021145912_v1_platform_saas_subscriptions_separate_from_school_finance.sql ----------------
-- Remote migration 20261021145912 (v1_platform_saas_subscriptions_separate_from_school_finance)
-- Source: supabase_migrations.schema_migrations, project zgdjnaycsydohikejskk
-- Extracted verbatim for versioning (V4). Do not edit: already applied remotely.


create table if not exists public.platform_plans (
 id text primary key,
 display_name text not null,
 monthly_price_mad numeric(12,2) not null check(monthly_price_mad>=0),
 currency text not null default 'MAD' check(currency='MAD'),
 is_active boolean not null default true,
 created_at timestamptz not null default now()
);
create table if not exists public.platform_subscriptions (
 id uuid primary key default gen_random_uuid(),
 school_id uuid not null references public.schools(id),
 plan_id text not null references public.platform_plans(id),
 status text not null default 'trial' check(status in ('trial','active','past_due','suspended','cancelled')),
 starts_at timestamptz not null default now(),
 ends_at timestamptz,
 created_at timestamptz not null default now(),
 check (ends_at is null or ends_at>starts_at)
);
create unique index if not exists v1_one_current_platform_subscription
 on public.platform_subscriptions(school_id) where status in ('trial','active','past_due','suspended');
create table if not exists public.platform_billing_documents (
 id uuid primary key default gen_random_uuid(),
 school_id uuid not null references public.schools(id),
 subscription_id uuid references public.platform_subscriptions(id),
 reference text not null unique,
 amount_due_mad numeric(12,2) not null check(amount_due_mad>=0),
 status text not null default 'draft' check(status in ('draft','issued','paid','void')),
 issued_on date,
 created_at timestamptz not null default now()
);
-- Platform tables are not accessible to anonymous browsers or client-side writes.
do $$
declare t text;
begin
 foreach t in array array['platform_plans','platform_subscriptions','platform_billing_documents'] loop
  execute format('alter table public.%I enable row level security',t);
  execute format('revoke all on public.%I from anon,authenticated',t);
 end loop;
end $$;
grant select on public.platform_plans,public.platform_subscriptions to authenticated;
create policy v1_plans_authenticated_read on public.platform_plans
 for select to authenticated using (true);
create policy v1_subscription_school_read on public.platform_subscriptions
 for select to authenticated using (exists(
  select 1 from public.school_memberships m where m.school_id=platform_subscriptions.school_id
  and m.user_id=(select auth.uid()) and m.status='active'
  and m.effective_from<=now() and (m.effective_to is null or m.effective_to>now())
  and m.role in ('school_admin','director')
 ));
-- Billing documents deliberately have no client-side SELECT policy until invoice visibility is designed.


-- ---------------- MIGRATION 24 / 47: 20261021150605_v1_teacher_assignments_evaluations_audited_grades.sql ----------------
-- Remote migration 20261021150605 (v1_teacher_assignments_evaluations_audited_grades)
-- Source: supabase_migrations.schema_migrations, project zgdjnaycsydohikejskk
-- Extracted verbatim for versioning (V4). Do not edit: already applied remotely.


create unique index if not exists v1_teachers_school_user_unique on public.teachers(school_id,user_id) where user_id is not null;
create unique index if not exists v1_teachers_school_id_unique on public.teachers(id,school_id);
alter table public.class_subjects add constraint v1_class_subject_class_tenant
 foreign key(class_id,school_id) references public.classes(id,school_id);
alter table public.class_subjects add constraint v1_class_subject_subject_tenant
 foreign key(subject_id,school_id) references public.subjects(id,school_id);
alter table public.class_subjects add constraint v1_class_subject_teacher_tenant
 foreign key(teacher_id,school_id) references public.teachers(id,school_id);

create table public.v1_grade_revisions (
 id bigint generated always as identity primary key,
 school_id uuid not null references public.schools(id),
 grade_id uuid not null references public.grades(id),
 changed_by uuid not null references auth.users(id),
 previous_score numeric,
 updated_score numeric,
 previous_comment text,
 updated_comment text,
 changed_at timestamptz not null default now()
);
alter table public.v1_grade_revisions enable row level security;
revoke all on public.v1_grade_revisions from public,anon,authenticated;
grant select on public.v1_grade_revisions to authenticated;
create policy v1_revision_school_management_read on public.v1_grade_revisions
for select to authenticated using (
 exists(select 1 from public.school_memberships m where m.user_id=(select auth.uid())
  and m.school_id=v1_grade_revisions.school_id and m.role in ('director','school_admin')
  and m.status='active' and m.effective_from<=now() and (m.effective_to is null or m.effective_to>now()))
);
revoke insert,update,delete on public.grades,public.evaluations,public.class_subjects from authenticated;

create or replace function public.v1_assign_teacher(
 p_school_id uuid,p_class_id uuid,p_subject_id uuid,p_teacher_id uuid,p_coefficient numeric default 1
) returns public.class_subjects
language plpgsql security definer set search_path=''
as $fn$
declare actor uuid:=auth.uid(); output public.class_subjects;
begin
 if actor is null then raise exception 'Authentication required' using errcode='28000'; end if;
 if not exists(select 1 from public.school_memberships m where m.user_id=actor
  and m.school_id=p_school_id and m.role in ('director','school_admin')
  and m.status='active' and m.effective_from<=now()
  and (m.effective_to is null or m.effective_to>now())) then
   raise exception 'Teacher assignment forbidden' using errcode='42501';
 end if;
 if p_coefficient is null or p_coefficient<=0 or p_coefficient>100 then
   raise exception 'Invalid coefficient' using errcode='22023';
 end if;
 if not exists(select 1 from public.classes c where c.id=p_class_id and c.school_id=p_school_id)
 or not exists(select 1 from public.subjects s where s.id=p_subject_id and s.school_id=p_school_id)
 or not exists(select 1 from public.teachers t where t.id=p_teacher_id and t.school_id=p_school_id
    and t.user_id is not null and exists(
     select 1 from public.school_memberships m where m.school_id=p_school_id
      and m.user_id=t.user_id and m.role='teacher' and m.status='active'
      and m.effective_from<=now() and (m.effective_to is null or m.effective_to>now())))
 then raise exception 'Class, subject or active teacher unavailable in school' using errcode='22023'; end if;
 insert into public.class_subjects(school_id,class_id,subject_id,teacher_id,coefficient)
 values(p_school_id,p_class_id,p_subject_id,p_teacher_id,p_coefficient)
 on conflict(class_id,subject_id) do update set
  teacher_id=excluded.teacher_id,coefficient=excluded.coefficient
 returning * into output;
 return output;
end
$fn$;

create or replace function public.v1_create_evaluation(
 p_school_id uuid,p_class_id uuid,p_subject_id uuid,p_title text,p_max_score numeric,
 p_type text,p_date date default current_date,p_coefficient numeric default 1
) returns public.evaluations
language plpgsql security definer set search_path=''
as $fn$
declare actor uuid:=auth.uid(); output public.evaluations;
begin
 if actor is null then raise exception 'Authentication required' using errcode='28000'; end if;
 if p_title is null or btrim(p_title)='' or p_max_score is null or p_max_score<=0
 or p_max_score>1000 or p_coefficient is null or p_coefficient<=0
 or p_type not in ('devoir','interro','examen')
 then raise exception 'Invalid evaluation' using errcode='22023'; end if;
 if not exists(select 1 from public.class_subjects cs where cs.school_id=p_school_id
 and cs.class_id=p_class_id and cs.subject_id=p_subject_id and (
   exists(select 1 from public.school_memberships m where m.user_id=actor
    and m.school_id=p_school_id and m.role in ('director','school_admin')
    and m.status='active' and m.effective_from<=now() and (m.effective_to is null or m.effective_to>now()))
   or exists(select 1 from public.teachers t join public.school_memberships m
     on m.user_id=t.user_id and m.school_id=t.school_id where t.id=cs.teacher_id
     and t.school_id=p_school_id and t.user_id=actor and m.role='teacher'
     and m.status='active' and m.effective_from<=now() and (m.effective_to is null or m.effective_to>now()))
 )) then raise exception 'Not assigned to this class and subject' using errcode='42501'; end if;
 insert into public.evaluations(school_id,class_id,subject_id,title,max_score,coefficient,type,evaluation_date)
 values(p_school_id,p_class_id,p_subject_id,p_title,p_max_score,p_coefficient,p_type,p_date)
 returning * into output;
 return output;
end
$fn$;

create or replace function public.v1_save_grade(
 p_school_id uuid,p_evaluation_id uuid,p_student_id uuid,p_score numeric,p_comment text default null
) returns public.grades
language plpgsql security definer set search_path=''
as $fn$
declare actor uuid:=auth.uid(); ev public.evaluations; old_grade public.grades;
 output public.grades;
begin
 if actor is null then raise exception 'Authentication required' using errcode='28000'; end if;
 select * into ev from public.evaluations
 where id=p_evaluation_id and school_id=p_school_id for share;
 if not found or ev.class_id is null or ev.subject_id is null then
  raise exception 'Invalid evaluation' using errcode='22023'; end if;
 if p_score is null or p_score<0 or ev.max_score is null or p_score>ev.max_score
 then raise exception 'Score outside evaluation bounds' using errcode='22023'; end if;
 if not exists(select 1 from public.class_subjects cs where cs.school_id=p_school_id
  and cs.class_id=ev.class_id and cs.subject_id=ev.subject_id and (
   exists(select 1 from public.school_memberships m where m.user_id=actor
    and m.school_id=p_school_id and m.role in ('director','school_admin')
    and m.status='active' and m.effective_from<=now() and (m.effective_to is null or m.effective_to>now()))
   or exists(select 1 from public.teachers t join public.school_memberships m
     on m.user_id=t.user_id and m.school_id=t.school_id where t.id=cs.teacher_id
     and t.school_id=p_school_id and t.user_id=actor and m.role='teacher'
     and m.status='active' and m.effective_from<=now() and (m.effective_to is null or m.effective_to>now()))
  )) then raise exception 'Grade write not authorized' using errcode='42501'; end if;
 if not exists(select 1 from public.student_enrollments se
  where se.school_id=p_school_id and se.student_id=p_student_id
   and se.class_id=ev.class_id and se.status='active'
   and (ev.evaluation_date is null or
    exists(select 1 from public.academic_years y
    where y.id=se.academic_year_id and ev.evaluation_date between y.starts_on and y.ends_on)))
 then raise exception 'Student not enrolled for evaluation' using errcode='22023'; end if;
 select * into old_grade from public.grades where evaluation_id=p_evaluation_id
  and student_id=p_student_id for update;
 insert into public.grades(school_id,evaluation_id,student_id,score,comment)
 values(p_school_id,p_evaluation_id,p_student_id,p_score,p_comment)
 on conflict(evaluation_id,student_id) do update set
  score=excluded.score,comment=excluded.comment
 returning * into output;
 if old_grade.id is not null and
   (old_grade.score is distinct from output.score or old_grade.comment is distinct from output.comment) then
  insert into public.v1_grade_revisions(school_id,grade_id,changed_by,
   previous_score,updated_score,previous_comment,updated_comment)
  values(p_school_id,output.id,actor,old_grade.score,output.score,old_grade.comment,output.comment);
 end if;
 return output;
end
$fn$;
revoke all on function public.v1_assign_teacher(uuid,uuid,uuid,uuid,numeric) from public,anon;
revoke all on function public.v1_create_evaluation(uuid,uuid,uuid,text,numeric,text,date,numeric) from public,anon;
revoke all on function public.v1_save_grade(uuid,uuid,uuid,numeric,text) from public,anon;
grant execute on function public.v1_assign_teacher(uuid,uuid,uuid,uuid,numeric) to authenticated;
grant execute on function public.v1_create_evaluation(uuid,uuid,uuid,text,numeric,text,date,numeric) to authenticated;
grant execute on function public.v1_save_grade(uuid,uuid,uuid,numeric,text) to authenticated;


-- ---------------- MIGRATION 25 / 47: 20261021150703_v1_subject_and_teacher_onboarding_rpcs.sql ----------------
-- Remote migration 20261021150703 (v1_subject_and_teacher_onboarding_rpcs)
-- Source: supabase_migrations.schema_migrations, project zgdjnaycsydohikejskk
-- Extracted verbatim for versioning (V4). Do not edit: already applied remotely.


create or replace function public.v1_create_subject(
 p_school_id uuid,p_name text,p_code text default null,p_coefficient numeric default 1
) returns public.subjects
language plpgsql security definer set search_path=''
as $fn$
declare actor uuid:=auth.uid(); result public.subjects;
begin
 if actor is null then raise exception 'Authentication required' using errcode='28000'; end if;
 if not exists(select 1 from public.school_memberships m where m.user_id=actor
  and m.school_id=p_school_id and m.role in ('school_admin','director')
  and m.status='active' and m.effective_from<=now()
  and (m.effective_to is null or m.effective_to>now()))
 then raise exception 'Subject management denied' using errcode='42501'; end if;
 if p_name is null or btrim(p_name)='' or p_coefficient is null or p_coefficient<=0
 then raise exception 'Invalid subject attributes' using errcode='22023'; end if;
 if p_code is not null and exists(select 1 from public.subjects s where s.school_id=p_school_id
  and s.code=p_code) then raise exception 'Subject code already used' using errcode='23505'; end if;
 insert into public.subjects(school_id,name,code,coefficient)
 values (p_school_id,btrim(p_name),nullif(btrim(p_code),''),p_coefficient)
 returning * into result;
 return result;
end
$fn$;
create unique index if not exists v1_subject_school_code_unique
 on public.subjects(school_id,code) where code is not null;

create or replace function public.v1_register_teacher(
 p_school_id uuid,p_user_id uuid,p_first_name text,p_last_name text,
 p_specialty text default null
) returns public.teachers
language plpgsql security definer set search_path=''
as $fn$
declare actor uuid:=auth.uid(); result public.teachers;
begin
 if actor is null then raise exception 'Authentication required' using errcode='28000'; end if;
 if not exists(select 1 from public.school_memberships m where m.user_id=actor and m.school_id=p_school_id
  and m.role in ('school_admin','director') and m.status='active'
  and m.effective_from<=now() and (m.effective_to is null or m.effective_to>now()))
 then raise exception 'Teacher registration denied' using errcode='42501'; end if;
 if p_first_name is null or btrim(p_first_name)='' or p_last_name is null or btrim(p_last_name)=''
 then raise exception 'Invalid teacher name' using errcode='22023'; end if;
 if not exists(select 1 from public.school_memberships m where m.user_id=p_user_id
  and m.school_id=p_school_id and m.role='teacher' and m.status='active'
  and m.effective_from<=now() and (m.effective_to is null or m.effective_to>now()))
 then raise exception 'Teacher requires active school membership' using errcode='22023'; end if;
 insert into public.teachers(school_id,user_id,first_name,last_name,specialty)
 values (p_school_id,p_user_id,btrim(p_first_name),btrim(p_last_name),p_specialty)
 on conflict(school_id,user_id) where user_id is not null
 do update set first_name=excluded.first_name,last_name=excluded.last_name,specialty=excluded.specialty
 returning * into result;
 return result;
end
$fn$;
revoke all on function public.v1_create_subject(uuid,text,text,numeric) from public,anon;
revoke all on function public.v1_register_teacher(uuid,uuid,text,text,text) from public,anon;
grant execute on function public.v1_create_subject(uuid,text,text,numeric) to authenticated;
grant execute on function public.v1_register_teacher(uuid,uuid,text,text,text) to authenticated;
revoke insert,update,delete on public.teachers,public.subjects from authenticated;


-- ---------------- MIGRATION 26 / 47: 20261022111324_v1_superadmin_global_read_scope.sql ----------------
-- Remote migration 20261022111324 (v1_superadmin_global_read_scope)
-- Source: supabase_migrations.schema_migrations, project zgdjnaycsydohikejskk
-- Extracted verbatim for versioning (V4). Do not edit: already applied remotely.


drop policy if exists v1_platform_superadmin_read on public.platform_subscriptions;
create policy v1_platform_superadmin_read on public.platform_subscriptions
for select to authenticated using ((select public.is_super_admin()));
drop policy if exists v1_superadmin_school_modules_boundary on public.school_modules;
-- Replace restrictive scope with a scope that also accepts platform administrators.
drop policy if exists v1_active_tenant_boundary on public.school_modules;
create policy v1_active_tenant_boundary on public.school_modules as restrictive for all
to authenticated using (
 (select public.is_super_admin()) or exists (
 select 1 from public.school_memberships m
 where m.school_id=school_modules.school_id and m.user_id=(select auth.uid())
 and m.status='active' and m.effective_from<=now()
 and (m.effective_to is null or m.effective_to>now())))
with check (
 (select public.is_super_admin()) or exists (
 select 1 from public.school_memberships m
 where m.school_id=school_modules.school_id and m.user_id=(select auth.uid())
 and m.status='active' and m.effective_from<=now()
 and (m.effective_to is null or m.effective_to>now())));
drop policy if exists v1_platform_superadmin_plans_read on public.platform_plans;
create policy v1_platform_superadmin_plans_read on public.platform_plans
for select to authenticated using ((select public.is_super_admin()));


-- ---------------- MIGRATION 27 / 47: 20261022151241_v1_platform_school_crud_audited.sql ----------------
-- Remote migration 20261022151241 (v1_platform_school_crud_audited)
-- Source: supabase_migrations.schema_migrations, project zgdjnaycsydohikejskk
-- Extracted verbatim for versioning (V4). Do not edit: already applied remotely.

create table if not exists public.v1_platform_school_audit(
 id uuid primary key default gen_random_uuid(),
 school_id uuid not null references public.schools(id),
 actor_id uuid not null references auth.users(id),
 action text not null,
 before_data jsonb,
 after_data jsonb,
 created_at timestamptz not null default now()
);
alter table public.v1_platform_school_audit enable row level security;
revoke all on public.v1_platform_school_audit from public,anon,authenticated;
create or replace function public.v1_platform_manage_school(
 p_action text,p_school_id uuid default null,p_name text default null,
 p_slug text default null,p_city text default null,p_email text default null,
 p_phone text default null,p_address text default null,p_is_active boolean default null
) returns public.schools language plpgsql security definer set search_path = ''
as $$
declare v_actor uuid;v_before public.schools;v_after public.schools;v_slug text;
begin
 v_actor:=auth.uid();
 if v_actor is null or not public.is_super_admin() then raise exception 'AccÃ¨s Super Admin requis' using errcode='42501'; end if;
 if p_action not in ('create','update','set_status') then raise exception 'Action invalide';end if;
 if p_action='create' then
  if p_name is null or length(btrim(p_name))<3 or length(btrim(p_name))>150 then raise exception 'Nom invalide (3 Ã  150 caractÃ¨res)';end if;
  v_slug:=lower(btrim(coalesce(p_slug,'')));
  if v_slug !~ '^[a-z0-9]+(-[a-z0-9]+)*$' or length(v_slug)>80 then raise exception 'Slug invalide';end if;
  if p_email is not null and p_email<>'' and p_email !~* '^[^@ ]+@[^@ ]+[.][^@ ]+$' then raise exception 'Email invalide';end if;
  insert into public.schools(name,slug,city,email,phone,address,is_active)
  values(btrim(p_name),v_slug,nullif(btrim(p_city),''),nullif(btrim(p_email),''),nullif(btrim(p_phone),''),nullif(btrim(p_address),''),true)
  returning * into v_after;
 else
  if p_school_id is null then raise exception 'Identifiant Ã©cole requis';end if;
  select * into v_before from public.schools where id=p_school_id for update;
  if not found then raise exception 'Ã‰cole introuvable';end if;
  if p_action='set_status' then
   if p_is_active is null then raise exception 'Statut requis';end if;
   update public.schools set is_active=p_is_active,updated_at=now() where id=p_school_id returning * into v_after;
  else
   if p_name is null or length(btrim(p_name))<3 or length(btrim(p_name))>150 then raise exception 'Nom invalide';end if;
   v_slug:=lower(btrim(coalesce(p_slug,'')));
   if v_slug !~ '^[a-z0-9]+(-[a-z0-9]+)*$' or length(v_slug)>80 then raise exception 'Slug invalide';end if;
   if p_email is not null and p_email<>'' and p_email !~* '^[^@ ]+@[^@ ]+[.][^@ ]+$' then raise exception 'Email invalide';end if;
   update public.schools set name=btrim(p_name),slug=v_slug,city=nullif(btrim(p_city),''),email=nullif(btrim(p_email),''),
   phone=nullif(btrim(p_phone),''),address=nullif(btrim(p_address),''),updated_at=now()
   where id=p_school_id returning * into v_after;
  end if;
 end if;
 insert into public.v1_platform_school_audit(school_id,actor_id,action,before_data,after_data)
 values(v_after.id,v_actor,p_action,to_jsonb(v_before),to_jsonb(v_after));
 return v_after;
end $$;
revoke all on function public.v1_platform_manage_school(text,uuid,text,text,text,text,text,text,boolean) from public,anon;
grant execute on function public.v1_platform_manage_school(text,uuid,text,text,text,text,text,text,boolean) to authenticated;
revoke insert,update,delete on public.schools from authenticated,anon;


-- ---------------- MIGRATION 28 / 47: 20261022172853_v2_platform_superadmin_management.sql ----------------
-- Remote migration 20261022172853 (v2_platform_superadmin_management)
-- Source: supabase_migrations.schema_migrations, project zgdjnaycsydohikejskk
-- Extracted verbatim for versioning (V4). Do not edit: already applied remotely.


create table if not exists public.v2_platform_audit (
 id uuid primary key default gen_random_uuid(),
 actor_id uuid not null references auth.users(id),
 action text not null,
 target_type text not null,
 target_id text,
 details jsonb not null default '{}'::jsonb,
 created_at timestamptz not null default now()
);
alter table public.v2_platform_audit enable row level security;
revoke all on public.v2_platform_audit from public,anon,authenticated;
revoke insert,update,delete on public.modules from anon,authenticated;
revoke all on public.modules from anon;
grant select on public.modules to authenticated;

create or replace function public.v2_platform_snapshot()
returns jsonb language plpgsql security definer set search_path='' as $$
begin
 if auth.uid() is null or not public.is_super_admin() then raise exception 'Super Admin required' using errcode='42501';end if;
 return jsonb_build_object(
  'schools',coalesce((select jsonb_agg(to_jsonb(x) order by x.created_at desc) from public.schools x),'[]'::jsonb),
  'modules',coalesce((select jsonb_agg(to_jsonb(x) order by x.pillar,x.name) from public.modules x),'[]'::jsonb),
  'links',coalesce((select jsonb_agg(to_jsonb(x)) from public.school_modules x),'[]'::jsonb),
  'plans',coalesce((select jsonb_agg(to_jsonb(x) order by x.created_at desc) from public.platform_plans x),'[]'::jsonb),
  'subscriptions',coalesce((select jsonb_agg(to_jsonb(x) order by x.created_at desc) from public.platform_subscriptions x),'[]'::jsonb),
  'billing',coalesce((select jsonb_agg(to_jsonb(x) order by x.created_at desc) from public.platform_billing_documents x),'[]'::jsonb),
  'users',coalesce((select jsonb_agg(jsonb_build_object('user_id',u.id,'email',u.email,'created_at',u.created_at,'last_sign_in_at',u.last_sign_in_at,'full_name',p.full_name,'global_role',p.role) order by u.created_at desc)
    from auth.users u left join public.user_profiles p on p.user_id=u.id),'[]'::jsonb),
  'memberships',coalesce((select jsonb_agg(to_jsonb(x) order by x.created_at desc) from public.school_memberships x),'[]'::jsonb),
  'activity',coalesce((select jsonb_agg(to_jsonb(a) order by a.created_at desc) from (select * from public.v2_platform_audit order by created_at desc limit 150) a),'[]'::jsonb),
  'school_audit',coalesce((select jsonb_agg(jsonb_build_object('school_id',a.school_id,'action',a.action,'actor_id',a.actor_id,'created_at',a.created_at) order by a.created_at desc) from (select * from public.v1_platform_school_audit order by created_at desc limit 100) a),'[]'::jsonb)
 );
end $$;
revoke all on function public.v2_platform_snapshot() from public,anon;
grant execute on function public.v2_platform_snapshot() to authenticated;

create or replace function public.v2_platform_execute(p_action text,p_payload jsonb)
returns jsonb language plpgsql security definer set search_path='' as $$
declare
 v_actor uuid:=auth.uid(); v_id uuid;v_school uuid;v_module text;v_plan text;v_status text;
 v_result jsonb;v_target text;v_before jsonb;v_name text;v_amount numeric;v_user uuid;
begin
 if v_actor is null or not public.is_super_admin() then raise exception 'Super Admin required' using errcode='42501';end if;
 if p_payload is null or jsonb_typeof(p_payload)<>'object' then raise exception 'Invalid payload' using errcode='22023';end if;
 if p_action='module_set' then
   v_school:=(p_payload->>'school_id')::uuid;v_module:=p_payload->>'module_id';
   if not exists(select 1 from public.schools where id=v_school) then raise exception 'School not found';end if;
   if not exists(select 1 from public.modules where id=v_module) then raise exception 'Module not found';end if;
   if jsonb_typeof(p_payload->'enabled')<>'boolean' then raise exception 'Enabled must be boolean';end if;
   if (p_payload->>'enabled')::boolean=false and exists(select 1 from public.modules where id=v_module and is_core=true) then
     raise exception 'Core module cannot be disabled';
   end if;
   insert into public.school_modules(school_id,module_id,is_enabled,activated_at)
   values(v_school,v_module,(p_payload->>'enabled')::boolean,case when (p_payload->>'enabled')::boolean then now() else null end)
   on conflict(school_id,module_id) do update set is_enabled=excluded.is_enabled,
     activated_at=case when excluded.is_enabled then coalesce(public.school_modules.activated_at,now()) else null end
   returning to_jsonb(public.school_modules.*) into v_result;
   v_target:=v_school::text||':'||v_module;
 elsif p_action='module_save' then
   v_module:=lower(btrim(p_payload->>'id'));v_name:=btrim(p_payload->>'name');
   if v_module !~ '^[a-z][a-z0-9_]{1,49}$' or length(v_name)<3 or length(v_name)>100 then raise exception 'Invalid module ID or name';end if;
   select to_jsonb(x) into v_before from public.modules x where x.id=v_module;
   if v_before is not null and (v_before->>'is_core')::boolean <> coalesce((p_payload->>'is_core')::boolean,false) then raise exception 'Core classification cannot be changed';end if;
   insert into public.modules(id,name,description,is_core,pillar)
   values(v_module,v_name,nullif(btrim(p_payload->>'description'),''),coalesce((p_payload->>'is_core')::boolean,false),nullif(btrim(p_payload->>'pillar'),''))
   on conflict(id) do update set name=excluded.name,description=excluded.description,pillar=excluded.pillar
   returning to_jsonb(public.modules.*) into v_result;
   v_target:=v_module;
 elsif p_action='plan_save' then
   v_plan:=lower(btrim(p_payload->>'id'));v_name:=btrim(p_payload->>'display_name');
   if v_plan !~ '^[a-z][a-z0-9_-]{1,49}$' or length(v_name)<3 or length(v_name)>100 then raise exception 'Invalid plan ID or name';end if;
   v_amount:=(p_payload->>'monthly_price_mad')::numeric;
   if v_amount<0 or v_amount>10000000 or scale(v_amount)>2 then raise exception 'Invalid price';end if;
   select to_jsonb(x) into v_before from public.platform_plans x where x.id=v_plan;
   insert into public.platform_plans(id,display_name,monthly_price_mad,currency,is_active)
   values(v_plan,v_name,v_amount,'MAD',coalesce((p_payload->>'is_active')::boolean,true))
   on conflict(id) do update set display_name=excluded.display_name,monthly_price_mad=excluded.monthly_price_mad,is_active=excluded.is_active
   returning to_jsonb(public.platform_plans.*) into v_result;
   v_target:=v_plan;
 elsif p_action='subscription_save' then
   v_school:=(p_payload->>'school_id')::uuid;v_plan:=p_payload->>'plan_id';
   v_status:=p_payload->>'status';
   if v_status not in ('trial','active','past_due','suspended','cancelled') then raise exception 'Invalid subscription status';end if;
   if not exists(select 1 from public.schools where id=v_school) then raise exception 'School not found';end if;
   if not exists(select 1 from public.platform_plans where id=v_plan) then raise exception 'Plan not found';end if;
   if nullif(p_payload->>'id','') is not null then
     v_id:=(p_payload->>'id')::uuid;
     select to_jsonb(x) into v_before from public.platform_subscriptions x where x.id=v_id and x.school_id=v_school for update;
     if v_before is null then raise exception 'Subscription not found for school';end if;
     update public.platform_subscriptions set plan_id=v_plan,status=v_status,
       starts_at=coalesce((p_payload->>'starts_at')::timestamptz,starts_at),
       ends_at=(p_payload->>'ends_at')::timestamptz
     where id=v_id returning to_jsonb(public.platform_subscriptions.*) into v_result;
   else
     insert into public.platform_subscriptions(school_id,plan_id,status,starts_at,ends_at)
     values(v_school,v_plan,v_status,coalesce((p_payload->>'starts_at')::timestamptz,now()),(p_payload->>'ends_at')::timestamptz)
     returning to_jsonb(public.platform_subscriptions.*) into v_result;
   end if;
   v_target:=v_result->>'id';
 elsif p_action='membership_save' then
   v_school:=(p_payload->>'school_id')::uuid;v_user:=(p_payload->>'user_id')::uuid;
   v_result:=to_jsonb(public.v1_manage_school_membership(v_school,v_user,p_payload->>'role',coalesce(p_payload->>'status','active'),now(),null));
   v_target:=v_user::text||':'||v_school::text;
 elsif p_action='billing_create' then
   v_school:=(p_payload->>'school_id')::uuid;
   v_amount:=(p_payload->>'amount_due_mad')::numeric;
   if v_amount<0 or v_amount>10000000 or scale(v_amount)>2 then raise exception 'Invalid billing amount';end if;
   v_name:=btrim(p_payload->>'reference');
   if length(v_name)<3 or length(v_name)>100 then raise exception 'Invalid reference';end if;
   v_id:=(p_payload->>'subscription_id')::uuid;
   if not exists(select 1 from public.platform_subscriptions where id=v_id and school_id=v_school) then raise exception 'Subscription does not belong to school';end if;
   insert into public.platform_billing_documents(school_id,subscription_id,reference,amount_due_mad,status,issued_on)
   values(v_school,v_id,v_name,v_amount,'issued',coalesce((p_payload->>'issued_on')::date,current_date))
   returning to_jsonb(public.platform_billing_documents.*) into v_result;
   v_target:=v_result->>'id';
 else
   raise exception 'Unsupported platform action' using errcode='22023';
 end if;
 insert into public.v2_platform_audit(actor_id,action,target_type,target_id,details)
 values(v_actor,p_action,split_part(p_action,'_',1),v_target,jsonb_build_object('before',v_before,'after',v_result));
 return v_result;
end $$;
revoke all on function public.v2_platform_execute(text,jsonb) from public,anon;
grant execute on function public.v2_platform_execute(text,jsonb) to authenticated;


-- ---------------- MIGRATION 29 / 47: 20261022181249_v3_school_branding_foundation.sql ----------------
-- Remote migration 20261022181249 (v3_school_branding_foundation)
-- Source: supabase_migrations.schema_migrations, project zgdjnaycsydohikejskk
-- Extracted verbatim for versioning (V4). Do not edit: already applied remotely.

create table if not exists public.school_branding (school_id uuid primary key references public.schools(id) on delete cascade, draft jsonb not null default '{}'::jsonb, published jsonb not null default '{}'::jsonb, version integer not null default 0, published_at timestamptz, updated_at timestamptz not null default now(), updated_by uuid references auth.users(id)); alter table public.school_branding enable row level security; revoke all on public.school_branding from public,anon,authenticated;


-- ---------------- MIGRATION 30 / 47: 20261022181256_v3_branding_manage_permission.sql ----------------
-- Remote migration 20261022181256 (v3_branding_manage_permission)
-- Source: supabase_migrations.schema_migrations, project zgdjnaycsydohikejskk
-- Extracted verbatim for versioning (V4). Do not edit: already applied remotely.

create or replace function public.v3_branding_can_manage(p_school_id uuid) returns boolean language sql stable security definer set search_path='' as $$ select auth.uid() is not null and (public.is_super_admin() or exists(select 1 from public.school_memberships m join public.schools s on s.id=m.school_id where m.school_id=p_school_id and m.user_id=auth.uid() and m.role='school_admin' and m.status='active' and m.effective_from<=now() and (m.effective_to is null or m.effective_to>now()) and s.is_active) or exists(select 1 from public.user_profiles u join public.schools s on s.id=u.school_id where u.user_id=auth.uid() and u.school_id=p_school_id and u.role='school_admin' and s.is_active)) $$; revoke all on function public.v3_branding_can_manage(uuid) from public,anon; grant execute on function public.v3_branding_can_manage(uuid) to authenticated;


-- ---------------- MIGRATION 31 / 47: 20261022181311_v3_branding_draft_publish_rpc.sql ----------------
-- Remote migration 20261022181311 (v3_branding_draft_publish_rpc)
-- Source: supabase_migrations.schema_migrations, project zgdjnaycsydohikejskk
-- Extracted verbatim for versioning (V4). Do not edit: already applied remotely.

create or replace function public.v3_branding_manage(p_school_id uuid,p_action text,p_brand jsonb default null) returns jsonb language plpgsql security definer set search_path='' as $$
declare v_row public.school_branding;v_brand jsonb;v_logo text;v_primary text;v_secondary text;v_before jsonb;
begin
 if not public.v3_branding_can_manage(p_school_id) then raise exception 'AccÃ¨s refusÃ©' using errcode='42501';end if;
 if not exists(select 1 from public.schools where id=p_school_id) then raise exception 'Ã‰cole introuvable';end if;
 insert into public.school_branding(school_id) values(p_school_id) on conflict do nothing;
 select * into v_row from public.school_branding where school_id=p_school_id for update;
 if p_action='get' then
   return jsonb_build_object('school_id',p_school_id,'draft',v_row.draft,'published',v_row.published,'version',v_row.version,'published_at',v_row.published_at);
 elsif p_action='save_draft' then
   if jsonb_typeof(p_brand)<>'object' then raise exception 'Configuration invalide';end if;
   if (select count(*) from jsonb_object_keys(p_brand))<>3 or not (p_brand ?& array['primary_color','secondary_color','logo_path']) then raise exception 'Champs inattendus';end if;
   v_primary:=p_brand->>'primary_color';v_secondary:=p_brand->>'secondary_color';v_logo:=p_brand->>'logo_path';
   if v_primary !~ '^#[0-9A-Fa-f]{6}$' or v_secondary !~ '^#[0-9A-Fa-f]{6}$' then raise exception 'Couleurs invalides';end if;
   if v_logo is not null and v_logo<>'' and v_logo !~ ('^'||p_school_id::text||'/[a-f0-9-]{36}[.](png|jpg|jpeg|webp)$') then raise exception 'Logo non autorisÃ©';end if;
   v_brand:=jsonb_build_object('primary_color',upper(v_primary),'secondary_color',upper(v_secondary),'logo_path',coalesce(v_logo,''));
   update public.school_branding set draft=v_brand,updated_at=now(),updated_by=auth.uid() where school_id=p_school_id returning * into v_row;
 elsif p_action='publish' then
   if not (v_row.draft ?& array['primary_color','secondary_color','logo_path']) then raise exception 'Enregistrez le brouillon avant publication';end if;
   v_before:=v_row.published;
   update public.school_branding set published=draft,version=version+1,published_at=now(),updated_at=now(),updated_by=auth.uid() where school_id=p_school_id returning * into v_row;
   update public.schools set primary_color=v_row.published->>'primary_color',secondary_color=v_row.published->>'secondary_color',
     logo_url=case when nullif(v_row.published->>'logo_path','') is null then null else 'https://zgdjnaycsydohikejskk.supabase.co/storage/v1/object/public/madrassaos-branding/'||(v_row.published->>'logo_path') end,updated_at=now()
   where id=p_school_id;
   insert into public.v2_platform_audit(actor_id,action,target_type,target_id,details)
   values(auth.uid(),'branding_publish','school',p_school_id::text,jsonb_build_object('previous',v_before,'published',v_row.published,'version',v_row.version));
 elsif p_action='reset_draft' then
   update public.school_branding set draft=published,updated_at=now(),updated_by=auth.uid() where school_id=p_school_id returning * into v_row;
 else raise exception 'Action inconnue';end if;
 return jsonb_build_object('school_id',p_school_id,'draft',v_row.draft,'published',v_row.published,'version',v_row.version,'published_at',v_row.published_at);
end $$;
revoke all on function public.v3_branding_manage(uuid,text,jsonb) from public,anon;
grant execute on function public.v3_branding_manage(uuid,text,jsonb) to authenticated;


-- ---------------- MIGRATION 32 / 47: 20261022181319_v3_public_school_brand_resolver.sql ----------------
-- Remote migration 20261022181319 (v3_public_school_brand_resolver)
-- Source: supabase_migrations.schema_migrations, project zgdjnaycsydohikejskk
-- Extracted verbatim for versioning (V4). Do not edit: already applied remotely.

create or replace function public.v3_branding_public(p_school_slug text)
returns jsonb language plpgsql stable security definer set search_path='' as $$
declare v_school public.schools;v_brand jsonb;v_version integer;
begin
 if p_school_slug is null or length(p_school_slug)>80 then return null;end if;
 select * into v_school from public.schools where slug=p_school_slug and is_active=true;
 if not found then return null;end if;
 select published,version into v_brand,v_version from public.school_branding where school_id=v_school.id;
 return jsonb_build_object('school_id',v_school.id,'school_name',v_school.name,'slug',v_school.slug,
   'primary_color',coalesce(v_brand->>'primary_color',v_school.primary_color,'#4165E8'),
   'secondary_color',coalesce(v_brand->>'secondary_color',v_school.secondary_color,'#17A98B'),
   'logo_url',case when nullif(v_brand->>'logo_path','') is not null then 'https://zgdjnaycsydohikejskk.supabase.co/storage/v1/object/public/madrassaos-branding/'||(v_brand->>'logo_path') else v_school.logo_url end,
   'version',coalesce(v_version,0));
end $$;
revoke all on function public.v3_branding_public(text) from public;
grant execute on function public.v3_branding_public(text) to anon,authenticated;


-- ---------------- MIGRATION 33 / 47: 20261022181326_v3_branding_logo_storage_bucket.sql ----------------
-- Remote migration 20261022181326 (v3_branding_logo_storage_bucket)
-- Source: supabase_migrations.schema_migrations, project zgdjnaycsydohikejskk
-- Extracted verbatim for versioning (V4). Do not edit: already applied remotely.

insert into storage.buckets(id,name,public,file_size_limit,allowed_mime_types) values('madrassaos-branding','madrassaos-branding',true,2097152,array['image/png','image/jpeg','image/webp']) on conflict(id) do update set public=true,file_size_limit=2097152,allowed_mime_types=array['image/png','image/jpeg','image/webp'];


-- ---------------- MIGRATION 34 / 47: 20261022181333_v3_branding_logo_upload_policy.sql ----------------
-- Remote migration 20261022181333 (v3_branding_logo_upload_policy)
-- Source: supabase_migrations.schema_migrations, project zgdjnaycsydohikejskk
-- Extracted verbatim for versioning (V4). Do not edit: already applied remotely.

create policy v3_branding_upload on storage.objects for insert to authenticated with check (bucket_id='madrassaos-branding' and name ~ '^[a-f0-9-]{36}/[a-f0-9-]{36}[.](png|jpg|jpeg|webp)$' and public.v3_branding_can_manage(((storage.foldername(name))[1])::uuid));


-- ---------------- MIGRATION 35 / 47: 20261022181646_v3_branding_prevent_revoked_membership_fallback.sql ----------------
-- Remote migration 20261022181646 (v3_branding_prevent_revoked_membership_fallback)
-- Source: supabase_migrations.schema_migrations, project zgdjnaycsydohikejskk
-- Extracted verbatim for versioning (V4). Do not edit: already applied remotely.

create or replace function public.v3_branding_can_manage(p_school_id uuid) returns boolean language sql stable security definer set search_path='' as $$
select auth.uid() is not null and (
 public.is_super_admin()
 or exists(select 1 from public.school_memberships m join public.schools s on s.id=m.school_id
  where m.school_id=p_school_id and m.user_id=auth.uid() and m.role='school_admin'
  and m.status='active' and m.effective_from<=now() and (m.effective_to is null or m.effective_to>now()) and s.is_active)
 or (
  not exists(select 1 from public.school_memberships m where m.user_id=auth.uid() and m.school_id=p_school_id)
  and exists(select 1 from public.user_profiles u join public.schools s on s.id=u.school_id
   where u.user_id=auth.uid() and u.school_id=p_school_id and u.role='school_admin' and s.is_active)
 )
) $$;


-- ---------------- MIGRATION 36 / 47: 20261022181748_v3_branding_verify_logo_object_exists.sql ----------------
-- Remote migration 20261022181748 (v3_branding_verify_logo_object_exists)
-- Source: supabase_migrations.schema_migrations, project zgdjnaycsydohikejskk
-- Extracted verbatim for versioning (V4). Do not edit: already applied remotely.

create or replace function public.v3_branding_validate_logo() returns trigger language plpgsql security definer set search_path='' as $$
declare v_path text;
begin
 v_path:=new.draft->>'logo_path';
 if v_path is not null and v_path<>'' then
  if v_path !~ ('^'||new.school_id::text||'/[a-f0-9-]{36}[.](png|jpg|jpeg|webp)$') then raise exception 'Chemin de logo invalide';end if;
  if not exists(select 1 from storage.objects o where o.bucket_id='madrassaos-branding' and o.name=v_path) then raise exception 'Le fichier du logo est introuvable';end if;
 end if;
 return new;
end $$;
revoke all on function public.v3_branding_validate_logo() from public,anon,authenticated;
create trigger v3_branding_check_uploaded_logo before insert or update of draft on public.school_branding for each row execute function public.v3_branding_validate_logo();


-- ---------------- MIGRATION 37 / 47: 20261129171010_v3_01_enums_and_schema_compat.sql ----------------
-- Remote migration 20261129171010 (v3_01_enums_and_schema_compat)
-- Source: supabase_migrations.schema_migrations, project zgdjnaycsydohikejskk
-- Extracted verbatim for versioning (V4). Do not edit: already applied remotely.

-- ==============================================================================
-- v3_01_enums_and_schema_compat.sql
-- Non-destructive V3 evolution: domain enums, shared table compatibility,
-- platform_admins, school_groups, and strictly isolated SaaS tables.
-- ==============================================================================

CREATE EXTENSION IF NOT EXISTS "pgcrypto";
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

DO $$ BEGIN
  IF NOT EXISTS (SELECT 1 FROM pg_type t JOIN pg_namespace n ON n.oid = t.typnamespace WHERE n.nspname = 'public' AND t.typname = 'school_status') THEN
    CREATE TYPE public.school_status AS ENUM ('draft', 'trial', 'active', 'suspended', 'archived');
  END IF;
  IF NOT EXISTS (SELECT 1 FROM pg_type t JOIN pg_namespace n ON n.oid = t.typnamespace WHERE n.nspname = 'public' AND t.typname = 'subscription_status') THEN
    CREATE TYPE public.subscription_status AS ENUM ('trial', 'active', 'past_due', 'suspended', 'cancelled');
  END IF;
  IF NOT EXISTS (SELECT 1 FROM pg_type t JOIN pg_namespace n ON n.oid = t.typnamespace WHERE n.nspname = 'public' AND t.typname = 'platform_role_code') THEN
    CREATE TYPE public.platform_role_code AS ENUM ('super_admin', 'tech_admin', 'client_manager', 'billing_manager', 'support_agent', 'sales_rep', 'auditor');
  END IF;
  IF NOT EXISTS (SELECT 1 FROM pg_type t JOIN pg_namespace n ON n.oid = t.typnamespace WHERE n.nspname = 'public' AND t.typname = 'membership_status') THEN
    CREATE TYPE public.membership_status AS ENUM ('active', 'suspended', 'revoked');
  END IF;
  IF NOT EXISTS (SELECT 1 FROM pg_type t JOIN pg_namespace n ON n.oid = t.typnamespace WHERE n.nspname = 'public' AND t.typname = 'delegation_status') THEN
    CREATE TYPE public.delegation_status AS ENUM ('pending', 'active', 'revoked', 'expired');
  END IF;
  IF NOT EXISTS (SELECT 1 FROM pg_type t JOIN pg_namespace n ON n.oid = t.typnamespace WHERE n.nspname = 'public' AND t.typname = 'approval_domain') THEN
    CREATE TYPE public.approval_domain AS ENUM ('school', 'saas');
  END IF;
  IF NOT EXISTS (SELECT 1 FROM pg_type t JOIN pg_namespace n ON n.oid = t.typnamespace WHERE n.nspname = 'public' AND t.typname = 'approval_status') THEN
    CREATE TYPE public.approval_status AS ENUM ('pending', 'approved', 'rejected', 'executed', 'cancelled');
  END IF;
  IF NOT EXISTS (SELECT 1 FROM pg_type t JOIN pg_namespace n ON n.oid = t.typnamespace WHERE n.nspname = 'public' AND t.typname = 'academic_year_status') THEN
    CREATE TYPE public.academic_year_status AS ENUM ('preparation', 'active', 'closed', 'archived');
  END IF;
  IF NOT EXISTS (SELECT 1 FROM pg_type t JOIN pg_namespace n ON n.oid = t.typnamespace WHERE n.nspname = 'public' AND t.typname = 'enrollment_status') THEN
    CREATE TYPE public.enrollment_status AS ENUM ('enrolled', 'promoted', 'retained', 'transferred', 'withdrawn');
  END IF;
  IF NOT EXISTS (SELECT 1 FROM pg_type t JOIN pg_namespace n ON n.oid = t.typnamespace WHERE n.nspname = 'public' AND t.typname = 'grade_special_status') THEN
    CREATE TYPE public.grade_special_status AS ENUM ('numeric', 'absent', 'exempt', 'not_entered');
  END IF;
  IF NOT EXISTS (SELECT 1 FROM pg_type t JOIN pg_namespace n ON n.oid = t.typnamespace WHERE n.nspname = 'public' AND t.typname = 'evaluation_status') THEN
    CREATE TYPE public.evaluation_status AS ENUM ('draft', 'ready', 'locked');
  END IF;
  IF NOT EXISTS (SELECT 1 FROM pg_type t JOIN pg_namespace n ON n.oid = t.typnamespace WHERE n.nspname = 'public' AND t.typname = 'invoice_status') THEN
    CREATE TYPE public.invoice_status AS ENUM ('draft', 'issued', 'partial', 'paid', 'cancelled');
  END IF;
  IF NOT EXISTS (SELECT 1 FROM pg_type t JOIN pg_namespace n ON n.oid = t.typnamespace WHERE n.nspname = 'public' AND t.typname = 'payment_method') THEN
    CREATE TYPE public.payment_method AS ENUM ('cash', 'check', 'transfer', 'online');
  END IF;
  IF NOT EXISTS (SELECT 1 FROM pg_type t JOIN pg_namespace n ON n.oid = t.typnamespace WHERE n.nspname = 'public' AND t.typname = 'payment_status') THEN
    CREATE TYPE public.payment_status AS ENUM ('recorded', 'reversed');
  END IF;
  IF NOT EXISTS (SELECT 1 FROM pg_type t JOIN pg_namespace n ON n.oid = t.typnamespace WHERE n.nspname = 'public' AND t.typname = 'attendance_status') THEN
    CREATE TYPE public.attendance_status AS ENUM ('present', 'absent', 'late', 'excused');
  END IF;
END $$;

-- 1. Evolve public.profiles non-destructively & ensure all auth.users have a profile
ALTER TABLE public.profiles
  ADD COLUMN IF NOT EXISTS full_name TEXT,
  ADD COLUMN IF NOT EXISTS preferred_locale TEXT NOT NULL DEFAULT 'fr' CHECK (preferred_locale IN ('fr', 'ar', 'en')),
  ADD COLUMN IF NOT EXISTS updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW();

INSERT INTO public.profiles (id, school_id, role, first_name, last_name, email, full_name, is_active)
SELECT
  u.id,
  up.school_id,
  COALESCE(
    CASE
      WHEN up.role IN ('super_admin','school_admin','staff','teacher','student','parent') THEN up.role::public.user_role
      ELSE 'school_admin'::public.user_role
    END,
    'staff'::public.user_role
  ),
  COALESCE(NULLIF(split_part(COALESCE(up.full_name, u.email), ' ', 1), ''), 'Utilisateur'),
  '',
  u.email,
  COALESCE(NULLIF(up.full_name, ''), u.email),
  TRUE
FROM auth.users u
LEFT JOIN public.user_profiles up ON up.user_id = u.id
ON CONFLICT (id) DO NOTHING;

UPDATE public.profiles
SET full_name = COALESCE(NULLIF(full_name, ''), NULLIF(trim(concat_ws(' ', first_name, last_name)), ''), email::text)
WHERE full_name IS NULL OR full_name = '';

-- 2. Platform Admins & School Groups
CREATE TABLE IF NOT EXISTS public.platform_admins (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  role_code public.platform_role_code NOT NULL,
  is_active BOOLEAN NOT NULL DEFAULT TRUE,
  granted_by UUID REFERENCES public.profiles(id),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  UNIQUE (user_id, role_code)
);

INSERT INTO public.platform_admins (user_id, role_code, is_active)
SELECT id, 'super_admin'::public.platform_role_code, TRUE
FROM public.profiles
WHERE role = 'super_admin'
ON CONFLICT (user_id, role_code) DO NOTHING;

CREATE TABLE IF NOT EXISTS public.school_groups (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  code TEXT NOT NULL UNIQUE,
  name TEXT NOT NULL,
  owner_user_id UUID NOT NULL REFERENCES public.profiles(id),
  shared_policies JSONB NOT NULL DEFAULT '{}'::jsonb,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 3. Evolve public.schools non-destructively
ALTER TABLE public.schools
  ADD COLUMN IF NOT EXISTS code TEXT,
  ADD COLUMN IF NOT EXISTS group_id UUID REFERENCES public.school_groups(id) ON DELETE SET NULL,
  ADD COLUMN IF NOT EXISTS owner_user_id UUID REFERENCES public.profiles(id),
  ADD COLUMN IF NOT EXISTS status public.school_status NOT NULL DEFAULT 'active',
  ADD COLUMN IF NOT EXISTS official_name TEXT,
  ADD COLUMN IF NOT EXISTS commercial_name TEXT,
  ADD COLUMN IF NOT EXISTS banner_url TEXT,
  ADD COLUMN IF NOT EXISTS accent_color TEXT NOT NULL DEFAULT '#087F78',
  ADD COLUMN IF NOT EXISTS country_code CHAR(2) NOT NULL DEFAULT 'MA',
  ADD COLUMN IF NOT EXISTS currency_code CHAR(3) NOT NULL DEFAULT 'MAD',
  ADD COLUMN IF NOT EXISTS timezone TEXT NOT NULL DEFAULT 'Africa/Casablanca',
  ADD COLUMN IF NOT EXISTS enabled_modules TEXT[] NOT NULL DEFAULT ARRAY['M01','M02','M03','M04','M05','M06','M07','M08','M09','M10','M11','M12','M13','M14']::TEXT[];

UPDATE public.schools s
SET
  code = COALESCE(s.code, s.slug),
  official_name = COALESCE(s.official_name, s.name),
  commercial_name = COALESCE(s.commercial_name, s.name),
  owner_user_id = COALESCE(
    s.owner_user_id,
    (SELECT m.user_id FROM public.school_memberships m WHERE m.school_id = s.id AND m.role IN ('school_admin', 'director') AND m.status = 'active' ORDER BY m.created_at LIMIT 1),
    (SELECT p.id FROM public.profiles p WHERE p.role = 'super_admin' LIMIT 1)
  );

CREATE UNIQUE INDEX IF NOT EXISTS idx_schools_code_unique ON public.schools(code) WHERE code IS NOT NULL;

-- 4. SaaS Commercial Tables (STRICTLY SEPARATED from school finance)
CREATE TABLE IF NOT EXISTS public.saas_prospects (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  school_name TEXT NOT NULL,
  contact_name TEXT NOT NULL,
  contact_email TEXT NOT NULL,
  contact_phone TEXT,
  city TEXT,
  country_code CHAR(2) NOT NULL DEFAULT 'MA',
  stage TEXT NOT NULL DEFAULT 'lead' CHECK (stage IN ('lead', 'qualified', 'proposal', 'won', 'lost')),
  assigned_to UUID REFERENCES public.profiles(id),
  notes TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS public.saas_plans (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  code TEXT NOT NULL UNIQUE,
  name TEXT NOT NULL,
  price_cents INTEGER NOT NULL CHECK (price_cents >= 0),
  billing_cycle_months INTEGER NOT NULL DEFAULT 12 CHECK (billing_cycle_months > 0),
  included_modules TEXT[] NOT NULL DEFAULT ARRAY['M01', 'M02', 'M03']::TEXT[],
  max_students INTEGER NOT NULL DEFAULT 500,
  is_trial_plan BOOLEAN NOT NULL DEFAULT FALSE,
  is_active BOOLEAN NOT NULL DEFAULT TRUE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS public.saas_subscriptions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  school_id UUID NOT NULL REFERENCES public.schools(id) ON DELETE RESTRICT,
  plan_id UUID NOT NULL REFERENCES public.saas_plans(id) ON DELETE RESTRICT,
  status public.subscription_status NOT NULL DEFAULT 'trial',
  starts_on DATE NOT NULL,
  ends_on DATE NOT NULL,
  auto_renew BOOLEAN NOT NULL DEFAULT TRUE,
  revision INTEGER NOT NULL DEFAULT 1,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  CHECK (ends_on > starts_on)
);

CREATE TABLE IF NOT EXISTS public.saas_invoices (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  school_id UUID NOT NULL REFERENCES public.schools(id) ON DELETE RESTRICT,
  subscription_id UUID NOT NULL REFERENCES public.saas_subscriptions(id) ON DELETE RESTRICT,
  invoice_number TEXT NOT NULL UNIQUE,
  period_start DATE NOT NULL,
  period_end DATE NOT NULL,
  amount_cents INTEGER NOT NULL CHECK (amount_cents >= 0),
  paid_cents INTEGER NOT NULL DEFAULT 0 CHECK (paid_cents >= 0),
  status public.invoice_status NOT NULL DEFAULT 'issued',
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  CHECK (paid_cents <= amount_cents OR status = 'cancelled')
);

CREATE TABLE IF NOT EXISTS public.saas_payments (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  saas_invoice_id UUID NOT NULL REFERENCES public.saas_invoices(id) ON DELETE RESTRICT,
  amount_cents INTEGER NOT NULL CHECK (amount_cents > 0),
  idempotency_key TEXT NOT NULL UNIQUE,
  method public.payment_method NOT NULL DEFAULT 'transfer',
  reference TEXT,
  recorded_by UUID REFERENCES public.profiles(id),
  paid_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS public.saas_support_tickets (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  school_id UUID REFERENCES public.schools(id) ON DELETE SET NULL,
  created_by UUID NOT NULL REFERENCES public.profiles(id),
  assigned_to UUID REFERENCES public.profiles(id),
  subject TEXT NOT NULL,
  priority TEXT NOT NULL DEFAULT 'normal' CHECK (priority IN ('low', 'normal', 'high', 'urgent')),
  status TEXT NOT NULL DEFAULT 'open' CHECK (status IN ('open', 'in_progress', 'waiting_client', 'resolved', 'closed')),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);


-- ---------------- MIGRATION 38 / 47: 20261129171034_v3_02_governance_academics_admissions.sql ----------------
-- Remote migration 20261129171034 (v3_02_governance_academics_admissions)
-- Source: supabase_migrations.schema_migrations, project zgdjnaycsydohikejskk
-- Extracted verbatim for versioning (V4). Do not edit: already applied remotely.

-- ==============================================================================
-- v3_02_governance_academics_admissions.sql
-- Governance (IAM/RBAC, C01 stable roles, delegations, approvals, audit_logs)
-- and Academics & Admissions (non-destructive evolution + new V2/V3 tables).
-- ==============================================================================

-- 1. Governance & RBAC
CREATE TABLE IF NOT EXISTS public.school_roles (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  school_id UUID NOT NULL REFERENCES public.schools(id) ON DELETE CASCADE,
  code TEXT NOT NULL,
  origin TEXT NOT NULL CHECK (origin IN ('system', 'custom')),
  route TEXT NOT NULL,
  label TEXT NOT NULL,
  is_sensitive BOOLEAN NOT NULL DEFAULT FALSE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  UNIQUE (school_id, code)
);

CREATE TABLE IF NOT EXISTS public.role_permissions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  role_id UUID NOT NULL REFERENCES public.school_roles(id) ON DELETE CASCADE,
  permission_code TEXT NOT NULL,
  scope_rule TEXT NOT NULL DEFAULT 'school' CHECK (scope_rule IN ('school', 'assigned_classes', 'assigned_subjects', 'self', 'children')),
  UNIQUE (role_id, permission_code)
);

CREATE TABLE IF NOT EXISTS public.memberships (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  school_id UUID NOT NULL REFERENCES public.schools(id) ON DELETE CASCADE,
  user_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  role_id UUID NOT NULL REFERENCES public.school_roles(id) ON DELETE RESTRICT,
  status public.membership_status NOT NULL DEFAULT 'active',
  assigned_class_ids UUID[] NOT NULL DEFAULT ARRAY[]::UUID[],
  assigned_subject_ids UUID[] NOT NULL DEFAULT ARRAY[]::UUID[],
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  UNIQUE (school_id, user_id, role_id)
);

CREATE TABLE IF NOT EXISTS public.delegations (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  school_id UUID NOT NULL REFERENCES public.schools(id) ON DELETE CASCADE,
  delegator_user_id UUID NOT NULL REFERENCES public.profiles(id),
  delegate_user_id UUID NOT NULL REFERENCES public.profiles(id),
  granted_permissions TEXT[] NOT NULL CHECK (cardinality(granted_permissions) > 0),
  starts_at TIMESTAMPTZ NOT NULL,
  ends_at TIMESTAMPTZ NOT NULL,
  status public.delegation_status NOT NULL DEFAULT 'pending',
  reason TEXT NOT NULL,
  revoked_by UUID REFERENCES public.profiles(id),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  CHECK (ends_at > starts_at),
  CHECK (delegator_user_id <> delegate_user_id)
);

CREATE TABLE IF NOT EXISTS public.approval_requests (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  domain public.approval_domain NOT NULL,
  school_id UUID REFERENCES public.schools(id) ON DELETE CASCADE,
  action_type TEXT NOT NULL,
  target_table TEXT NOT NULL,
  target_id UUID,
  payload JSONB NOT NULL DEFAULT '{}'::jsonb,
  status public.approval_status NOT NULL DEFAULT 'pending',
  requester_user_id UUID NOT NULL REFERENCES public.profiles(id),
  approver_user_id UUID REFERENCES public.profiles(id),
  executor_user_id UUID REFERENCES public.profiles(id),
  requested_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  decided_at TIMESTAMPTZ,
  executed_at TIMESTAMPTZ,
  CHECK (domain = 'saas' OR school_id IS NOT NULL),
  CHECK (approver_user_id IS NULL OR approver_user_id <> requester_user_id),
  CHECK (executor_user_id IS NULL OR executor_user_id <> requester_user_id)
);

CREATE TABLE IF NOT EXISTS public.audit_logs (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  domain public.approval_domain NOT NULL DEFAULT 'school',
  school_id UUID REFERENCES public.schools(id) ON DELETE SET NULL,
  actor_user_id UUID REFERENCES public.profiles(id),
  action_code TEXT NOT NULL,
  entity_type TEXT NOT NULL,
  entity_id TEXT,
  metadata JSONB NOT NULL DEFAULT '{}'::jsonb,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_audit_logs_school_created ON public.audit_logs(school_id, created_at DESC);

-- Composite uniqueness & FK integrity for governance
DO $$ BEGIN
  IF NOT EXISTS (SELECT 1 FROM pg_constraint WHERE conname = 'v2_role_school_unique') THEN
    ALTER TABLE public.school_roles ADD CONSTRAINT v2_role_school_unique UNIQUE(id, school_id);
  END IF;
  IF NOT EXISTS (SELECT 1 FROM pg_constraint WHERE conname = 'v2_membership_role_school') THEN
    ALTER TABLE public.memberships ADD CONSTRAINT v2_membership_role_school FOREIGN KEY(role_id, school_id) REFERENCES public.school_roles(id, school_id);
  END IF;
END $$;

-- Seed system roles for existing schools & bridge existing school_memberships
INSERT INTO public.school_roles (school_id, code, origin, route, label, is_sensitive)
SELECT s.id, r.code, 'system', r.route, r.label, r.is_sensitive
FROM public.schools s
CROSS JOIN (VALUES
  ('owner', '/school/dashboard', 'PropriÃ©taire / Fondateur', true),
  ('director', '/school/dashboard', 'Directeur GÃ©nÃ©ral', true),
  ('pedagogic_director', '/school/academics', 'Directeur PÃ©dagogique', false),
  ('school_admin', '/school/workspace', 'Administration & SecrÃ©tariat', false),
  ('finance', '/school/finance', 'Direction FinanciÃ¨re / Ã‰conomat', true),
  ('teacher', '/portal/teacher', 'Enseignant', false),
  ('parent', '/portal/parent', 'Parent / Tuteur', false),
  ('student', '/portal/student', 'Ã‰lÃ¨ve', false)
) AS r(code, route, label, is_sensitive)
ON CONFLICT (school_id, code) DO NOTHING;

INSERT INTO public.memberships (school_id, user_id, role_id, status)
SELECT
  sm.school_id,
  sm.user_id,
  sr.id,
  CASE WHEN sm.status = 'active' THEN 'active'::public.membership_status ELSE 'suspended'::public.membership_status END
FROM public.school_memberships sm
JOIN public.school_roles sr ON sr.school_id = sm.school_id AND sr.code = CASE WHEN sm.role = 'staff' THEN 'school_admin' ELSE sm.role END
JOIN public.profiles p ON p.id = sm.user_id
ON CONFLICT (school_id, user_id, role_id) DO NOTHING;

-- 2. Evolve academic_years non-destructively
ALTER TABLE public.academic_years
  ADD COLUMN IF NOT EXISTS label TEXT,
  ADD COLUMN IF NOT EXISTS is_current BOOLEAN NOT NULL DEFAULT FALSE,
  ADD COLUMN IF NOT EXISTS updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW();

UPDATE public.academic_years SET label = COALESCE(label, name) WHERE label IS NULL;

DO $$ BEGIN
  IF NOT EXISTS (SELECT 1 FROM pg_constraint WHERE conname = 'v2_year_school_unique') THEN
    ALTER TABLE public.academic_years ADD CONSTRAINT v2_year_school_unique UNIQUE(id, school_id);
  END IF;
END $$;

CREATE UNIQUE INDEX IF NOT EXISTS v2_one_active_year ON public.academic_years(school_id) WHERE status = 'active';

-- 3. Evolve classes non-destructively
ALTER TABLE public.classes
  ADD COLUMN IF NOT EXISTS academic_year_id UUID REFERENCES public.academic_years(id) ON DELETE RESTRICT,
  ADD COLUMN IF NOT EXISTS level_name TEXT,
  ADD COLUMN IF NOT EXISTS capacity INTEGER NOT NULL DEFAULT 30,
  ADD COLUMN IF NOT EXISTS homeroom_teacher_id UUID REFERENCES public.profiles(id),
  ADD COLUMN IF NOT EXISTS updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW();

UPDATE public.classes
SET
  level_name = COALESCE(level_name, level),
  capacity = COALESCE(capacity, max_students, 30)
WHERE level_name IS NULL;

DO $$ BEGIN
  IF NOT EXISTS (SELECT 1 FROM pg_constraint WHERE conname = 'v2_class_year_school') THEN
    ALTER TABLE public.classes ADD CONSTRAINT v2_class_year_school FOREIGN KEY(academic_year_id, school_id) REFERENCES public.academic_years(id, school_id);
  END IF;
END $$;

-- 4. Evolve subjects non-destructively
ALTER TABLE public.subjects
  ADD COLUMN IF NOT EXISTS name_ar TEXT,
  ADD COLUMN IF NOT EXISTS name_en TEXT,
  ADD COLUMN IF NOT EXISTS is_active BOOLEAN NOT NULL DEFAULT TRUE;

-- 5. Evolve students non-destructively
ALTER TABLE public.students
  ADD COLUMN IF NOT EXISTS student_number TEXT,
  ADD COLUMN IF NOT EXISTS user_id UUID REFERENCES public.profiles(id) ON DELETE SET NULL,
  ADD COLUMN IF NOT EXISTS updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW();

UPDATE public.students SET student_number = COALESCE(student_number, matricule) WHERE student_number IS NULL;

-- 6. New Academics & Admissions tables
CREATE TABLE IF NOT EXISTS public.class_subject_coefficients (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  school_id UUID NOT NULL REFERENCES public.schools(id) ON DELETE CASCADE,
  class_id UUID NOT NULL REFERENCES public.classes(id) ON DELETE CASCADE,
  subject_id UUID NOT NULL REFERENCES public.subjects(id) ON DELETE CASCADE,
  coefficient NUMERIC(5,2) NOT NULL DEFAULT 1.00 CHECK (coefficient > 0),
  teacher_user_id UUID REFERENCES public.profiles(id) ON DELETE SET NULL,
  UNIQUE (class_id, subject_id)
);

CREATE TABLE IF NOT EXISTS public.guardians (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  school_id UUID NOT NULL REFERENCES public.schools(id) ON DELETE CASCADE,
  user_id UUID REFERENCES public.profiles(id) ON DELETE SET NULL,
  full_name TEXT NOT NULL,
  phone TEXT NOT NULL,
  email TEXT,
  national_id TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS public.student_guardians (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  school_id UUID NOT NULL REFERENCES public.schools(id) ON DELETE CASCADE,
  student_id UUID NOT NULL REFERENCES public.students(id) ON DELETE CASCADE,
  guardian_id UUID NOT NULL REFERENCES public.guardians(id) ON DELETE CASCADE,
  relationship TEXT NOT NULL DEFAULT 'parent' CHECK (relationship IN ('father', 'mother', 'tutor', 'parent')),
  is_primary BOOLEAN NOT NULL DEFAULT FALSE,
  is_financial_responsible BOOLEAN NOT NULL DEFAULT TRUE,
  UNIQUE (student_id, guardian_id)
);

CREATE TABLE IF NOT EXISTS public.enrollments (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  school_id UUID NOT NULL REFERENCES public.schools(id) ON DELETE CASCADE,
  student_id UUID NOT NULL REFERENCES public.students(id) ON DELETE CASCADE,
  academic_year_id UUID NOT NULL REFERENCES public.academic_years(id) ON DELETE RESTRICT,
  class_id UUID NOT NULL REFERENCES public.classes(id) ON DELETE RESTRICT,
  status public.enrollment_status NOT NULL DEFAULT 'enrolled',
  enrolled_at DATE NOT NULL DEFAULT CURRENT_DATE,
  UNIQUE (student_id, academic_year_id)
);

CREATE TABLE IF NOT EXISTS public.admissions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  school_id UUID NOT NULL REFERENCES public.schools(id) ON DELETE CASCADE,
  target_academic_year_id UUID NOT NULL REFERENCES public.academic_years(id) ON DELETE RESTRICT,
  candidate_first_name TEXT NOT NULL,
  candidate_last_name TEXT NOT NULL,
  desired_level TEXT NOT NULL,
  guardian_name TEXT NOT NULL,
  guardian_phone TEXT NOT NULL,
  guardian_email TEXT,
  stage TEXT NOT NULL DEFAULT 'submitted' CHECK (stage IN ('submitted', 'reviewing', 'accepted', 'waitlist', 'rejected', 'converted')),
  documents_checklist JSONB NOT NULL DEFAULT '[]'::jsonb,
  converted_student_id UUID REFERENCES public.students(id),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Evolve timetable_slots & evaluations non-destructively
ALTER TABLE public.timetable_slots
  ADD COLUMN IF NOT EXISTS academic_year_id UUID REFERENCES public.academic_years(id) ON DELETE CASCADE,
  ADD COLUMN IF NOT EXISTS teacher_user_id UUID REFERENCES public.profiles(id) ON DELETE SET NULL;

ALTER TABLE public.evaluations
  ADD COLUMN IF NOT EXISTS academic_year_id UUID REFERENCES public.academic_years(id) ON DELETE CASCADE,
  ADD COLUMN IF NOT EXISTS teacher_user_id UUID REFERENCES public.profiles(id) ON DELETE SET NULL,
  ADD COLUMN IF NOT EXISTS is_formative BOOLEAN NOT NULL DEFAULT FALSE,
  ADD COLUMN IF NOT EXISTS weight NUMERIC(5,2) NOT NULL DEFAULT 1.00,
  ADD COLUMN IF NOT EXISTS status public.evaluation_status NOT NULL DEFAULT 'draft';

CREATE TABLE IF NOT EXISTS public.grade_entries (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  school_id UUID NOT NULL REFERENCES public.schools(id) ON DELETE CASCADE,
  evaluation_id UUID NOT NULL REFERENCES public.evaluations(id) ON DELETE CASCADE,
  student_id UUID NOT NULL REFERENCES public.students(id) ON DELETE CASCADE,
  special_status public.grade_special_status NOT NULL DEFAULT 'not_entered',
  score NUMERIC(5,2) CHECK (score >= 0 AND score <= 20),
  comment TEXT,
  entered_by UUID REFERENCES public.profiles(id),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  UNIQUE (evaluation_id, student_id),
  CHECK (
    (special_status = 'numeric' AND score IS NOT NULL)
    OR (special_status IN ('absent', 'exempt', 'not_entered') AND score IS NULL)
  )
);

CREATE TABLE IF NOT EXISTS public.report_card_snapshots (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  school_id UUID NOT NULL REFERENCES public.schools(id) ON DELETE CASCADE,
  academic_year_id UUID NOT NULL REFERENCES public.academic_years(id) ON DELETE CASCADE,
  class_id UUID NOT NULL REFERENCES public.classes(id) ON DELETE CASCADE,
  student_id UUID NOT NULL REFERENCES public.students(id) ON DELETE CASCADE,
  term TEXT NOT NULL,
  version INTEGER NOT NULL DEFAULT 1,
  general_average NUMERIC(5,2) NOT NULL,
  class_rank INTEGER,
  total_students INTEGER,
  decision TEXT,
  payload JSONB NOT NULL,
  payload_hash TEXT NOT NULL,
  visa_signed_by UUID REFERENCES public.profiles(id),
  visa_signed_at TIMESTAMPTZ,
  is_published_to_family BOOLEAN NOT NULL DEFAULT FALSE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  UNIQUE (student_id, academic_year_id, term, version)
);


-- ---------------- MIGRATION 39 / 47: 20261129171117_v3_03_attendance_finance_logistics_docs.sql ----------------
-- Remote migration 20261129171117 (v3_03_attendance_finance_logistics_docs)
-- Source: supabase_migrations.schema_migrations, project zgdjnaycsydohikejskk
-- Extracted verbatim for versioning (V4). Do not edit: already applied remotely.

-- ==============================================================================
-- v3_03_attendance_finance_logistics_docs.sql
-- Attendance & slot justifications, Homework, School Finance (strictly isolated
-- from SaaS finance), Transport, Canteen, Library, HR, Messaging, Tasks, Docs, Massar.
-- ==============================================================================

-- 1. Attendance, Justifications (per-slot & daily), Homework, Competencies, Discipline
CREATE TABLE IF NOT EXISTS public.attendance_records (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  school_id UUID NOT NULL REFERENCES public.schools(id) ON DELETE CASCADE,
  academic_year_id UUID NOT NULL REFERENCES public.academic_years(id) ON DELETE CASCADE,
  class_id UUID NOT NULL REFERENCES public.classes(id) ON DELETE CASCADE,
  student_id UUID NOT NULL REFERENCES public.students(id) ON DELETE CASCADE,
  timetable_slot_id UUID REFERENCES public.timetable_slots(id) ON DELETE SET NULL,
  attendance_date DATE NOT NULL,
  status public.attendance_status NOT NULL,
  late_minutes INTEGER NOT NULL DEFAULT 0 CHECK (late_minutes >= 0),
  recorded_by UUID REFERENCES public.profiles(id),
  note TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS public.attendance_justifications (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  school_id UUID NOT NULL REFERENCES public.schools(id) ON DELETE CASCADE,
  attendance_record_id UUID NOT NULL REFERENCES public.attendance_records(id) ON DELETE CASCADE,
  submitted_by UUID NOT NULL REFERENCES public.profiles(id),
  reason TEXT NOT NULL,
  attachment_path TEXT,
  status TEXT NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'accepted', 'rejected')),
  reviewed_by UUID REFERENCES public.profiles(id),
  reviewed_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS public.homework_assignments (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  school_id UUID NOT NULL REFERENCES public.schools(id) ON DELETE CASCADE,
  class_id UUID NOT NULL REFERENCES public.classes(id) ON DELETE CASCADE,
  subject_id UUID NOT NULL REFERENCES public.subjects(id) ON DELETE CASCADE,
  teacher_user_id UUID NOT NULL REFERENCES public.profiles(id),
  title TEXT NOT NULL,
  instructions TEXT NOT NULL,
  due_at TIMESTAMPTZ NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS public.homework_submissions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  school_id UUID NOT NULL REFERENCES public.schools(id) ON DELETE CASCADE,
  assignment_id UUID NOT NULL REFERENCES public.homework_assignments(id) ON DELETE CASCADE,
  student_id UUID NOT NULL REFERENCES public.students(id) ON DELETE CASCADE,
  content TEXT,
  attachment_path TEXT,
  submitted_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  teacher_feedback TEXT,
  status TEXT NOT NULL DEFAULT 'submitted' CHECK (status IN ('submitted', 'reviewed', 'returned')),
  UNIQUE (assignment_id, student_id)
);

CREATE TABLE IF NOT EXISTS public.competency_assessments (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  school_id UUID NOT NULL REFERENCES public.schools(id) ON DELETE CASCADE,
  student_id UUID NOT NULL REFERENCES public.students(id) ON DELETE CASCADE,
  subject_id UUID NOT NULL REFERENCES public.subjects(id) ON DELETE CASCADE,
  term TEXT NOT NULL,
  competency_label TEXT NOT NULL,
  level TEXT NOT NULL CHECK (level IN ('not_acquired', 'in_progress', 'acquired', 'mastered')),
  assessed_by UUID REFERENCES public.profiles(id),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS public.discipline_events (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  school_id UUID NOT NULL REFERENCES public.schools(id) ON DELETE CASCADE,
  student_id UUID NOT NULL REFERENCES public.students(id) ON DELETE CASCADE,
  event_type TEXT NOT NULL CHECK (event_type IN ('incident', 'warning', 'sanction', 'reward')),
  severity TEXT NOT NULL DEFAULT 'low' CHECK (severity IN ('low', 'medium', 'high')),
  description TEXT NOT NULL,
  recorded_by UUID NOT NULL REFERENCES public.profiles(id),
  occurred_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 2. School Finance (STRICTLY ISOLATED from SaaS finance)
CREATE TABLE IF NOT EXISTS public.school_fee_schedules (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  school_id UUID NOT NULL REFERENCES public.schools(id) ON DELETE CASCADE,
  academic_year_id UUID NOT NULL REFERENCES public.academic_years(id) ON DELETE CASCADE,
  level_name TEXT NOT NULL,
  fee_type TEXT NOT NULL CHECK (fee_type IN ('registration', 'tuition', 'transport', 'canteen', 'activity', 'other')),
  label TEXT NOT NULL,
  amount_cents INTEGER NOT NULL CHECK (amount_cents >= 0),
  installments_count INTEGER NOT NULL DEFAULT 1 CHECK (installments_count > 0),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS public.school_scholarships (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  school_id UUID NOT NULL REFERENCES public.schools(id) ON DELETE CASCADE,
  student_id UUID NOT NULL REFERENCES public.students(id) ON DELETE CASCADE,
  academic_year_id UUID NOT NULL REFERENCES public.academic_years(id) ON DELETE CASCADE,
  label TEXT NOT NULL,
  discount_percent NUMERIC(5,2) CHECK (discount_percent >= 0 AND discount_percent <= 100),
  discount_cents INTEGER CHECK (discount_cents >= 0),
  approved_by UUID REFERENCES public.profiles(id),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS public.school_invoices (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  school_id UUID NOT NULL REFERENCES public.schools(id) ON DELETE CASCADE,
  academic_year_id UUID NOT NULL REFERENCES public.academic_years(id) ON DELETE RESTRICT,
  student_id UUID NOT NULL REFERENCES public.students(id) ON DELETE RESTRICT,
  invoice_number TEXT NOT NULL,
  due_date DATE NOT NULL,
  total_cents INTEGER NOT NULL CHECK (total_cents >= 0),
  paid_cents INTEGER NOT NULL DEFAULT 0 CHECK (paid_cents >= 0),
  status public.invoice_status NOT NULL DEFAULT 'issued',
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  UNIQUE (school_id, invoice_number),
  CHECK (paid_cents <= total_cents OR status = 'cancelled')
);

CREATE TABLE IF NOT EXISTS public.school_payments (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  school_id UUID NOT NULL REFERENCES public.schools(id) ON DELETE CASCADE,
  invoice_id UUID NOT NULL REFERENCES public.school_invoices(id) ON DELETE RESTRICT,
  amount_cents INTEGER NOT NULL CHECK (amount_cents > 0),
  idempotency_key TEXT NOT NULL,
  method public.payment_method NOT NULL DEFAULT 'cash',
  reference TEXT,
  status public.payment_status NOT NULL DEFAULT 'recorded',
  recorded_by UUID NOT NULL REFERENCES public.profiles(id),
  paid_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  UNIQUE (school_id, idempotency_key)
);

CREATE TABLE IF NOT EXISTS public.school_cash_registers (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  school_id UUID NOT NULL REFERENCES public.schools(id) ON DELETE CASCADE,
  opened_by UUID NOT NULL REFERENCES public.profiles(id),
  closed_by UUID REFERENCES public.profiles(id),
  opening_balance_cents INTEGER NOT NULL DEFAULT 0,
  closing_balance_cents INTEGER,
  status TEXT NOT NULL DEFAULT 'open' CHECK (status IN ('open', 'closed')),
  opened_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  closed_at TIMESTAMPTZ
);

CREATE TABLE IF NOT EXISTS public.school_expenses (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  school_id UUID NOT NULL REFERENCES public.schools(id) ON DELETE CASCADE,
  category TEXT NOT NULL,
  label TEXT NOT NULL,
  amount_cents INTEGER NOT NULL CHECK (amount_cents > 0),
  status TEXT NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'approved', 'paid', 'rejected')),
  requested_by UUID NOT NULL REFERENCES public.profiles(id),
  approved_by UUID REFERENCES public.profiles(id),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 3. Logistics, HR, Communication, Tasks, Docs & Massar
CREATE TABLE IF NOT EXISTS public.transport_routes (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  school_id UUID NOT NULL REFERENCES public.schools(id) ON DELETE CASCADE,
  code TEXT NOT NULL,
  label TEXT NOT NULL,
  driver_name TEXT,
  vehicle_plate TEXT,
  capacity INTEGER NOT NULL DEFAULT 30,
  UNIQUE (school_id, code)
);

CREATE TABLE IF NOT EXISTS public.transport_enrollments (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  school_id UUID NOT NULL REFERENCES public.schools(id) ON DELETE CASCADE,
  route_id UUID NOT NULL REFERENCES public.transport_routes(id) ON DELETE CASCADE,
  student_id UUID NOT NULL REFERENCES public.students(id) ON DELETE CASCADE,
  stop_name TEXT NOT NULL,
  active BOOLEAN NOT NULL DEFAULT TRUE,
  UNIQUE (route_id, student_id)
);

CREATE TABLE IF NOT EXISTS public.canteen_menus (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  school_id UUID NOT NULL REFERENCES public.schools(id) ON DELETE CASCADE,
  menu_date DATE NOT NULL,
  title TEXT NOT NULL,
  items JSONB NOT NULL DEFAULT '[]'::jsonb,
  UNIQUE (school_id, menu_date)
);

CREATE TABLE IF NOT EXISTS public.canteen_reservations (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  school_id UUID NOT NULL REFERENCES public.schools(id) ON DELETE CASCADE,
  student_id UUID NOT NULL REFERENCES public.students(id) ON DELETE CASCADE,
  service_date DATE NOT NULL,
  status TEXT NOT NULL DEFAULT 'reserved' CHECK (status IN ('reserved', 'consumed', 'cancelled')),
  UNIQUE (student_id, service_date)
);

CREATE TABLE IF NOT EXISTS public.library_books (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  school_id UUID NOT NULL REFERENCES public.schools(id) ON DELETE CASCADE,
  isbn TEXT,
  title TEXT NOT NULL,
  author TEXT NOT NULL,
  copies_total INTEGER NOT NULL DEFAULT 1,
  copies_available INTEGER NOT NULL DEFAULT 1
);

CREATE TABLE IF NOT EXISTS public.library_loans (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  school_id UUID NOT NULL REFERENCES public.schools(id) ON DELETE CASCADE,
  book_id UUID NOT NULL REFERENCES public.library_books(id) ON DELETE CASCADE,
  borrower_profile_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  due_date DATE NOT NULL,
  returned_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS public.hr_employees (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  school_id UUID NOT NULL REFERENCES public.schools(id) ON DELETE CASCADE,
  user_id UUID REFERENCES public.profiles(id) ON DELETE SET NULL,
  employee_code TEXT NOT NULL,
  full_name TEXT NOT NULL,
  job_title TEXT NOT NULL,
  contract_type TEXT NOT NULL DEFAULT 'CDI',
  hired_on DATE NOT NULL DEFAULT CURRENT_DATE,
  UNIQUE (school_id, employee_code)
);

CREATE TABLE IF NOT EXISTS public.hr_leaves (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  school_id UUID NOT NULL REFERENCES public.schools(id) ON DELETE CASCADE,
  employee_id UUID NOT NULL REFERENCES public.hr_employees(id) ON DELETE CASCADE,
  starts_on DATE NOT NULL,
  ends_on DATE NOT NULL,
  reason TEXT NOT NULL,
  status TEXT NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'approved', 'rejected')),
  approved_by UUID REFERENCES public.profiles(id),
  CHECK (ends_on >= starts_on)
);

CREATE TABLE IF NOT EXISTS public.messages (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  school_id UUID NOT NULL REFERENCES public.schools(id) ON DELETE CASCADE,
  sender_user_id UUID NOT NULL REFERENCES public.profiles(id),
  recipient_user_id UUID REFERENCES public.profiles(id),
  subject TEXT NOT NULL,
  body TEXT NOT NULL,
  is_announcement BOOLEAN NOT NULL DEFAULT FALSE,
  read_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS public.school_tasks (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  school_id UUID NOT NULL REFERENCES public.schools(id) ON DELETE CASCADE,
  title TEXT NOT NULL,
  assigned_to UUID REFERENCES public.profiles(id),
  due_date DATE,
  status TEXT NOT NULL DEFAULT 'todo' CHECK (status IN ('todo', 'in_progress', 'done')),
  created_by UUID NOT NULL REFERENCES public.profiles(id),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS public.school_documents (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  school_id UUID NOT NULL REFERENCES public.schools(id) ON DELETE CASCADE,
  owner_entity_type TEXT NOT NULL,
  owner_entity_id UUID,
  storage_bucket TEXT NOT NULL DEFAULT 'school-documents',
  storage_path TEXT NOT NULL,
  file_name TEXT NOT NULL,
  mime_type TEXT NOT NULL,
  size_bytes BIGINT NOT NULL CHECK (size_bytes >= 0),
  uploaded_by UUID NOT NULL REFERENCES public.profiles(id),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS public.massar_import_batches (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  school_id UUID NOT NULL REFERENCES public.schools(id) ON DELETE CASCADE,
  academic_year_id UUID NOT NULL REFERENCES public.academic_years(id) ON DELETE CASCADE,
  import_mode TEXT NOT NULL CHECK (import_mode IN ('strict', 'partial')),
  status TEXT NOT NULL DEFAULT 'previewed' CHECK (status IN ('previewed', 'committed', 'failed')),
  total_rows INTEGER NOT NULL DEFAULT 0,
  valid_rows INTEGER NOT NULL DEFAULT 0,
  rejected_rows INTEGER NOT NULL DEFAULT 0,
  errors_summary JSONB NOT NULL DEFAULT '[]'::jsonb,
  created_by UUID NOT NULL REFERENCES public.profiles(id),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Class open year trigger (compatible with draft/preparation/active)
CREATE OR REPLACE FUNCTION public.v2_class_open_year()
RETURNS trigger
LANGUAGE plpgsql
SET search_path = public
AS $$
BEGIN
  IF NEW.academic_year_id IS NOT NULL THEN
    IF NOT EXISTS (
      SELECT 1 FROM public.academic_years
      WHERE id = NEW.academic_year_id
        AND school_id = NEW.school_id
        AND status IN ('draft', 'preparation', 'active')
    ) THEN
      RAISE EXCEPTION 'Invalid or closed academic year';
    END IF;
  END IF;
  RETURN NEW;
END;
$$;

DO $$ BEGIN
  IF NOT EXISTS (SELECT 1 FROM pg_trigger WHERE tgname = 'v2_class_open_year') THEN
    CREATE TRIGGER v2_class_open_year
      BEFORE INSERT OR UPDATE ON public.classes
      FOR EACH ROW EXECUTE FUNCTION public.v2_class_open_year();
  END IF;
END $$;


-- ---------------- MIGRATION 40 / 47: 20261129171204_v3_04_security_rls_and_functions.sql ----------------
-- Remote migration 20261129171204 (v3_04_security_rls_and_functions)
-- Source: supabase_migrations.schema_migrations, project zgdjnaycsydohikejskk
-- Extracted verbatim for versioning (V4). Do not edit: already applied remotely.

-- ==============================================================================
-- v3_04_security_rls_and_functions.sql
-- 1. Lock search_path on all 9 legacy functions flagged by Security Advisor
-- 2. Create V3 SECURITY DEFINER RLS helper functions (search_path = public)
-- 3. Add granular RLS policies on the 6 existing tables with 0 policies
-- 4. Tighten legacy attendance writes via RESTRICTIVE role guard
-- 5. Enable RLS & create granular role-scoped policies on all V2/V3 tables
-- ==============================================================================

-- 1. Fix mutable search_path on existing functions
ALTER FUNCTION public.mark_overdue_invoices() SET search_path = public;
ALTER FUNCTION public.update_invoice_status() SET search_path = public;
ALTER FUNCTION public.update_invoice_status_on_invoice() SET search_path = public;
ALTER FUNCTION public.invoice_status(numeric, numeric, date) SET search_path = public;
ALTER FUNCTION public.search_articles(vector, double precision, integer) SET search_path = public;
ALTER FUNCTION public.sync_student_active_status() SET search_path = public;
ALTER FUNCTION public.is_school_admin(uuid) SET search_path = public;
ALTER FUNCTION public.is_school_member(uuid) SET search_path = public;
ALTER FUNCTION public.is_staff_member() SET search_path = public;

-- 2. V3 RLS Helper Functions
CREATE OR REPLACE FUNCTION public.is_platform_admin()
RETURNS BOOLEAN
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT EXISTS (
    SELECT 1 FROM public.platform_admins
    WHERE user_id = auth.uid() AND is_active = TRUE
  ) OR public.is_super_admin();
$$;

CREATE OR REPLACE FUNCTION public.is_aal2_verified()
RETURNS BOOLEAN
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT COALESCE((auth.jwt() ->> 'aal') = 'aal2', FALSE);
$$;

CREATE OR REPLACE FUNCTION public.has_school_membership(p_school_id UUID)
RETURNS BOOLEAN
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT EXISTS (
    SELECT 1 FROM public.memberships
    WHERE school_id = p_school_id AND user_id = auth.uid() AND status = 'active'
  ) OR EXISTS (
    SELECT 1 FROM public.school_memberships
    WHERE school_id = p_school_id
      AND user_id = auth.uid()
      AND status = 'active'
      AND effective_from <= NOW()
      AND (effective_to IS NULL OR effective_to > NOW())
  );
$$;

CREATE OR REPLACE FUNCTION public.is_school_owner(p_school_id UUID)
RETURNS BOOLEAN
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT EXISTS (
    SELECT 1 FROM public.schools
    WHERE id = p_school_id AND owner_user_id = auth.uid()
  ) OR EXISTS (
    SELECT 1 FROM public.memberships m
    JOIN public.school_roles sr ON sr.id = m.role_id
    WHERE m.school_id = p_school_id
      AND m.user_id = auth.uid()
      AND m.status = 'active'
      AND sr.code IN ('owner', 'director', 'school_admin')
  ) OR EXISTS (
    SELECT 1 FROM public.school_memberships sm
    WHERE sm.school_id = p_school_id
      AND sm.user_id = auth.uid()
      AND sm.status = 'active'
      AND sm.role IN ('owner', 'director', 'school_admin')
      AND sm.effective_from <= NOW()
      AND (sm.effective_to IS NULL OR sm.effective_to > NOW())
  );
$$;

CREATE OR REPLACE FUNCTION public.has_school_role(p_school_id UUID, p_roles TEXT[])
RETURNS BOOLEAN
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT EXISTS (
    SELECT 1 FROM public.memberships m
    JOIN public.school_roles sr ON sr.id = m.role_id
    WHERE m.school_id = p_school_id
      AND m.user_id = auth.uid()
      AND m.status = 'active'
      AND sr.code = ANY(p_roles)
  ) OR EXISTS (
    SELECT 1 FROM public.school_memberships sm
    WHERE sm.school_id = p_school_id
      AND sm.user_id = auth.uid()
      AND sm.status = 'active'
      AND sm.role = ANY(p_roles)
      AND sm.effective_from <= NOW()
      AND (sm.effective_to IS NULL OR sm.effective_to > NOW())
  );
$$;

CREATE OR REPLACE FUNCTION public.is_parent_of_student(p_student_id UUID)
RETURNS BOOLEAN
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT EXISTS (
    SELECT 1 FROM public.student_guardians sg
    JOIN public.guardians g ON g.id = sg.guardian_id
    WHERE sg.student_id = p_student_id AND g.user_id = auth.uid()
  ) OR EXISTS (
    SELECT 1 FROM public.guardian_relationships gr
    WHERE gr.student_id = p_student_id AND gr.guardian_user_id = auth.uid() AND gr.is_active = TRUE
  ) OR EXISTS (
    SELECT 1 FROM public.students s
    WHERE s.id = p_student_id AND s.parent_user_id = auth.uid()
  );
$$;

CREATE OR REPLACE FUNCTION public.is_student_self(p_student_id UUID)
RETURNS BOOLEAN
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT EXISTS (
    SELECT 1 FROM public.students s
    WHERE s.id = p_student_id AND s.user_id = auth.uid()
  );
$$;

-- 3. Enable RLS on all new V2/V3 tables
DO $$
DECLARE t TEXT;
BEGIN
  FOREACH t IN ARRAY ARRAY[
    'platform_admins', 'school_groups',
    'saas_prospects', 'saas_plans', 'saas_subscriptions', 'saas_invoices', 'saas_payments', 'saas_support_tickets',
    'school_roles', 'role_permissions', 'memberships', 'delegations', 'approval_requests', 'audit_logs',
    'class_subject_coefficients', 'guardians', 'student_guardians', 'enrollments', 'admissions',
    'grade_entries', 'report_card_snapshots',
    'attendance_records', 'attendance_justifications', 'homework_assignments', 'homework_submissions',
    'competency_assessments', 'discipline_events',
    'school_fee_schedules', 'school_scholarships', 'school_invoices', 'school_payments', 'school_cash_registers', 'school_expenses',
    'transport_routes', 'transport_enrollments', 'canteen_menus', 'canteen_reservations',
    'library_books', 'library_loans', 'hr_employees', 'hr_leaves',
    'messages', 'school_tasks', 'school_documents', 'massar_import_batches'
  ] LOOP
    EXECUTE format('ALTER TABLE public.%I ENABLE ROW LEVEL SECURITY', t);
  END LOOP;
END $$;

-- 4. Policies for the 6 existing tables that had 0 policies
DO $$ BEGIN
  IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE schemaname='public' AND tablename='legal_articles' AND policyname='v3_legal_articles_auth_read') THEN
    CREATE POLICY v3_legal_articles_auth_read ON public.legal_articles FOR SELECT TO authenticated USING (TRUE);
  END IF;
  IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE schemaname='public' AND tablename='platform_billing_documents' AND policyname='v3_platform_billing_docs_admin') THEN
    CREATE POLICY v3_platform_billing_docs_admin ON public.platform_billing_documents FOR ALL TO authenticated USING (public.is_platform_admin() OR public.is_school_owner(school_id)) WITH CHECK (public.is_platform_admin());
  END IF;
  IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE schemaname='public' AND tablename='school_branding' AND policyname='v3_school_branding_read') THEN
    CREATE POLICY v3_school_branding_read ON public.school_branding FOR SELECT TO authenticated USING (public.is_platform_admin() OR public.has_school_membership(school_id));
  END IF;
  IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE schemaname='public' AND tablename='school_branding' AND policyname='v3_school_branding_manage') THEN
    CREATE POLICY v3_school_branding_manage ON public.school_branding FOR ALL TO authenticated USING (public.is_platform_admin() OR public.v3_branding_can_manage(school_id)) WITH CHECK (public.is_platform_admin() OR public.v3_branding_can_manage(school_id));
  END IF;
  IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE schemaname='public' AND tablename='school_membership_audit' AND policyname='v3_membership_audit_read') THEN
    CREATE POLICY v3_membership_audit_read ON public.school_membership_audit FOR SELECT TO authenticated USING (public.is_platform_admin() OR public.is_school_owner(school_id));
  END IF;
  IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE schemaname='public' AND tablename='v1_platform_school_audit' AND policyname='v3_platform_school_audit_read') THEN
    CREATE POLICY v3_platform_school_audit_read ON public.v1_platform_school_audit FOR SELECT TO authenticated USING (public.is_platform_admin());
  END IF;
  IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE schemaname='public' AND tablename='v2_platform_audit' AND policyname='v3_platform_audit_read') THEN
    CREATE POLICY v3_platform_audit_read ON public.v2_platform_audit FOR SELECT TO authenticated USING (public.is_platform_admin());
  END IF;
END $$;

-- 5. Tighten legacy attendance table writes (RESTRICTIVE role guard)
DO $$ BEGIN
  IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE schemaname='public' AND tablename='attendance' AND policyname='v3_attendance_staff_insert_guard') THEN
    CREATE POLICY v3_attendance_staff_insert_guard ON public.attendance AS RESTRICTIVE FOR INSERT TO authenticated
      WITH CHECK (public.is_platform_admin() OR public.is_school_owner(school_id) OR public.has_school_role(school_id, ARRAY['owner','director','pedagogic_director','school_admin','teacher','staff']));
  END IF;
  IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE schemaname='public' AND tablename='attendance' AND policyname='v3_attendance_staff_update_guard') THEN
    CREATE POLICY v3_attendance_staff_update_guard ON public.attendance AS RESTRICTIVE FOR UPDATE TO authenticated
      USING (public.is_platform_admin() OR public.is_school_owner(school_id) OR public.has_school_role(school_id, ARRAY['owner','director','pedagogic_director','school_admin','teacher','staff']))
      WITH CHECK (public.is_platform_admin() OR public.is_school_owner(school_id) OR public.has_school_role(school_id, ARRAY['owner','director','pedagogic_director','school_admin','teacher','staff']));
  END IF;
  IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE schemaname='public' AND tablename='attendance' AND policyname='v3_attendance_staff_delete_guard') THEN
    CREATE POLICY v3_attendance_staff_delete_guard ON public.attendance AS RESTRICTIVE FOR DELETE TO authenticated
      USING (public.is_platform_admin() OR public.is_school_owner(school_id));
  END IF;
END $$;

-- 6. Platform & SaaS Policies (STRICTLY ISOLATED from school finance)
DO $$ BEGIN
  IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE schemaname='public' AND tablename='platform_admins' AND policyname='v3_platform_admins_access') THEN
    CREATE POLICY v3_platform_admins_access ON public.platform_admins FOR ALL TO authenticated
      USING (user_id = auth.uid() OR public.is_platform_admin())
      WITH CHECK (public.is_platform_admin());
  END IF;
  IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE schemaname='public' AND tablename='school_groups' AND policyname='v3_school_groups_access') THEN
    CREATE POLICY v3_school_groups_access ON public.school_groups FOR ALL TO authenticated
      USING (owner_user_id = auth.uid() OR public.is_platform_admin())
      WITH CHECK (owner_user_id = auth.uid() OR public.is_platform_admin());
  END IF;
  IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE schemaname='public' AND tablename='saas_prospects' AND policyname='v3_saas_prospects_admin') THEN
    CREATE POLICY v3_saas_prospects_admin ON public.saas_prospects FOR ALL TO authenticated
      USING (public.is_platform_admin()) WITH CHECK (public.is_platform_admin());
  END IF;
  IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE schemaname='public' AND tablename='saas_plans' AND policyname='v3_saas_plans_read') THEN
    CREATE POLICY v3_saas_plans_read ON public.saas_plans FOR SELECT TO authenticated USING (is_active = TRUE OR public.is_platform_admin());
  END IF;
  IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE schemaname='public' AND tablename='saas_plans' AND policyname='v3_saas_plans_write') THEN
    CREATE POLICY v3_saas_plans_write ON public.saas_plans FOR ALL TO authenticated USING (public.is_platform_admin()) WITH CHECK (public.is_platform_admin());
  END IF;
  IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE schemaname='public' AND tablename='saas_subscriptions' AND policyname='v3_saas_subscriptions_access') THEN
    CREATE POLICY v3_saas_subscriptions_access ON public.saas_subscriptions FOR ALL TO authenticated
      USING (public.is_platform_admin() OR public.is_school_owner(school_id))
      WITH CHECK (public.is_platform_admin());
  END IF;
  IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE schemaname='public' AND tablename='saas_invoices' AND policyname='v3_saas_invoices_access') THEN
    CREATE POLICY v3_saas_invoices_access ON public.saas_invoices FOR ALL TO authenticated
      USING (public.is_platform_admin() OR public.is_school_owner(school_id))
      WITH CHECK (public.is_platform_admin());
  END IF;
  IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE schemaname='public' AND tablename='saas_payments' AND policyname='v3_saas_payments_admin') THEN
    CREATE POLICY v3_saas_payments_admin ON public.saas_payments FOR ALL TO authenticated
      USING (public.is_platform_admin()) WITH CHECK (public.is_platform_admin());
  END IF;
  IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE schemaname='public' AND tablename='saas_support_tickets' AND policyname='v3_saas_tickets_access') THEN
    CREATE POLICY v3_saas_tickets_access ON public.saas_support_tickets FOR ALL TO authenticated
      USING (public.is_platform_admin() OR created_by = auth.uid() OR (school_id IS NOT NULL AND public.is_school_owner(school_id)))
      WITH CHECK (public.is_platform_admin() OR created_by = auth.uid() OR (school_id IS NOT NULL AND public.is_school_owner(school_id)));
  END IF;
END $$;

-- 7. Governance & RBAC Policies
DO $$ BEGIN
  IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE schemaname='public' AND tablename='school_roles' AND policyname='v3_school_roles_read') THEN
    CREATE POLICY v3_school_roles_read ON public.school_roles FOR SELECT TO authenticated
      USING (public.is_platform_admin() OR public.has_school_membership(school_id) OR public.is_school_owner(school_id));
  END IF;
  IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE schemaname='public' AND tablename='school_roles' AND policyname='v3_school_roles_write') THEN
    CREATE POLICY v3_school_roles_write ON public.school_roles FOR ALL TO authenticated
      USING (public.is_platform_admin() OR public.is_school_owner(school_id))
      WITH CHECK (public.is_platform_admin() OR public.is_school_owner(school_id));
  END IF;
  IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE schemaname='public' AND tablename='role_permissions' AND policyname='v3_role_permissions_access') THEN
    CREATE POLICY v3_role_permissions_access ON public.role_permissions FOR ALL TO authenticated
      USING (EXISTS (SELECT 1 FROM public.school_roles sr WHERE sr.id = role_permissions.role_id AND (public.is_platform_admin() OR public.has_school_membership(sr.school_id) OR public.is_school_owner(sr.school_id))))
      WITH CHECK (EXISTS (SELECT 1 FROM public.school_roles sr WHERE sr.id = role_permissions.role_id AND (public.is_platform_admin() OR public.is_school_owner(sr.school_id))));
  END IF;
  IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE schemaname='public' AND tablename='memberships' AND policyname='v3_memberships_read') THEN
    CREATE POLICY v3_memberships_read ON public.memberships FOR SELECT TO authenticated
      USING (user_id = auth.uid() OR public.is_platform_admin() OR public.is_school_owner(school_id) OR public.has_school_membership(school_id));
  END IF;
  IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE schemaname='public' AND tablename='memberships' AND policyname='v3_memberships_write') THEN
    CREATE POLICY v3_memberships_write ON public.memberships FOR ALL TO authenticated
      USING (public.is_platform_admin() OR public.is_school_owner(school_id))
      WITH CHECK (public.is_platform_admin() OR public.is_school_owner(school_id));
  END IF;
  IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE schemaname='public' AND tablename='delegations' AND policyname='v3_delegations_access') THEN
    CREATE POLICY v3_delegations_access ON public.delegations FOR ALL TO authenticated
      USING (public.is_platform_admin() OR public.is_school_owner(school_id) OR delegator_user_id = auth.uid() OR delegate_user_id = auth.uid())
      WITH CHECK (public.is_platform_admin() OR public.is_school_owner(school_id) OR delegator_user_id = auth.uid());
  END IF;
  IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE schemaname='public' AND tablename='approval_requests' AND policyname='v3_approval_requests_access') THEN
    CREATE POLICY v3_approval_requests_access ON public.approval_requests FOR ALL TO authenticated
      USING ((domain = 'saas' AND public.is_platform_admin()) OR (domain = 'school' AND (public.is_platform_admin() OR public.is_school_owner(school_id) OR public.has_school_membership(school_id))))
      WITH CHECK ((domain = 'saas' AND public.is_platform_admin()) OR (domain = 'school' AND (public.is_platform_admin() OR public.is_school_owner(school_id) OR public.has_school_membership(school_id))));
  END IF;
  IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE schemaname='public' AND tablename='audit_logs' AND policyname='v3_audit_logs_read') THEN
    CREATE POLICY v3_audit_logs_read ON public.audit_logs FOR SELECT TO authenticated
      USING ((domain = 'saas' AND public.is_platform_admin()) OR (domain = 'school' AND school_id IS NOT NULL AND (public.is_platform_admin() OR public.is_school_owner(school_id))));
  END IF;
  IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE schemaname='public' AND tablename='audit_logs' AND policyname='v3_audit_logs_insert') THEN
    CREATE POLICY v3_audit_logs_insert ON public.audit_logs FOR INSERT TO authenticated
      WITH CHECK (actor_user_id = auth.uid() AND (public.is_platform_admin() OR (school_id IS NOT NULL AND public.has_school_membership(school_id))));
  END IF;
END $$;

-- 8. Student, Guardian, Grades, Attendance, Homework & Portal Isolation
DO $$ BEGIN
  -- class_subject_coefficients
  IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE schemaname='public' AND tablename='class_subject_coefficients' AND policyname='v3_csc_tenant') THEN
    CREATE POLICY v3_csc_tenant ON public.class_subject_coefficients FOR ALL TO authenticated
      USING (public.is_platform_admin() OR public.has_school_membership(school_id))
      WITH CHECK (public.is_platform_admin() OR public.is_school_owner(school_id) OR public.has_school_role(school_id, ARRAY['owner','director','pedagogic_director','school_admin']));
  END IF;
  -- guardians
  IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE schemaname='public' AND tablename='guardians' AND policyname='v3_guardians_access') THEN
    CREATE POLICY v3_guardians_access ON public.guardians FOR ALL TO authenticated
      USING (user_id = auth.uid() OR public.is_platform_admin() OR public.has_school_role(school_id, ARRAY['owner','director','pedagogic_director','school_admin','finance','staff']))
      WITH CHECK (public.is_platform_admin() OR public.has_school_role(school_id, ARRAY['owner','director','pedagogic_director','school_admin','staff']));
  END IF;
  -- student_guardians
  IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE schemaname='public' AND tablename='student_guardians' AND policyname='v3_student_guardians_access') THEN
    CREATE POLICY v3_student_guardians_access ON public.student_guardians FOR ALL TO authenticated
      USING (public.is_platform_admin() OR public.is_parent_of_student(student_id) OR public.has_school_role(school_id, ARRAY['owner','director','pedagogic_director','school_admin','teacher','staff']))
      WITH CHECK (public.is_platform_admin() OR public.has_school_role(school_id, ARRAY['owner','director','pedagogic_director','school_admin','staff']));
  END IF;
  -- enrollments
  IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE schemaname='public' AND tablename='enrollments' AND policyname='v3_enrollments_access') THEN
    CREATE POLICY v3_enrollments_access ON public.enrollments FOR ALL TO authenticated
      USING (public.is_platform_admin() OR public.is_parent_of_student(student_id) OR public.is_student_self(student_id) OR public.has_school_role(school_id, ARRAY['owner','director','pedagogic_director','school_admin','teacher','finance','staff']))
      WITH CHECK (public.is_platform_admin() OR public.has_school_role(school_id, ARRAY['owner','director','pedagogic_director','school_admin','staff']));
  END IF;
  -- admissions
  IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE schemaname='public' AND tablename='admissions' AND policyname='v3_admissions_access') THEN
    CREATE POLICY v3_admissions_access ON public.admissions FOR ALL TO authenticated
      USING (public.is_platform_admin() OR public.has_school_role(school_id, ARRAY['owner','director','pedagogic_director','school_admin','staff']))
      WITH CHECK (public.is_platform_admin() OR public.has_school_role(school_id, ARRAY['owner','director','pedagogic_director','school_admin','staff']));
  END IF;
  -- grade_entries
  IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE schemaname='public' AND tablename='grade_entries' AND policyname='v3_grade_entries_read') THEN
    CREATE POLICY v3_grade_entries_read ON public.grade_entries FOR SELECT TO authenticated
      USING (public.is_platform_admin() OR public.is_parent_of_student(student_id) OR public.is_student_self(student_id) OR public.has_school_role(school_id, ARRAY['owner','director','pedagogic_director','school_admin','teacher','staff']));
  END IF;
  IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE schemaname='public' AND tablename='grade_entries' AND policyname='v3_grade_entries_write') THEN
    CREATE POLICY v3_grade_entries_write ON public.grade_entries FOR ALL TO authenticated
      USING (public.is_platform_admin() OR public.has_school_role(school_id, ARRAY['owner','director','pedagogic_director','school_admin','teacher']))
      WITH CHECK (public.is_platform_admin() OR public.has_school_role(school_id, ARRAY['owner','director','pedagogic_director','school_admin','teacher']));
  END IF;
  -- report_card_snapshots
  IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE schemaname='public' AND tablename='report_card_snapshots' AND policyname='v3_report_cards_read') THEN
    CREATE POLICY v3_report_cards_read ON public.report_card_snapshots FOR SELECT TO authenticated
      USING (public.is_platform_admin() OR public.has_school_role(school_id, ARRAY['owner','director','pedagogic_director','school_admin','teacher','staff']) OR (is_published_to_family = TRUE AND (public.is_parent_of_student(student_id) OR public.is_student_self(student_id))));
  END IF;
  IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE schemaname='public' AND tablename='report_card_snapshots' AND policyname='v3_report_cards_write') THEN
    CREATE POLICY v3_report_cards_write ON public.report_card_snapshots FOR ALL TO authenticated
      USING (public.is_platform_admin() OR public.has_school_role(school_id, ARRAY['owner','director','pedagogic_director','school_admin']))
      WITH CHECK (public.is_platform_admin() OR public.has_school_role(school_id, ARRAY['owner','director','pedagogic_director','school_admin']));
  END IF;
  -- attendance_records
  IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE schemaname='public' AND tablename='attendance_records' AND policyname='v3_attendance_records_read') THEN
    CREATE POLICY v3_attendance_records_read ON public.attendance_records FOR SELECT TO authenticated
      USING (public.is_platform_admin() OR public.is_parent_of_student(student_id) OR public.is_student_self(student_id) OR public.has_school_role(school_id, ARRAY['owner','director','pedagogic_director','school_admin','teacher','staff']));
  END IF;
  IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE schemaname='public' AND tablename='attendance_records' AND policyname='v3_attendance_records_write') THEN
    CREATE POLICY v3_attendance_records_write ON public.attendance_records FOR ALL TO authenticated
      USING (public.is_platform_admin() OR public.has_school_role(school_id, ARRAY['owner','director','pedagogic_director','school_admin','teacher','staff']))
      WITH CHECK (public.is_platform_admin() OR public.has_school_role(school_id, ARRAY['owner','director','pedagogic_director','school_admin','teacher','staff']));
  END IF;
  -- attendance_justifications (parents can submit & read for their children; staff can review)
  IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE schemaname='public' AND tablename='attendance_justifications' AND policyname='v3_attendance_justifications_access') THEN
    CREATE POLICY v3_attendance_justifications_access ON public.attendance_justifications FOR ALL TO authenticated
      USING (public.is_platform_admin() OR submitted_by = auth.uid() OR public.has_school_role(school_id, ARRAY['owner','director','pedagogic_director','school_admin','teacher','staff']))
      WITH CHECK (public.is_platform_admin() OR submitted_by = auth.uid() OR public.has_school_role(school_id, ARRAY['owner','director','pedagogic_director','school_admin','teacher','staff']));
  END IF;
  -- homework_assignments & submissions
  IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE schemaname='public' AND tablename='homework_assignments' AND policyname='v3_homework_assignments_access') THEN
    CREATE POLICY v3_homework_assignments_access ON public.homework_assignments FOR ALL TO authenticated
      USING (public.is_platform_admin() OR public.has_school_membership(school_id))
      WITH CHECK (public.is_platform_admin() OR public.has_school_role(school_id, ARRAY['owner','director','pedagogic_director','school_admin','teacher']));
  END IF;
  IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE schemaname='public' AND tablename='homework_submissions' AND policyname='v3_homework_submissions_access') THEN
    CREATE POLICY v3_homework_submissions_access ON public.homework_submissions FOR ALL TO authenticated
      USING (public.is_platform_admin() OR public.is_student_self(student_id) OR public.is_parent_of_student(student_id) OR public.has_school_role(school_id, ARRAY['owner','director','pedagogic_director','school_admin','teacher']))
      WITH CHECK (public.is_platform_admin() OR public.is_student_self(student_id) OR public.has_school_role(school_id, ARRAY['owner','director','pedagogic_director','school_admin','teacher']));
  END IF;
  -- competency_assessments & discipline_events
  IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE schemaname='public' AND tablename='competency_assessments' AND policyname='v3_competency_access') THEN
    CREATE POLICY v3_competency_access ON public.competency_assessments FOR ALL TO authenticated
      USING (public.is_platform_admin() OR public.is_student_self(student_id) OR public.is_parent_of_student(student_id) OR public.has_school_role(school_id, ARRAY['owner','director','pedagogic_director','school_admin','teacher']))
      WITH CHECK (public.is_platform_admin() OR public.has_school_role(school_id, ARRAY['owner','director','pedagogic_director','school_admin','teacher']));
  END IF;
  IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE schemaname='public' AND tablename='discipline_events' AND policyname='v3_discipline_access') THEN
    CREATE POLICY v3_discipline_access ON public.discipline_events FOR ALL TO authenticated
      USING (public.is_platform_admin() OR public.is_student_self(student_id) OR public.is_parent_of_student(student_id) OR public.has_school_role(school_id, ARRAY['owner','director','pedagogic_director','school_admin','teacher','staff']))
      WITH CHECK (public.is_platform_admin() OR public.has_school_role(school_id, ARRAY['owner','director','pedagogic_director','school_admin','teacher','staff']));
  END IF;
END $$;

-- 9. School Finance Policies (strictly role-scoped to finance/owner/director + parents read own invoices)
DO $$ BEGIN
  IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE schemaname='public' AND tablename='school_fee_schedules' AND policyname='v3_fee_schedules_access') THEN
    CREATE POLICY v3_fee_schedules_access ON public.school_fee_schedules FOR ALL TO authenticated
      USING (public.is_platform_admin() OR public.has_school_membership(school_id))
      WITH CHECK (public.is_platform_admin() OR public.has_school_role(school_id, ARRAY['owner','director','finance','school_admin']));
  END IF;
  IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE schemaname='public' AND tablename='school_scholarships' AND policyname='v3_scholarships_access') THEN
    CREATE POLICY v3_scholarships_access ON public.school_scholarships FOR ALL TO authenticated
      USING (public.is_platform_admin() OR public.is_parent_of_student(student_id) OR public.has_school_role(school_id, ARRAY['owner','director','finance','school_admin']))
      WITH CHECK (public.is_platform_admin() OR public.has_school_role(school_id, ARRAY['owner','director','finance']));
  END IF;
  IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE schemaname='public' AND tablename='school_invoices' AND policyname='v3_school_invoices_access') THEN
    CREATE POLICY v3_school_invoices_access ON public.school_invoices FOR ALL TO authenticated
      USING (public.is_platform_admin() OR public.is_parent_of_student(student_id) OR public.has_school_role(school_id, ARRAY['owner','director','finance','school_admin']))
      WITH CHECK (public.is_platform_admin() OR public.has_school_role(school_id, ARRAY['owner','director','finance','school_admin']));
  END IF;
  IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE schemaname='public' AND tablename='school_payments' AND policyname='v3_school_payments_access') THEN
    CREATE POLICY v3_school_payments_access ON public.school_payments FOR ALL TO authenticated
      USING (public.is_platform_admin() OR public.has_school_role(school_id, ARRAY['owner','director','finance','school_admin']) OR EXISTS (SELECT 1 FROM public.school_invoices si WHERE si.id = school_payments.invoice_id AND public.is_parent_of_student(si.student_id)))
      WITH CHECK (public.is_platform_admin() OR public.has_school_role(school_id, ARRAY['owner','director','finance','school_admin']));
  END IF;
  IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE schemaname='public' AND tablename='school_cash_registers' AND policyname='v3_cash_registers_access') THEN
    CREATE POLICY v3_cash_registers_access ON public.school_cash_registers FOR ALL TO authenticated
      USING (public.is_platform_admin() OR public.has_school_role(school_id, ARRAY['owner','director','finance']))
      WITH CHECK (public.is_platform_admin() OR public.has_school_role(school_id, ARRAY['owner','director','finance']));
  END IF;
  IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE schemaname='public' AND tablename='school_expenses' AND policyname='v3_school_expenses_access') THEN
    CREATE POLICY v3_school_expenses_access ON public.school_expenses FOR ALL TO authenticated
      USING (public.is_platform_admin() OR public.has_school_role(school_id, ARRAY['owner','director','finance','school_admin']))
      WITH CHECK (public.is_platform_admin() OR public.has_school_role(school_id, ARRAY['owner','director','finance','school_admin']));
  END IF;
END $$;

-- 10. Logistics, HR, Communication, Tasks, Docs, Massar Policies
DO $$
DECLARE t TEXT;
BEGIN
  FOREACH t IN ARRAY ARRAY[
    'transport_routes', 'transport_enrollments', 'canteen_menus', 'canteen_reservations',
    'library_books', 'library_loans', 'hr_employees', 'hr_leaves',
    'school_tasks', 'school_documents', 'massar_import_batches'
  ] LOOP
    IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE schemaname='public' AND tablename=t AND policyname='v3_tenant_staff_read') THEN
      EXECUTE format(
        'CREATE POLICY v3_tenant_staff_read ON public.%I FOR SELECT TO authenticated USING (public.is_platform_admin() OR public.has_school_membership(school_id))',
        t
      );
    END IF;
    IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE schemaname='public' AND tablename=t AND policyname='v3_tenant_manager_write') THEN
      EXECUTE format(
        'CREATE POLICY v3_tenant_manager_write ON public.%I FOR ALL TO authenticated USING (public.is_platform_admin() OR public.has_school_role(school_id, ARRAY[''owner'',''director'',''pedagogic_director'',''school_admin'',''staff''])) WITH CHECK (public.is_platform_admin() OR public.has_school_role(school_id, ARRAY[''owner'',''director'',''pedagogic_director'',''school_admin'',''staff'']))',
        t
      );
    END IF;
  END LOOP;

  IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE schemaname='public' AND tablename='messages' AND policyname='v3_messages_access') THEN
    CREATE POLICY v3_messages_access ON public.messages FOR ALL TO authenticated
      USING (public.is_platform_admin() OR (public.has_school_membership(school_id) AND (is_announcement = TRUE OR sender_user_id = auth.uid() OR recipient_user_id = auth.uid() OR public.is_school_owner(school_id))))
      WITH CHECK (public.is_platform_admin() OR (public.has_school_membership(school_id) AND sender_user_id = auth.uid()));
  END IF;
END $$;


-- ---------------- MIGRATION 41 / 47: 20261129171223_v3_05_storage_and_seed_plans.sql ----------------
-- Remote migration 20261129171223 (v3_05_storage_and_seed_plans)
-- Source: supabase_migrations.schema_migrations, project zgdjnaycsydohikejskk
-- Extracted verbatim for versioning (V4). Do not edit: already applied remotely.

-- ==============================================================================
-- v3_05_storage_and_seed_plans.sql
-- Private storage buckets (school-documents, massar-imports), folder-scoped
-- storage policies, shared-table V3 membership RLS bridge, and default SaaS plans.
-- ==============================================================================

INSERT INTO storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
VALUES
  ('school-documents', 'school-documents', FALSE, 20971520, ARRAY['application/pdf', 'image/png', 'image/jpeg', 'image/webp', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document']),
  ('massar-imports', 'massar-imports', FALSE, 10485760, ARRAY['text/csv', 'application/vnd.ms-excel', 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'])
ON CONFLICT (id) DO NOTHING;

DO $$ BEGIN
  IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE schemaname='storage' AND tablename='objects' AND policyname='v3_school_docs_read') THEN
    CREATE POLICY v3_school_docs_read ON storage.objects FOR SELECT TO authenticated
      USING (bucket_id = 'school-documents' AND (public.is_platform_admin() OR public.has_school_membership((storage.foldername(name))[1]::uuid)));
  END IF;
  IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE schemaname='storage' AND tablename='objects' AND policyname='v3_school_docs_write') THEN
    CREATE POLICY v3_school_docs_write ON storage.objects FOR INSERT TO authenticated
      WITH CHECK (bucket_id = 'school-documents' AND (public.is_platform_admin() OR public.has_school_role((storage.foldername(name))[1]::uuid, ARRAY['owner','director','pedagogic_director','school_admin','staff','teacher'])));
  END IF;
  IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE schemaname='storage' AND tablename='objects' AND policyname='v3_massar_imports_access') THEN
    CREATE POLICY v3_massar_imports_access ON storage.objects FOR ALL TO authenticated
      USING (bucket_id = 'massar-imports' AND (public.is_platform_admin() OR public.has_school_role((storage.foldername(name))[1]::uuid, ARRAY['owner','director','pedagogic_director','school_admin'])))
      WITH CHECK (bucket_id = 'massar-imports' AND (public.is_platform_admin() OR public.has_school_role((storage.foldername(name))[1]::uuid, ARRAY['owner','director','pedagogic_director','school_admin'])));
  END IF;
  -- Restrict legacy public buckets uploads/updates to the user's own school folder
  IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE schemaname='storage' AND tablename='objects' AND policyname='v3_legacy_assets_insert_guard') THEN
    CREATE POLICY v3_legacy_assets_insert_guard ON storage.objects AS RESTRICTIVE FOR INSERT TO authenticated
      WITH CHECK (bucket_id NOT IN ('school-assets', 'logos') OR public.is_platform_admin() OR public.is_school_owner((storage.foldername(name))[1]::uuid));
  END IF;
  IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE schemaname='storage' AND tablename='objects' AND policyname='v3_legacy_assets_update_guard') THEN
    CREATE POLICY v3_legacy_assets_update_guard ON storage.objects AS RESTRICTIVE FOR UPDATE TO authenticated
      USING (bucket_id NOT IN ('school-assets', 'logos') OR public.is_platform_admin() OR public.is_school_owner((storage.foldername(name))[1]::uuid))
      WITH CHECK (bucket_id NOT IN ('school-assets', 'logos') OR public.is_platform_admin() OR public.is_school_owner((storage.foldername(name))[1]::uuid));
  END IF;
END $$;

-- Bridge V3 memberships to shared legacy tables so V3 users & owners have clean access
DO $$ BEGIN
  IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE schemaname='public' AND tablename='schools' AND policyname='v3_schools_owner_or_member_select') THEN
    CREATE POLICY v3_schools_owner_or_member_select ON public.schools FOR SELECT TO authenticated
      USING (public.is_platform_admin() OR owner_user_id = auth.uid() OR public.has_school_membership(id));
  END IF;
  IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE schemaname='public' AND tablename='schools' AND policyname='v3_schools_owner_update') THEN
    CREATE POLICY v3_schools_owner_update ON public.schools FOR UPDATE TO authenticated
      USING (public.is_platform_admin() OR owner_user_id = auth.uid())
      WITH CHECK (public.is_platform_admin() OR owner_user_id = auth.uid());
  END IF;
  IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE schemaname='public' AND tablename='academic_years' AND policyname='v3_academic_years_manage') THEN
    CREATE POLICY v3_academic_years_manage ON public.academic_years FOR ALL TO authenticated
      USING (public.is_platform_admin() OR public.has_school_membership(school_id))
      WITH CHECK (public.is_platform_admin() OR public.is_school_owner(school_id) OR public.has_school_role(school_id, ARRAY['owner','director','pedagogic_director','school_admin']));
  END IF;
END $$;

-- Seed SaaS plans if not present
INSERT INTO public.saas_plans (code, name, price_cents, billing_cycle_months, included_modules, max_students, is_trial_plan, is_active)
VALUES
  ('STARTER', 'Starter Horizon', 150000, 12, ARRAY['M01','M02','M03','M04'], 250, TRUE, TRUE),
  ('PRO', 'Pro MadrassaOS', 350000, 12, ARRAY['M01','M02','M03','M04','M05','M06','M07','M08','M09','M10'], 1000, FALSE, TRUE),
  ('ENTERPRISE', 'Groupe Scolaire', 750000, 12, ARRAY['M01','M02','M03','M04','M05','M06','M07','M08','M09','M10','M11','M12','M13','M14'], 5000, FALSE, TRUE)
ON CONFLICT (code) DO NOTHING;


-- ---------------- MIGRATION 42 / 47: 20261129171244_v3_06_harden_anon_privileges.sql ----------------
-- Remote migration 20261129171244 (v3_06_harden_anon_privileges)
-- Source: supabase_migrations.schema_migrations, project zgdjnaycsydohikejskk
-- Extracted verbatim for versioning (V4). Do not edit: already applied remotely.

-- ==============================================================================
-- v3_06_harden_anon_privileges.sql
-- Revoke anon table SELECT and anon EXECUTE on internal RLS helper functions.
-- ==============================================================================

REVOKE ALL ON ALL TABLES IN SCHEMA public FROM anon;
GRANT SELECT ON public.saas_plans TO anon;

REVOKE EXECUTE ON FUNCTION public.is_platform_admin() FROM anon;
REVOKE EXECUTE ON FUNCTION public.is_aal2_verified() FROM anon;
REVOKE EXECUTE ON FUNCTION public.has_school_membership(uuid) FROM anon;
REVOKE EXECUTE ON FUNCTION public.is_school_owner(uuid) FROM anon;
REVOKE EXECUTE ON FUNCTION public.has_school_role(uuid, text[]) FROM anon;
REVOKE EXECUTE ON FUNCTION public.is_parent_of_student(uuid) FROM anon;
REVOKE EXECUTE ON FUNCTION public.is_student_self(uuid) FROM anon;


-- ---------------- MIGRATION 43 / 47: 20261129171601_v3_07_public_prospect_rpc.sql ----------------
-- Remote migration 20261129171601 (v3_07_public_prospect_rpc)
-- Source: supabase_migrations.schema_migrations, project zgdjnaycsydohikejskk
-- Extracted verbatim for versioning (V4). Do not edit: already applied remotely.

CREATE OR REPLACE FUNCTION public.v3_submit_saas_prospect(
  p_school_name TEXT,
  p_contact_name TEXT,
  p_contact_email TEXT,
  p_contact_phone TEXT DEFAULT NULL,
  p_city TEXT DEFAULT NULL,
  p_notes TEXT DEFAULT NULL
)
RETURNS UUID
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE v_id UUID;
BEGIN
  IF length(trim(coalesce(p_school_name, ''))) < 2 OR length(trim(coalesce(p_contact_email, ''))) < 5 THEN
    RAISE EXCEPTION 'Invalid prospect payload';
  END IF;
  INSERT INTO public.saas_prospects (school_name, contact_name, contact_email, contact_phone, city, notes, stage)
  VALUES (trim(p_school_name), trim(p_contact_name), trim(p_contact_email), nullif(trim(p_contact_phone), ''), nullif(trim(p_city), ''), nullif(trim(p_notes), ''), 'lead')
  RETURNING id INTO v_id;
  RETURN v_id;
END;
$$;

GRANT EXECUTE ON FUNCTION public.v3_submit_saas_prospect(text, text, text, text, text, text) TO anon, authenticated;


-- ---------------- MIGRATION 44 / 47: 20261129172506_v3_08_saas_plans_public_read.sql ----------------
-- Remote migration 20261129172506 (v3_08_saas_plans_public_read)
-- Source: supabase_migrations.schema_migrations, project zgdjnaycsydohikejskk
-- Extracted verbatim for versioning (V4). Do not edit: already applied remotely.

DO $$ BEGIN
  IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE schemaname='public' AND tablename='saas_plans' AND policyname='v3_saas_plans_anon_read') THEN
    CREATE POLICY v3_saas_plans_anon_read ON public.saas_plans FOR SELECT TO anon USING (is_active = TRUE);
  END IF;
END $$;


-- ---------------- MIGRATION 45 / 47: 20261129180000_v4_01_security_core.sql ----------------
-- =============================================================================
-- v4_01_security_core
-- MadrassaOS V4 â€” Canonical authorization layer (non destructive, RLS stays ON)
--   * v4_direct_roles / v4_user_roles : unified roles (owner column, V3
--     memberships, V1 school_memberships, ACTIVE + NON-EXPIRED delegations)
--   * has_school_role / has_school_membership now delegate to the V4 resolver
--     (all existing V3 policies automatically honour delegations + expiry)
--   * v4_teacher_can : teacher limited to assigned classes / subjects
--   * v4_module_enabled : commercial switches M01â€“M14 enforced at API level
--   * v4_has_responsibility : configurable responsibilities (no mandatory
--     "Vie scolaire" service)
--   * Replaces the V1 tenant boundary (school_memberships only) by a V4
--     boundary (memberships OR school_memberships OR delegation OR owner)
-- =============================================================================

-- ---------------------------------------------------------------------------
-- 1. Role resolution
-- ---------------------------------------------------------------------------
CREATE OR REPLACE FUNCTION public.v4_direct_roles(p_school uuid, p_user uuid)
RETURNS text[]
LANGUAGE sql STABLE SECURITY DEFINER SET search_path = ''
AS $$
  SELECT COALESCE(array_agg(DISTINCT r) FILTER (WHERE r IS NOT NULL), '{}'::text[]) FROM (
    SELECT 'owner'::text AS r FROM public.schools s
     WHERE s.id = p_school AND s.owner_user_id = p_user
    UNION ALL
    SELECT sr.code FROM public.memberships m
      JOIN public.school_roles sr ON sr.id = m.role_id
     WHERE m.school_id = p_school AND m.user_id = p_user AND m.status = 'active'
    UNION ALL
    SELECT sm.role FROM public.school_memberships sm
     WHERE sm.school_id = p_school AND sm.user_id = p_user AND sm.status = 'active'
       AND sm.effective_from <= now() AND (sm.effective_to IS NULL OR sm.effective_to > now())
  ) x;
$$;

CREATE OR REPLACE FUNCTION public.v4_user_roles(p_school uuid)
RETURNS text[]
LANGUAGE sql STABLE SECURITY DEFINER SET search_path = ''
AS $$
  SELECT COALESCE(array_agg(DISTINCT r) FILTER (WHERE r IS NOT NULL), '{}'::text[]) FROM (
    SELECT unnest(public.v4_direct_roles(p_school, auth.uid())) AS r
    UNION ALL
    -- Delegated roles: only ACTIVE, started, NOT expired delegations, and only
    -- roles that the delegator still holds directly (no transitive delegation).
    SELECT regexp_replace(g, '^role:', '')
      FROM public.delegations d
      CROSS JOIN LATERAL unnest(d.granted_permissions) AS g
     WHERE d.school_id = p_school
       AND d.delegate_user_id = auth.uid()
       AND d.status = 'active'
       AND d.starts_at <= now()
       AND d.ends_at > now()
       AND regexp_replace(g, '^role:', '') = ANY (public.v4_direct_roles(p_school, d.delegator_user_id))
  ) x;
$$;

CREATE OR REPLACE FUNCTION public.v4_has_role(p_school uuid, p_roles text[])
RETURNS boolean
LANGUAGE sql STABLE SECURITY DEFINER SET search_path = ''
AS $$ SELECT public.v4_user_roles(p_school) && p_roles; $$;

CREATE OR REPLACE FUNCTION public.v4_is_member(p_school uuid)
RETURNS boolean
LANGUAGE sql STABLE SECURITY DEFINER SET search_path = ''
AS $$ SELECT cardinality(public.v4_user_roles(p_school)) > 0; $$;

-- Management = owner, DG (director), DP (pedagogic_director), administration
CREATE OR REPLACE FUNCTION public.v4_is_management(p_school uuid)
RETURNS boolean
LANGUAGE sql STABLE SECURITY DEFINER SET search_path = ''
AS $$ SELECT public.v4_has_role(p_school, ARRAY['owner','director','pedagogic_director','school_admin']); $$;

-- Any school staff that is not restricted to its own classes
CREATE OR REPLACE FUNCTION public.v4_is_office_staff(p_school uuid)
RETURNS boolean
LANGUAGE sql STABLE SECURITY DEFINER SET search_path = ''
AS $$ SELECT public.v4_has_role(p_school, ARRAY['owner','director','pedagogic_director','school_admin','secretary','admissions','finance','services','staff']); $$;

-- Existing V3 helpers now delegate to the V4 resolver (same signatures).
CREATE OR REPLACE FUNCTION public.has_school_role(p_school_id uuid, p_roles text[])
RETURNS boolean
LANGUAGE sql STABLE SECURITY DEFINER SET search_path = public
AS $$ SELECT public.v4_has_role(p_school_id, p_roles); $$;

CREATE OR REPLACE FUNCTION public.has_school_membership(p_school_id uuid)
RETURNS boolean
LANGUAGE sql STABLE SECURITY DEFINER SET search_path = public
AS $$ SELECT public.v4_is_member(p_school_id); $$;

-- ---------------------------------------------------------------------------
-- 2. Teacher scope
-- ---------------------------------------------------------------------------
CREATE OR REPLACE FUNCTION public.v4_teacher_can(p_school uuid, p_class uuid, p_subject uuid DEFAULT NULL)
RETURNS boolean
LANGUAGE sql STABLE SECURITY DEFINER SET search_path = ''
AS $$
  SELECT public.is_platform_admin()
    OR public.v4_is_management(p_school)
    OR (
      public.v4_has_role(p_school, ARRAY['teacher']) AND p_class IS NOT NULL AND (
        EXISTS (
          SELECT 1 FROM public.memberships m JOIN public.school_roles sr ON sr.id = m.role_id
           WHERE m.school_id = p_school AND m.user_id = auth.uid() AND m.status = 'active'
             AND sr.code = 'teacher' AND p_class = ANY (m.assigned_class_ids)
             AND (p_subject IS NULL OR cardinality(m.assigned_subject_ids) = 0 OR p_subject = ANY (m.assigned_subject_ids))
        )
        OR EXISTS (
          SELECT 1 FROM public.class_subject_coefficients c
           WHERE c.school_id = p_school AND c.class_id = p_class AND c.teacher_user_id = auth.uid()
             AND (p_subject IS NULL OR c.subject_id = p_subject)
        )
        OR EXISTS (
          SELECT 1 FROM public.timetable_slots t
           WHERE t.school_id = p_school AND t.class_id = p_class AND t.teacher_user_id = auth.uid()
             AND (p_subject IS NULL OR t.subject_id = p_subject)
        )
        OR (p_subject IS NULL AND EXISTS (
          SELECT 1 FROM public.classes k WHERE k.id = p_class AND k.homeroom_teacher_id = auth.uid()
        ))
      )
    );
$$;

CREATE OR REPLACE FUNCTION public.v4_teacher_sees_student(p_school uuid, p_student uuid)
RETURNS boolean
LANGUAGE sql STABLE SECURITY DEFINER SET search_path = ''
AS $$
  SELECT public.v4_has_role(p_school, ARRAY['teacher']) AND (
    EXISTS (SELECT 1 FROM public.enrollments e
             WHERE e.student_id = p_student AND e.school_id = p_school
               AND public.v4_teacher_can(p_school, e.class_id, NULL))
    OR EXISTS (SELECT 1 FROM public.students s
             WHERE s.id = p_student AND s.class_id IS NOT NULL
               AND public.v4_teacher_can(p_school, s.class_id, NULL))
  );
$$;

-- ---------------------------------------------------------------------------
-- 3. Commercial switches (M01â€“M14)
-- ---------------------------------------------------------------------------
CREATE OR REPLACE FUNCTION public.v4_module_enabled(p_school uuid, p_code text)
RETURNS boolean
LANGUAGE sql STABLE SECURITY DEFINER SET search_path = ''
AS $$
  SELECT EXISTS (
    SELECT 1 FROM public.schools s
     WHERE s.id = p_school
       AND p_code = ANY (s.enabled_modules)
       AND s.status IN ('active', 'trial')
  );
$$;

-- ---------------------------------------------------------------------------
-- 4. Configurable responsibilities
-- ---------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.v4_school_responsibilities (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  school_id uuid NOT NULL REFERENCES public.schools(id) ON DELETE CASCADE,
  responsibility_code text NOT NULL CHECK (responsibility_code ~ '^[a-z_]+(\.[a-z_]+)*$'),
  role_code text NOT NULL CHECK (role_code ~ '^[a-z_]+$'),
  created_by uuid,
  created_at timestamptz NOT NULL DEFAULT now(),
  UNIQUE (school_id, responsibility_code, role_code)
);
ALTER TABLE public.v4_school_responsibilities ENABLE ROW LEVEL SECURITY;

CREATE OR REPLACE FUNCTION public.v4_has_responsibility(p_school uuid, p_code text)
RETURNS boolean
LANGUAGE sql STABLE SECURITY DEFINER SET search_path = ''
AS $$
  SELECT CASE
    WHEN EXISTS (SELECT 1 FROM public.v4_school_responsibilities r
                  WHERE r.school_id = p_school AND r.responsibility_code = p_code)
    THEN public.v4_has_role(p_school, ARRAY(
           SELECT r.role_code FROM public.v4_school_responsibilities r
            WHERE r.school_id = p_school AND r.responsibility_code = p_code))
         OR public.v4_has_role(p_school, ARRAY['owner'])
    ELSE public.v4_has_role(p_school, ARRAY['owner','director','pedagogic_director','school_admin','secretary'])
  END;
$$;

DROP POLICY IF EXISTS v4_resp_read ON public.v4_school_responsibilities;
CREATE POLICY v4_resp_read ON public.v4_school_responsibilities FOR SELECT TO authenticated
  USING (public.is_platform_admin() OR public.v4_is_member(school_id));
DROP POLICY IF EXISTS v4_resp_write ON public.v4_school_responsibilities;
CREATE POLICY v4_resp_write ON public.v4_school_responsibilities FOR ALL TO authenticated
  USING (public.v4_has_role(school_id, ARRAY['owner','director']))
  WITH CHECK (public.v4_has_role(school_id, ARRAY['owner','director']));

-- ---------------------------------------------------------------------------
-- 5. Replace the V1 tenant boundary (school_memberships only) by the V4 one
-- ---------------------------------------------------------------------------
DO $$
DECLARE r record;
BEGIN
  FOR r IN SELECT tablename FROM pg_policies
            WHERE schemaname = 'public' AND policyname = 'v1_active_tenant_boundary'
  LOOP
    EXECUTE format('DROP POLICY IF EXISTS v1_active_tenant_boundary ON public.%I', r.tablename);
    EXECUTE format('DROP POLICY IF EXISTS v4_tenant_boundary ON public.%I', r.tablename);
    EXECUTE format(
      'CREATE POLICY v4_tenant_boundary ON public.%I AS RESTRICTIVE FOR ALL TO authenticated '
      'USING ((SELECT public.is_platform_admin()) OR public.v4_is_member(school_id)) '
      'WITH CHECK ((SELECT public.is_platform_admin()) OR public.v4_is_member(school_id))', r.tablename);
  END LOOP;
END $$;

-- ---------------------------------------------------------------------------
-- 6. Canonical academic structure tables (legacy policies relied on the
--    obsolete user_profiles table) â€” V4 read for members, writes for management
-- ---------------------------------------------------------------------------
DO $$
DECLARE t text;
BEGIN
  FOREACH t IN ARRAY ARRAY['classes','subjects','rooms','timetable_slots']
  LOOP
    EXECUTE format('DROP POLICY IF EXISTS v4_member_read ON public.%I', t);
    EXECUTE format('CREATE POLICY v4_member_read ON public.%I FOR SELECT TO authenticated USING (public.is_platform_admin() OR public.v4_is_member(school_id))', t);
    EXECUTE format('DROP POLICY IF EXISTS v4_management_write ON public.%I', t);
    EXECUTE format('CREATE POLICY v4_management_write ON public.%I FOR ALL TO authenticated USING (public.is_platform_admin() OR public.v4_is_management(school_id)) WITH CHECK (public.is_platform_admin() OR public.v4_is_management(school_id))', t);
    -- Restrictive write guards (neutralise legacy permissive user_profiles policies)
    EXECUTE format('DROP POLICY IF EXISTS v4_write_guard_ins ON public.%I', t);
    EXECUTE format('CREATE POLICY v4_write_guard_ins ON public.%I AS RESTRICTIVE FOR INSERT TO authenticated WITH CHECK (public.is_platform_admin() OR public.v4_is_management(school_id))', t);
    EXECUTE format('DROP POLICY IF EXISTS v4_write_guard_upd ON public.%I', t);
    EXECUTE format('CREATE POLICY v4_write_guard_upd ON public.%I AS RESTRICTIVE FOR UPDATE TO authenticated USING (public.is_platform_admin() OR public.v4_is_management(school_id)) WITH CHECK (public.is_platform_admin() OR public.v4_is_management(school_id))', t);
    EXECUTE format('DROP POLICY IF EXISTS v4_write_guard_del ON public.%I', t);
    EXECUTE format('CREATE POLICY v4_write_guard_del ON public.%I AS RESTRICTIVE FOR DELETE TO authenticated USING (public.is_platform_admin() OR public.v4_is_management(school_id))', t);
  END LOOP;
END $$;

-- teachers (directory): office staff read, management write
DROP POLICY IF EXISTS v4_teachers_read ON public.teachers;
CREATE POLICY v4_teachers_read ON public.teachers FOR SELECT TO authenticated
  USING (public.is_platform_admin() OR public.v4_is_office_staff(school_id) OR user_id = auth.uid());
DROP POLICY IF EXISTS v4_teachers_write_guard ON public.teachers;
CREATE POLICY v4_teachers_write_guard ON public.teachers AS RESTRICTIVE FOR INSERT TO authenticated
  WITH CHECK (public.is_platform_admin() OR public.v4_is_management(school_id));

-- evaluations: members read; management or the assigned teacher write
DROP POLICY IF EXISTS v4_eval_read ON public.evaluations;
CREATE POLICY v4_eval_read ON public.evaluations FOR SELECT TO authenticated
  USING (public.is_platform_admin() OR public.v4_is_member(school_id));
DROP POLICY IF EXISTS v4_eval_write ON public.evaluations;
CREATE POLICY v4_eval_write ON public.evaluations FOR ALL TO authenticated
  USING (public.v4_teacher_can(school_id, class_id, subject_id))
  WITH CHECK (public.v4_teacher_can(school_id, class_id, subject_id));
DROP POLICY IF EXISTS v4_eval_guard_ins ON public.evaluations;
CREATE POLICY v4_eval_guard_ins ON public.evaluations AS RESTRICTIVE FOR INSERT TO authenticated
  WITH CHECK (public.v4_teacher_can(school_id, class_id, subject_id));
DROP POLICY IF EXISTS v4_eval_guard_upd ON public.evaluations;
CREATE POLICY v4_eval_guard_upd ON public.evaluations AS RESTRICTIVE FOR UPDATE TO authenticated
  USING (public.v4_teacher_can(school_id, class_id, subject_id))
  WITH CHECK (public.v4_teacher_can(school_id, class_id, subject_id));
DROP POLICY IF EXISTS v4_eval_guard_del ON public.evaluations;
CREATE POLICY v4_eval_guard_del ON public.evaluations AS RESTRICTIVE FOR DELETE TO authenticated
  USING (public.is_platform_admin() OR public.v4_is_management(school_id));

-- ---------------------------------------------------------------------------
-- 7. Students & family data
-- ---------------------------------------------------------------------------
DROP POLICY IF EXISTS v4_students_read ON public.students;
CREATE POLICY v4_students_read ON public.students FOR SELECT TO authenticated
  USING (
    public.is_platform_admin()
    OR public.v4_is_office_staff(school_id)
    OR public.v4_teacher_sees_student(school_id, id)
    OR public.is_parent_of_student(id)
    OR public.is_student_self(id)
  );
DROP POLICY IF EXISTS v4_students_scope ON public.students;
CREATE POLICY v4_students_scope ON public.students AS RESTRICTIVE FOR SELECT TO authenticated
  USING (
    public.is_platform_admin()
    OR public.v4_is_office_staff(school_id)
    OR public.v4_teacher_sees_student(school_id, id)
    OR public.is_parent_of_student(id)
    OR public.is_student_self(id)
  );
DROP POLICY IF EXISTS v4_students_write ON public.students;
CREATE POLICY v4_students_write ON public.students FOR ALL TO authenticated
  USING (public.v4_has_role(school_id, ARRAY['owner','director','pedagogic_director','school_admin','secretary','admissions']))
  WITH CHECK (public.v4_has_role(school_id, ARRAY['owner','director','pedagogic_director','school_admin','secretary','admissions']));
DROP POLICY IF EXISTS v4_students_guard_ins ON public.students;
CREATE POLICY v4_students_guard_ins ON public.students AS RESTRICTIVE FOR INSERT TO authenticated
  WITH CHECK (public.is_platform_admin() OR public.v4_has_role(school_id, ARRAY['owner','director','pedagogic_director','school_admin','secretary','admissions']));
DROP POLICY IF EXISTS v4_students_guard_upd ON public.students;
CREATE POLICY v4_students_guard_upd ON public.students AS RESTRICTIVE FOR UPDATE TO authenticated
  USING (public.is_platform_admin() OR public.v4_has_role(school_id, ARRAY['owner','director','pedagogic_director','school_admin','secretary','admissions']));
DROP POLICY IF EXISTS v4_students_guard_del ON public.students;
CREATE POLICY v4_students_guard_del ON public.students AS RESTRICTIVE FOR DELETE TO authenticated
  USING (public.is_platform_admin() OR public.v4_is_management(school_id));

-- enrollments: teacher limited to own classes
DROP POLICY IF EXISTS v4_enrollments_scope ON public.enrollments;
CREATE POLICY v4_enrollments_scope ON public.enrollments AS RESTRICTIVE FOR SELECT TO authenticated
  USING (
    public.is_platform_admin() OR public.v4_is_office_staff(school_id)
    OR public.v4_teacher_can(school_id, class_id, NULL)
    OR public.is_parent_of_student(student_id) OR public.is_student_self(student_id)
  );
DROP POLICY IF EXISTS v4_enrollments_write ON public.enrollments;
CREATE POLICY v4_enrollments_write ON public.enrollments FOR ALL TO authenticated
  USING (public.v4_has_role(school_id, ARRAY['owner','director','pedagogic_director','school_admin','secretary','admissions']))
  WITH CHECK (public.v4_has_role(school_id, ARRAY['owner','director','pedagogic_director','school_admin','secretary','admissions']));

-- V1 tables that leaked all family links to every member
DROP POLICY IF EXISTS v1_membership_read ON public.student_enrollments;
DROP POLICY IF EXISTS v4_student_enrollments_read ON public.student_enrollments;
CREATE POLICY v4_student_enrollments_read ON public.student_enrollments FOR SELECT TO authenticated
  USING (public.is_platform_admin() OR public.v4_is_office_staff(school_id)
         OR public.v4_teacher_can(school_id, class_id, NULL)
         OR public.is_parent_of_student(student_id) OR public.is_student_self(student_id));
DROP POLICY IF EXISTS v1_membership_read ON public.guardian_relationships;
DROP POLICY IF EXISTS v4_guardian_rel_read ON public.guardian_relationships;
CREATE POLICY v4_guardian_rel_read ON public.guardian_relationships FOR SELECT TO authenticated
  USING (public.is_platform_admin() OR public.v4_is_office_staff(school_id) OR guardian_user_id = auth.uid());

-- guardians / student_guardians: admissions & secretary may write too
DROP POLICY IF EXISTS v4_guardians_write ON public.guardians;
CREATE POLICY v4_guardians_write ON public.guardians FOR ALL TO authenticated
  USING (public.v4_has_role(school_id, ARRAY['secretary','admissions']))
  WITH CHECK (public.v4_has_role(school_id, ARRAY['secretary','admissions']));
DROP POLICY IF EXISTS v4_student_guardians_write ON public.student_guardians;
CREATE POLICY v4_student_guardians_write ON public.student_guardians FOR ALL TO authenticated
  USING (public.v4_has_role(school_id, ARRAY['secretary','admissions']))
  WITH CHECK (public.v4_has_role(school_id, ARRAY['secretary','admissions']));
DROP POLICY IF EXISTS v4_student_guardians_scope ON public.student_guardians;
CREATE POLICY v4_student_guardians_scope ON public.student_guardians AS RESTRICTIVE FOR SELECT TO authenticated
  USING (public.is_platform_admin() OR public.v4_is_office_staff(school_id)
         OR public.v4_teacher_sees_student(school_id, student_id) OR public.is_parent_of_student(student_id));

-- admissions: admissions & secretary roles included
DROP POLICY IF EXISTS v4_admissions_access ON public.admissions;
CREATE POLICY v4_admissions_access ON public.admissions FOR ALL TO authenticated
  USING (public.v4_has_role(school_id, ARRAY['secretary','admissions']))
  WITH CHECK (public.v4_has_role(school_id, ARRAY['secretary','admissions']));

-- ---------------------------------------------------------------------------
-- 8. Attendance & grades â€” teacher scope (restrictive)
-- ---------------------------------------------------------------------------
DROP POLICY IF EXISTS v4_attendance_records_read_scope ON public.attendance_records;
CREATE POLICY v4_attendance_records_read_scope ON public.attendance_records AS RESTRICTIVE FOR SELECT TO authenticated
  USING (
    public.is_platform_admin()
    OR public.v4_has_role(school_id, ARRAY['owner','director','pedagogic_director','school_admin','secretary','staff'])
    OR public.v4_teacher_can(school_id, class_id, NULL)
    OR public.is_parent_of_student(student_id) OR public.is_student_self(student_id)
  );
DROP POLICY IF EXISTS v4_attendance_records_write_ins ON public.attendance_records;
CREATE POLICY v4_attendance_records_write_ins ON public.attendance_records AS RESTRICTIVE FOR INSERT TO authenticated
  WITH CHECK (
    public.is_platform_admin()
    OR public.v4_has_role(school_id, ARRAY['secretary','staff'])
    OR public.v4_teacher_can(school_id, class_id,
         (SELECT ts.subject_id FROM public.timetable_slots ts WHERE ts.id = timetable_slot_id))
  );
DROP POLICY IF EXISTS v4_attendance_records_write_upd ON public.attendance_records;
CREATE POLICY v4_attendance_records_write_upd ON public.attendance_records AS RESTRICTIVE FOR UPDATE TO authenticated
  USING (
    public.is_platform_admin()
    OR public.v4_has_role(school_id, ARRAY['secretary','staff'])
    OR public.v4_teacher_can(school_id, class_id,
         (SELECT ts.subject_id FROM public.timetable_slots ts WHERE ts.id = timetable_slot_id))
  );
DROP POLICY IF EXISTS v4_attendance_records_write_del ON public.attendance_records;
CREATE POLICY v4_attendance_records_write_del ON public.attendance_records AS RESTRICTIVE FOR DELETE TO authenticated
  USING (public.is_platform_admin() OR public.v4_is_management(school_id));
DROP POLICY IF EXISTS v4_attendance_records_secretary ON public.attendance_records;
CREATE POLICY v4_attendance_records_secretary ON public.attendance_records FOR ALL TO authenticated
  USING (public.v4_has_role(school_id, ARRAY['secretary']))
  WITH CHECK (public.v4_has_role(school_id, ARRAY['secretary']));

-- justifications: parent/student submit for THEIR record; review by the
-- configured responsibility (default: management + secretariat)
DROP POLICY IF EXISTS v4_justif_family_insert ON public.attendance_justifications;
CREATE POLICY v4_justif_family_insert ON public.attendance_justifications FOR INSERT TO authenticated
  WITH CHECK (
    submitted_by = auth.uid() AND EXISTS (
      SELECT 1 FROM public.attendance_records ar
       WHERE ar.id = attendance_record_id AND ar.school_id = attendance_justifications.school_id
         AND (public.is_parent_of_student(ar.student_id) OR public.is_student_self(ar.student_id))
    )
  );
DROP POLICY IF EXISTS v4_justif_read ON public.attendance_justifications;
CREATE POLICY v4_justif_read ON public.attendance_justifications FOR SELECT TO authenticated
  USING (
    public.is_platform_admin() OR submitted_by = auth.uid()
    OR public.v4_has_responsibility(school_id, 'attendance.justification.review')
    OR EXISTS (SELECT 1 FROM public.attendance_records ar WHERE ar.id = attendance_record_id
               AND (public.is_parent_of_student(ar.student_id) OR public.v4_teacher_can(ar.school_id, ar.class_id, NULL)))
  );
DROP POLICY IF EXISTS v4_justif_review ON public.attendance_justifications;
CREATE POLICY v4_justif_review ON public.attendance_justifications FOR UPDATE TO authenticated
  USING (public.v4_has_responsibility(school_id, 'attendance.justification.review'))
  WITH CHECK (public.v4_has_responsibility(school_id, 'attendance.justification.review'));
DROP POLICY IF EXISTS v4_justif_insert_guard ON public.attendance_justifications;
CREATE POLICY v4_justif_insert_guard ON public.attendance_justifications AS RESTRICTIVE FOR INSERT TO authenticated
  WITH CHECK (
    public.is_platform_admin()
    OR public.v4_has_responsibility(school_id, 'attendance.justification.review')
    OR EXISTS (SELECT 1 FROM public.attendance_records ar
                WHERE ar.id = attendance_record_id AND ar.school_id = attendance_justifications.school_id
                  AND (public.is_parent_of_student(ar.student_id) OR public.is_student_self(ar.student_id)))
  );
DROP POLICY IF EXISTS v4_justif_update_guard ON public.attendance_justifications;
CREATE POLICY v4_justif_update_guard ON public.attendance_justifications AS RESTRICTIVE FOR UPDATE TO authenticated
  USING (public.is_platform_admin() OR public.v4_has_responsibility(school_id, 'attendance.justification.review'));
DROP POLICY IF EXISTS v4_justif_delete_guard ON public.attendance_justifications;
CREATE POLICY v4_justif_delete_guard ON public.attendance_justifications AS RESTRICTIVE FOR DELETE TO authenticated
  USING (public.is_platform_admin() OR public.v4_is_management(school_id));

-- grade entries
DROP POLICY IF EXISTS v4_grade_entries_read_scope ON public.grade_entries;
CREATE POLICY v4_grade_entries_read_scope ON public.grade_entries AS RESTRICTIVE FOR SELECT TO authenticated
  USING (
    public.is_platform_admin()
    OR public.v4_has_role(school_id, ARRAY['owner','director','pedagogic_director','school_admin','secretary'])
    OR EXISTS (SELECT 1 FROM public.evaluations ev WHERE ev.id = evaluation_id
                AND public.v4_teacher_can(ev.school_id, ev.class_id, ev.subject_id))
    OR public.is_parent_of_student(student_id) OR public.is_student_self(student_id)
  );
DROP POLICY IF EXISTS v4_grade_entries_write_ins ON public.grade_entries;
CREATE POLICY v4_grade_entries_write_ins ON public.grade_entries AS RESTRICTIVE FOR INSERT TO authenticated
  WITH CHECK (EXISTS (SELECT 1 FROM public.evaluations ev WHERE ev.id = evaluation_id
                       AND ev.school_id = grade_entries.school_id
                       AND public.v4_teacher_can(ev.school_id, ev.class_id, ev.subject_id)));
DROP POLICY IF EXISTS v4_grade_entries_write_upd ON public.grade_entries;
CREATE POLICY v4_grade_entries_write_upd ON public.grade_entries AS RESTRICTIVE FOR UPDATE TO authenticated
  USING (EXISTS (SELECT 1 FROM public.evaluations ev WHERE ev.id = evaluation_id
                  AND public.v4_teacher_can(ev.school_id, ev.class_id, ev.subject_id)));
DROP POLICY IF EXISTS v4_grade_entries_write_del ON public.grade_entries;
CREATE POLICY v4_grade_entries_write_del ON public.grade_entries AS RESTRICTIVE FOR DELETE TO authenticated
  USING (public.is_platform_admin() OR public.v4_is_management(school_id));

-- homework: assignments written only by teacher of class/subject
DROP POLICY IF EXISTS v4_homework_write_guard ON public.homework_assignments;
CREATE POLICY v4_homework_write_guard ON public.homework_assignments AS RESTRICTIVE FOR INSERT TO authenticated
  WITH CHECK (public.v4_teacher_can(school_id, class_id, subject_id));
DROP POLICY IF EXISTS v4_homework_update_guard ON public.homework_assignments;
CREATE POLICY v4_homework_update_guard ON public.homework_assignments AS RESTRICTIVE FOR UPDATE TO authenticated
  USING (public.v4_teacher_can(school_id, class_id, subject_id));
DROP POLICY IF EXISTS v4_homework_read_scope ON public.homework_assignments;
CREATE POLICY v4_homework_read_scope ON public.homework_assignments AS RESTRICTIVE FOR SELECT TO authenticated
  USING (
    public.is_platform_admin() OR public.v4_is_office_staff(school_id)
    OR public.v4_teacher_can(school_id, class_id, NULL)
    OR EXISTS (SELECT 1 FROM public.enrollments e WHERE e.class_id = homework_assignments.class_id
                AND (public.is_parent_of_student(e.student_id) OR public.is_student_self(e.student_id)))
  );

-- ---------------------------------------------------------------------------
-- 9. School finance vs SaaS finance separation
--    School finance writes: only owner / DG / finance / administration of
--    THE school (platform staff cannot write school ledgers).
-- ---------------------------------------------------------------------------
DO $$
DECLARE t text;
BEGIN
  FOREACH t IN ARRAY ARRAY['school_invoices','school_payments','school_fee_schedules','school_scholarships','school_cash_registers','school_expenses']
  LOOP
    EXECUTE format('DROP POLICY IF EXISTS v4_school_finance_ins ON public.%I', t);
    EXECUTE format('CREATE POLICY v4_school_finance_ins ON public.%I AS RESTRICTIVE FOR INSERT TO authenticated WITH CHECK (public.v4_has_role(school_id, ARRAY[''owner'',''director'',''finance'',''school_admin'']))', t);
    EXECUTE format('DROP POLICY IF EXISTS v4_school_finance_upd ON public.%I', t);
    EXECUTE format('CREATE POLICY v4_school_finance_upd ON public.%I AS RESTRICTIVE FOR UPDATE TO authenticated USING (public.v4_has_role(school_id, ARRAY[''owner'',''director'',''finance'',''school_admin'']))', t);
    EXECUTE format('DROP POLICY IF EXISTS v4_school_finance_del ON public.%I', t);
    EXECUTE format('CREATE POLICY v4_school_finance_del ON public.%I AS RESTRICTIVE FOR DELETE TO authenticated USING (public.v4_has_role(school_id, ARRAY[''owner'',''director'']))', t);
  END LOOP;
END $$;

-- Read scope: finance staff of the school, or the family of the invoiced student
DROP POLICY IF EXISTS v4_school_invoices_read_scope ON public.school_invoices;
CREATE POLICY v4_school_invoices_read_scope ON public.school_invoices AS RESTRICTIVE FOR SELECT TO authenticated
  USING (public.is_platform_admin()
         OR public.v4_has_role(school_id, ARRAY['owner','director','finance','school_admin'])
         OR public.is_parent_of_student(student_id) OR public.is_student_self(student_id));

-- SaaS ledgers: platform only (school roles read their own subscription / invoices
-- only as owner; finance role of a school has NO access to SaaS tables)
DROP POLICY IF EXISTS v4_saas_invoices_scope ON public.saas_invoices;
CREATE POLICY v4_saas_invoices_scope ON public.saas_invoices AS RESTRICTIVE FOR ALL TO authenticated
  USING (public.is_platform_admin() OR public.v4_has_role(school_id, ARRAY['owner']))
  WITH CHECK (public.is_platform_admin());
DROP POLICY IF EXISTS v4_saas_subscriptions_scope ON public.saas_subscriptions;
CREATE POLICY v4_saas_subscriptions_scope ON public.saas_subscriptions AS RESTRICTIVE FOR ALL TO authenticated
  USING (public.is_platform_admin() OR public.v4_has_role(school_id, ARRAY['owner']))
  WITH CHECK (public.is_platform_admin());

-- ---------------------------------------------------------------------------
-- 10. Commercial module guards (restrictive, all commands)
-- ---------------------------------------------------------------------------
DO $$
DECLARE
  m record;
BEGIN
  FOR m IN SELECT * FROM (VALUES
      ('admissions','M02'),
      ('evaluations','M03'), ('grade_entries','M03'), ('report_card_snapshots','M03'),
      ('homework_assignments','M03'), ('homework_submissions','M03'), ('competency_assessments','M03'),
      ('attendance_records','M04'), ('attendance_justifications','M04'), ('discipline_events','M04'),
      ('school_invoices','M05'), ('school_payments','M05'), ('school_fee_schedules','M05'),
      ('school_scholarships','M05'), ('school_cash_registers','M05'), ('school_expenses','M05'),
      ('messages','M06'),
      ('transport_routes','M07'), ('transport_enrollments','M07'),
      ('canteen_menus','M08'), ('canteen_reservations','M08'),
      ('library_books','M09'), ('library_loans','M09'),
      ('massar_import_batches','M11'),
      ('hr_employees','M12'), ('hr_leaves','M12'),
      ('school_documents','M13')
    ) AS v(tbl, code)
  LOOP
    EXECUTE format('DROP POLICY IF EXISTS v4_module_guard ON public.%I', m.tbl);
    EXECUTE format(
      'CREATE POLICY v4_module_guard ON public.%I AS RESTRICTIVE FOR ALL TO authenticated '
      'USING ((SELECT public.is_platform_admin()) OR public.v4_module_enabled(school_id, %L)) '
      'WITH CHECK ((SELECT public.is_platform_admin()) OR public.v4_module_enabled(school_id, %L))',
      m.tbl, m.code, m.code);
  END LOOP;
END $$;

-- ---------------------------------------------------------------------------
-- 11. Documents table: family sees only documents of its own children
-- ---------------------------------------------------------------------------
DROP POLICY IF EXISTS v3_tenant_staff_read ON public.school_documents;
DROP POLICY IF EXISTS v4_documents_read ON public.school_documents;
CREATE POLICY v4_documents_read ON public.school_documents FOR SELECT TO authenticated
  USING (
    public.is_platform_admin()
    OR public.v4_is_office_staff(school_id)
    OR uploaded_by = auth.uid()
    OR (owner_entity_type = 'student' AND (public.is_parent_of_student(owner_entity_id) OR public.is_student_self(owner_entity_id)))
  );

-- ---------------------------------------------------------------------------
-- 12. Function privileges
-- ---------------------------------------------------------------------------
REVOKE ALL ON FUNCTION public.v4_direct_roles(uuid, uuid) FROM PUBLIC, anon, authenticated;
DO $$
DECLARE f text;
BEGIN
  FOREACH f IN ARRAY ARRAY[
    'public.v4_user_roles(uuid)', 'public.v4_has_role(uuid, text[])', 'public.v4_is_member(uuid)',
    'public.v4_is_management(uuid)', 'public.v4_is_office_staff(uuid)',
    'public.v4_teacher_can(uuid, uuid, uuid)', 'public.v4_teacher_sees_student(uuid, uuid)',
    'public.v4_module_enabled(uuid, text)', 'public.v4_has_responsibility(uuid, text)',
    'public.has_school_role(uuid, text[])', 'public.has_school_membership(uuid)'
  ] LOOP
    EXECUTE format('REVOKE ALL ON FUNCTION %s FROM PUBLIC, anon', f);
    EXECUTE format('GRANT EXECUTE ON FUNCTION %s TO authenticated', f);
  END LOOP;
END $$;


-- ---------------- MIGRATION 46 / 47: 20261201074050_chantier01_commercial_workflow.sql ----------------
-- Chantier 01 (Correctif CTO 01) - Commercial workflow, transactional SaaS RPCs, and anti-bypass guards.
-- Not automatically applied. Requires CTO authorization before remote deployment.

-- 1. Sequence for robust SaaS invoice numbering (replaces 4-digit random)
CREATE SEQUENCE IF NOT EXISTS public.saas_invoice_number_seq START WITH 100001 INCREMENT BY 1;

-- 2. Extend existing SaaS tables additively (backward-compatible)
ALTER TABLE public.saas_prospects
  ADD COLUMN IF NOT EXISTS converted_school_id UUID REFERENCES public.schools(id) ON DELETE RESTRICT,
  ADD COLUMN IF NOT EXISTS converted_at TIMESTAMPTZ,
  ADD COLUMN IF NOT EXISTS updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW();

CREATE UNIQUE INDEX IF NOT EXISTS idx_saas_prospects_converted_school_unique
  ON public.saas_prospects(converted_school_id)
  WHERE converted_school_id IS NOT NULL;

ALTER TABLE public.saas_subscriptions
  ADD COLUMN IF NOT EXISTS currency_code CHAR(3) NOT NULL DEFAULT 'MAD',
  ADD COLUMN IF NOT EXISTS agreed_amount_cents INTEGER;

DO $$ BEGIN
  IF NOT EXISTS (SELECT 1 FROM pg_constraint WHERE conname = 'chk_saas_subscriptions_currency') THEN
    ALTER TABLE public.saas_subscriptions
      ADD CONSTRAINT chk_saas_subscriptions_currency CHECK (currency_code ~ '^[A-Z]{3}$');
  END IF;
  IF NOT EXISTS (SELECT 1 FROM pg_constraint WHERE conname = 'chk_saas_subscriptions_agreed_amount') THEN
    ALTER TABLE public.saas_subscriptions
      ADD CONSTRAINT chk_saas_subscriptions_agreed_amount CHECK (agreed_amount_cents IS NULL OR agreed_amount_cents >= 0);
  END IF;
END $$;

ALTER TABLE public.saas_invoices
  ADD COLUMN IF NOT EXISTS currency_code CHAR(3) NOT NULL DEFAULT 'MAD';

DO $$ BEGIN
  IF NOT EXISTS (SELECT 1 FROM pg_constraint WHERE conname = 'chk_saas_invoices_currency') THEN
    ALTER TABLE public.saas_invoices
      ADD CONSTRAINT chk_saas_invoices_currency CHECK (currency_code ~ '^[A-Z]{3}$');
  END IF;
END $$;

ALTER TABLE public.saas_payments
  ADD COLUMN IF NOT EXISTS currency_code CHAR(3) NOT NULL DEFAULT 'MAD',
  ADD COLUMN IF NOT EXISTS request_fingerprint TEXT;

DO $$ BEGIN
  IF NOT EXISTS (SELECT 1 FROM pg_constraint WHERE conname = 'chk_saas_payments_currency') THEN
    ALTER TABLE public.saas_payments
      ADD CONSTRAINT chk_saas_payments_currency CHECK (currency_code ~ '^[A-Z]{3}$');
  END IF;
END $$;

-- 3. Immutable Prospect Events History (no ON DELETE CASCADE, no UPDATE/DELETE)
CREATE TABLE IF NOT EXISTS public.saas_prospect_events (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  prospect_id UUID NOT NULL REFERENCES public.saas_prospects(id) ON DELETE RESTRICT,
  from_stage TEXT,
  to_stage TEXT NOT NULL,
  note TEXT,
  actor_user_id UUID REFERENCES public.profiles(id) ON DELETE RESTRICT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_saas_prospect_events_prospect_created
  ON public.saas_prospect_events(prospect_id, created_at DESC);

-- 4. Commercial Agreements (C11, C12, C13, C14, C19)
CREATE TABLE IF NOT EXISTS public.saas_commercial_agreements (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  prospect_id UUID REFERENCES public.saas_prospects(id) ON DELETE RESTRICT,
  school_id UUID REFERENCES public.schools(id) ON DELETE RESTRICT,
  plan_id UUID NOT NULL REFERENCES public.saas_plans(id) ON DELETE RESTRICT,
  reference TEXT UNIQUE,
  currency_code CHAR(3) NOT NULL DEFAULT 'MAD' CHECK (currency_code ~ '^[A-Z]{3}$'),
  base_amount_cents INTEGER NOT NULL DEFAULT 0 CHECK (base_amount_cents >= 0),
  options_amount_cents INTEGER NOT NULL DEFAULT 0 CHECK (options_amount_cents >= 0),
  discount_cents INTEGER NOT NULL DEFAULT 0 CHECK (discount_cents >= 0),
  agreed_amount_cents INTEGER NOT NULL CHECK (agreed_amount_cents >= 0),
  included_modules TEXT[] NOT NULL DEFAULT ARRAY[]::TEXT[],
  optional_modules TEXT[] NOT NULL DEFAULT ARRAY[]::TEXT[],
  starts_on DATE NOT NULL,
  ends_on DATE NOT NULL,
  billing_cycle_months INTEGER NOT NULL CHECK (billing_cycle_months > 0),
  terms TEXT,
  status TEXT NOT NULL DEFAULT 'draft' CHECK (status IN ('draft','validated','cancelled')),
  created_by UUID REFERENCES public.profiles(id) ON DELETE RESTRICT,
  validated_by UUID REFERENCES public.profiles(id) ON DELETE RESTRICT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  validated_at TIMESTAMPTZ,
  CHECK (ends_on > starts_on),
  CHECK (agreed_amount_cents = GREATEST(0, base_amount_cents + options_amount_cents - discount_cents))
);

CREATE INDEX IF NOT EXISTS idx_saas_agreements_prospect ON public.saas_commercial_agreements(prospect_id);
CREATE INDEX IF NOT EXISTS idx_saas_agreements_school ON public.saas_commercial_agreements(school_id);

ALTER TABLE public.saas_subscriptions
  ADD COLUMN IF NOT EXISTS agreement_id UUID REFERENCES public.saas_commercial_agreements(id) ON DELETE RESTRICT;

ALTER TABLE public.saas_invoices
  ADD COLUMN IF NOT EXISTS agreement_id UUID REFERENCES public.saas_commercial_agreements(id) ON DELETE RESTRICT;

-- 5. Owner Invitations with strict state machine (no ON DELETE CASCADE)
CREATE TABLE IF NOT EXISTS public.saas_owner_invitations (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  school_id UUID NOT NULL REFERENCES public.schools(id) ON DELETE RESTRICT,
  email TEXT NOT NULL,
  first_name TEXT NOT NULL,
  last_name TEXT NOT NULL,
  status TEXT NOT NULL DEFAULT 'pending' CHECK (status IN ('pending','sent','accepted','expired','revoked')),
  invited_by UUID REFERENCES public.profiles(id) ON DELETE RESTRICT,
  accepted_user_id UUID REFERENCES public.profiles(id) ON DELETE RESTRICT,
  resend_count INTEGER NOT NULL DEFAULT 0 CHECK (resend_count >= 0),
  expires_at TIMESTAMPTZ,
  sent_at TIMESTAMPTZ,
  accepted_at TIMESTAMPTZ,
  revoked_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  UNIQUE (school_id, email)
);

CREATE INDEX IF NOT EXISTS idx_saas_owner_invitations_school_status
  ON public.saas_owner_invitations(school_id, status);

-- 6. Granular RLS Policies (replace permissive FOR ALL)
ALTER TABLE public.saas_prospect_events ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.saas_commercial_agreements ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.saas_owner_invitations ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS saas_commercial_admin_only ON public.saas_prospect_events;
DROP POLICY IF EXISTS saas_prospect_events_select ON public.saas_prospect_events;
DROP POLICY IF EXISTS saas_prospect_events_insert ON public.saas_prospect_events;
CREATE POLICY saas_prospect_events_select ON public.saas_prospect_events
  FOR SELECT TO authenticated USING (public.is_platform_admin());
CREATE POLICY saas_prospect_events_insert ON public.saas_prospect_events
  FOR INSERT TO authenticated WITH CHECK (public.is_platform_admin());

DROP POLICY IF EXISTS saas_agreements_admin_only ON public.saas_commercial_agreements;
DROP POLICY IF EXISTS saas_agreements_select ON public.saas_commercial_agreements;
DROP POLICY IF EXISTS saas_agreements_insert ON public.saas_commercial_agreements;
DROP POLICY IF EXISTS saas_agreements_update ON public.saas_commercial_agreements;
CREATE POLICY saas_agreements_select ON public.saas_commercial_agreements
  FOR SELECT TO authenticated USING (public.is_platform_admin());
CREATE POLICY saas_agreements_insert ON public.saas_commercial_agreements
  FOR INSERT TO authenticated WITH CHECK (public.is_platform_admin());
CREATE POLICY saas_agreements_update ON public.saas_commercial_agreements
  FOR UPDATE TO authenticated
  USING (public.is_platform_admin() AND status = 'draft')
  WITH CHECK (public.is_platform_admin());

DROP POLICY IF EXISTS saas_owner_invitations_admin_only ON public.saas_owner_invitations;
DROP POLICY IF EXISTS saas_owner_invitations_select ON public.saas_owner_invitations;
DROP POLICY IF EXISTS saas_owner_invitations_insert ON public.saas_owner_invitations;
DROP POLICY IF EXISTS saas_owner_invitations_update ON public.saas_owner_invitations;
CREATE POLICY saas_owner_invitations_select ON public.saas_owner_invitations
  FOR SELECT TO authenticated USING (public.is_platform_admin());
CREATE POLICY saas_owner_invitations_insert ON public.saas_owner_invitations
  FOR INSERT TO authenticated WITH CHECK (public.is_platform_admin());
CREATE POLICY saas_owner_invitations_update ON public.saas_owner_invitations
  FOR UPDATE TO authenticated
  USING (public.is_platform_admin() AND status NOT IN ('accepted', 'revoked'))
  WITH CHECK (public.is_platform_admin());

-- 7. Immutability & State-Machine Triggers
CREATE OR REPLACE FUNCTION public.tg_block_commercial_history_mutation()
RETURNS TRIGGER
LANGUAGE plpgsql
SET search_path = public
AS $$
BEGIN
  RAISE EXCEPTION 'COMMERCIAL_HISTORY_IMMUTABLE: % not allowed on %', TG_OP, TG_TABLE_NAME;
END;
$$;

DROP TRIGGER IF EXISTS trg_saas_prospect_events_immutable ON public.saas_prospect_events;
CREATE TRIGGER trg_saas_prospect_events_immutable
  BEFORE UPDATE OR DELETE ON public.saas_prospect_events
  FOR EACH ROW EXECUTE FUNCTION public.tg_block_commercial_history_mutation();

CREATE OR REPLACE FUNCTION public.tg_guard_owner_invitation_transition()
RETURNS TRIGGER
LANGUAGE plpgsql
SET search_path = public
AS $$
BEGIN
  IF OLD.status IN ('accepted', 'revoked') THEN
    RAISE EXCEPTION 'INVITATION_TERMINAL_STATE: cannot transition from % to %', OLD.status, NEW.status;
  END IF;
  IF OLD.status = 'sent' AND NEW.status = 'pending' THEN
    RAISE EXCEPTION 'INVITATION_INVALID_TRANSITION: cannot reset sent invitation to pending';
  END IF;
  RETURN NEW;
END;
$$;

DROP TRIGGER IF EXISTS trg_saas_owner_invitations_transitions ON public.saas_owner_invitations;
CREATE TRIGGER trg_saas_owner_invitations_transitions
  BEFORE UPDATE ON public.saas_owner_invitations
  FOR EACH ROW EXECUTE FUNCTION public.tg_guard_owner_invitation_transition();

-- Prevent direct Supabase API bypass of school activation
CREATE OR REPLACE FUNCTION public.tg_guard_school_activation()
RETURNS TRIGGER
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  v_sub RECORD;
  v_inv RECORD;
  v_plan RECORD;
  v_agr RECORD;
BEGIN
  IF TG_OP = 'INSERT' THEN
    IF NEW.status IN ('active', 'trial') OR NEW.is_active IS TRUE THEN
      RAISE EXCEPTION 'SCHOOL_MUST_BE_CREATED_INACTIVE';
    END IF;
    NEW.is_active := FALSE;
    RETURN NEW;
  END IF;

  IF (NEW.status IN ('active', 'trial') OR NEW.is_active = TRUE)
     AND (OLD.status IS DISTINCT FROM NEW.status OR OLD.is_active IS DISTINCT FROM NEW.is_active OR OLD.enabled_modules IS DISTINCT FROM NEW.enabled_modules) THEN

    SELECT * INTO v_sub
      FROM public.saas_subscriptions
     WHERE school_id = NEW.id AND status <> 'cancelled'
     ORDER BY created_at DESC LIMIT 1;

    IF NOT FOUND OR v_sub.starts_on > CURRENT_DATE OR v_sub.ends_on < CURRENT_DATE OR v_sub.ends_on <= v_sub.starts_on THEN
      RAISE EXCEPTION 'SCHOOL_ACTIVATION_REQUIRES_VALID_SUBSCRIPTION';
    END IF;

    IF v_sub.agreement_id IS NOT NULL THEN
      SELECT * INTO v_agr FROM public.saas_commercial_agreements WHERE id = v_sub.agreement_id;
      IF NOT FOUND OR v_agr.status <> 'validated' THEN
        RAISE EXCEPTION 'SCHOOL_ACTIVATION_REQUIRES_VALIDATED_AGREEMENT';
      END IF;
    END IF;

    SELECT * INTO v_plan FROM public.saas_plans WHERE id = v_sub.plan_id;
    IF NOT FOUND THEN RAISE EXCEPTION 'SAAS_PLAN_NOT_FOUND'; END IF;
    IF NOT v_plan.is_trial_plan AND v_sub.agreement_id IS NULL THEN
      RAISE EXCEPTION 'PAID_ACTIVATION_REQUIRES_AGREEMENT';
    END IF;
    IF (NEW.status = 'trial') IS DISTINCT FROM v_plan.is_trial_plan THEN
      RAISE EXCEPTION 'SCHOOL_STATUS_PLAN_MISMATCH';
    END IF;
    IF v_sub.agreement_id IS NOT NULL AND (v_agr.school_id IS DISTINCT FROM NEW.id OR v_agr.plan_id IS DISTINCT FROM v_sub.plan_id OR NOT ((ARRAY['M01','M02']::TEXT[] || v_agr.included_modules || v_agr.optional_modules) @> NEW.enabled_modules)) THEN
      RAISE EXCEPTION 'SCHOOL_AGREEMENT_MISMATCH';
    END IF;
    SELECT * INTO v_inv
      FROM public.saas_invoices
     WHERE subscription_id = v_sub.id
     ORDER BY created_at DESC LIMIT 1;

    IF NOT FOUND THEN
      RAISE EXCEPTION 'SCHOOL_ACTIVATION_REQUIRES_INVOICE';
    END IF;

    IF NOT (
      (v_inv.status = 'paid' AND v_inv.paid_cents >= v_inv.amount_cents)
      OR (v_plan.is_trial_plan = TRUE AND v_inv.amount_cents = 0 AND NEW.status = 'trial')
    ) THEN
      RAISE EXCEPTION 'SCHOOL_ACTIVATION_REQUIRES_PAYMENT_OR_VALID_TRIAL';
    END IF;
  END IF;

  NEW.is_active := (NEW.status IN ('active', 'trial'));
  RETURN NEW;
END;
$$;

DROP TRIGGER IF EXISTS trg_schools_status_guard ON public.schools;
CREATE TRIGGER trg_schools_status_guard
  BEFORE INSERT OR UPDATE ON public.schools
  FOR EACH ROW EXECUTE FUNCTION public.tg_guard_school_activation();

-- 8. Helper to safely resolve profile id for audit_logs
CREATE OR REPLACE FUNCTION public._saas_actor_profile_id()
RETURNS UUID
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT id FROM public.profiles WHERE id = auth.uid() LIMIT 1;
$$;

-- 9. Transactional RPC: School Status Transition (replaces uncontrolled toggle)
CREATE OR REPLACE FUNCTION public.saas_transition_school_status(
  p_school_id UUID,
  p_next_status public.school_status,
  p_reason TEXT DEFAULT NULL
)
RETURNS JSONB
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  v_school RECORD;
  v_sub RECORD;
  v_plan RECORD;
  v_inv RECORD;
  v_agr RECORD;
  v_actor UUID;
  v_mode TEXT;
BEGIN
  IF NOT public.is_platform_admin() THEN
    RAISE EXCEPTION 'FORBIDDEN_PLATFORM_ADMIN_REQUIRED';
  END IF;

  SELECT * INTO v_school FROM public.schools WHERE id = p_school_id FOR UPDATE;
  IF NOT FOUND THEN
    RAISE EXCEPTION 'SCHOOL_NOT_FOUND';
  END IF;

  IF v_school.status = 'archived' THEN
    RAISE EXCEPTION 'SCHOOL_ARCHIVED_IMMUTABLE';
  END IF;

  IF p_next_status IN ('active', 'trial') THEN
    SELECT * INTO v_sub
      FROM public.saas_subscriptions
     WHERE school_id = p_school_id AND status <> 'cancelled'
     ORDER BY created_at DESC LIMIT 1;

    IF NOT FOUND THEN
      RAISE EXCEPTION 'SUBSCRIPTION_REQUIRED';
    END IF;
    IF v_sub.starts_on > CURRENT_DATE OR v_sub.ends_on < CURRENT_DATE OR v_sub.ends_on <= v_sub.starts_on THEN
      RAISE EXCEPTION 'SUBSCRIPTION_DATES_INVALID_OR_EXPIRED';
    END IF;

    IF v_sub.agreement_id IS NOT NULL THEN
      SELECT * INTO v_agr FROM public.saas_commercial_agreements WHERE id = v_sub.agreement_id;
      IF NOT FOUND OR v_agr.status <> 'validated' THEN
        RAISE EXCEPTION 'AGREEMENT_NOT_VALIDATED';
      END IF;
      IF NOT ((ARRAY['M01','M02']::TEXT[] || v_agr.included_modules || v_agr.optional_modules) @> COALESCE(v_school.enabled_modules, ARRAY[]::TEXT[])) THEN
        RAISE EXCEPTION 'SCHOOL_MODULES_EXCEED_AGREEMENT';
      END IF;
    END IF;

    SELECT * INTO v_plan FROM public.saas_plans WHERE id = v_sub.plan_id;
    SELECT * INTO v_inv
      FROM public.saas_invoices
     WHERE subscription_id = v_sub.id
     ORDER BY created_at DESC LIMIT 1;

    IF NOT FOUND THEN
      RAISE EXCEPTION 'SAAS_INVOICE_REQUIRED';
    END IF;

    IF v_plan.is_trial_plan = TRUE AND v_inv.amount_cents = 0 THEN
      v_mode := 'trial';
    ELSIF v_inv.status = 'paid' AND v_inv.paid_cents >= v_inv.amount_cents THEN
      v_mode := 'paid';
    ELSE
      RAISE EXCEPTION 'PAYMENT_REQUIRED_BEFORE_ACTIVATION';
    END IF;

    UPDATE public.saas_subscriptions
       SET status = CASE WHEN v_mode = 'trial' THEN 'trial'::public.subscription_status ELSE 'active'::public.subscription_status END
     WHERE id = v_sub.id;
  ELSIF p_next_status = 'suspended' THEN
    v_mode := 'suspended';
  ELSE
    v_mode := p_next_status::text;
  END IF;

  UPDATE public.schools
     SET status = p_next_status,
         is_active = (p_next_status IN ('active', 'trial'))
   WHERE id = p_school_id;

  v_actor := public._saas_actor_profile_id();
  INSERT INTO public.audit_logs (domain, school_id, actor_user_id, action_code, entity_type, entity_id, metadata)
  VALUES (
    'saas',
    p_school_id,
    v_actor,
    CASE WHEN p_next_status = 'suspended' THEN 'SAAS_SCHOOL_SUSPENDED' ELSE 'SAAS_SCHOOL_STATUS_UPDATED' END,
    'school',
    p_school_id::text,
    jsonb_build_object(
      'from_status', v_school.status,
      'to_status', p_next_status,
      'activation_mode', v_mode,
      'reason', p_reason,
      'result', 'success'
    )
  );

  RETURN jsonb_build_object('school_id', p_school_id, 'status', p_next_status, 'mode', v_mode);
END;
$$;

-- 10. Transactional RPC: Record SaaS Payment (10-step atomic lock + idempotency + audit)
CREATE OR REPLACE FUNCTION public.saas_record_payment(
  p_invoice_id UUID,
  p_amount_cents INTEGER,
  p_currency_code CHAR(3),
  p_method public.payment_method,
  p_reference TEXT,
  p_idempotency_key TEXT
)
RETURNS JSONB
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  v_inv RECORD;
  v_existing RECORD;
  v_fingerprint TEXT;
  v_current_paid INTEGER;
  v_new_paid INTEGER;
  v_new_status public.invoice_status;
  v_payment_id UUID;
  v_actor UUID;
  v_currency CHAR(3);
BEGIN
  IF NOT public.is_platform_admin() THEN
    RAISE EXCEPTION 'FORBIDDEN_PLATFORM_ADMIN_REQUIRED';
  END IF;

  IF p_amount_cents IS NULL OR p_amount_cents <= 0 THEN
    RAISE EXCEPTION 'INVALID_AMOUNT_CENTS';
  END IF;

  IF p_idempotency_key IS NULL OR btrim(p_idempotency_key) = '' THEN
    RAISE EXCEPTION 'IDEMPOTENCY_KEY_REQUIRED';
  END IF;

  v_currency := UPPER(COALESCE(p_currency_code, 'MAD'));
  IF v_currency !~ '^[A-Z]{3}$' THEN
    RAISE EXCEPTION 'INVALID_CURRENCY_CODE';
  END IF;

  -- Lock invoice row first to prevent concurrent overpayment race conditions
  SELECT * INTO v_inv FROM public.saas_invoices WHERE id = p_invoice_id FOR UPDATE;
  IF NOT FOUND THEN
    RAISE EXCEPTION 'SAAS_INVOICE_NOT_FOUND';
  END IF;

  IF v_inv.status = 'cancelled' THEN
    RAISE EXCEPTION 'SAAS_INVOICE_CANCELLED';
  END IF;

  IF UPPER(v_inv.currency_code) <> v_currency THEN
    RAISE EXCEPTION 'CURRENCY_MISMATCH: expected %, got %', v_inv.currency_code, v_currency;
  END IF;

  v_fingerprint := md5(
    p_invoice_id::text || ':' ||
    p_amount_cents::text || ':' ||
    v_currency || ':' ||
    p_method::text || ':' ||
    COALESCE(btrim(p_reference), '')
  );

  SELECT * INTO v_existing FROM public.saas_payments WHERE idempotency_key = p_idempotency_key;
  IF FOUND THEN
    IF v_existing.request_fingerprint IS DISTINCT FROM v_fingerprint THEN
      RAISE EXCEPTION 'IDEMPOTENCY_KEY_CONFLICT_DIFFERENT_PARAMS';
    END IF;
    RETURN jsonb_build_object(
      'payment_id', v_existing.id,
      'invoice_id', v_inv.id,
      'paid_cents', v_inv.paid_cents,
      'status', v_inv.status,
      'replayed', true
    );
  END IF;

  SELECT COALESCE(SUM(amount_cents), 0)::INTEGER INTO v_current_paid
    FROM public.saas_payments
   WHERE saas_invoice_id = p_invoice_id;

  IF p_amount_cents > (v_inv.amount_cents - v_current_paid) THEN
    RAISE EXCEPTION 'OVERPAYMENT_REJECTED: remaining % cents', (v_inv.amount_cents - v_current_paid);
  END IF;

  v_actor := public._saas_actor_profile_id();

  INSERT INTO public.saas_payments (
    saas_invoice_id, amount_cents, currency_code, idempotency_key,
    request_fingerprint, method, reference, recorded_by
  )
  VALUES (
    p_invoice_id, p_amount_cents, v_currency, p_idempotency_key,
    v_fingerprint, p_method, NULLIF(btrim(p_reference), ''), v_actor
  )
  RETURNING id INTO v_payment_id;

  SELECT COALESCE(SUM(amount_cents), 0)::INTEGER INTO v_new_paid
    FROM public.saas_payments
   WHERE saas_invoice_id = p_invoice_id;

  v_new_status := CASE
    WHEN v_new_paid >= v_inv.amount_cents THEN 'paid'::public.invoice_status
    ELSE 'partial'::public.invoice_status
  END;

  UPDATE public.saas_invoices
     SET paid_cents = v_new_paid,
         status = v_new_status
   WHERE id = p_invoice_id;

  IF v_new_status = 'paid' AND v_inv.subscription_id IS NOT NULL THEN
    UPDATE public.saas_subscriptions
       SET status = 'active'::public.subscription_status,
           updated_at = NOW()
     WHERE id = v_inv.subscription_id
       AND status = 'suspended';
  END IF;

  INSERT INTO public.audit_logs (domain, school_id, actor_user_id, action_code, entity_type, entity_id, metadata)
  VALUES (
    'saas',
    v_inv.school_id,
    v_actor,
    'SAAS_PAYMENT_RECORDED',
    'saas_invoice',
    v_inv.id::text,
    jsonb_build_object(
      'payment_id', v_payment_id,
      'amount_cents', p_amount_cents,
      'currency_code', v_currency,
      'paid_cents', v_new_paid,
      'status', v_new_status,
      'idempotency_key', p_idempotency_key,
      'result', 'success'
    )
  );

  RETURN jsonb_build_object(
    'payment_id', v_payment_id,
    'invoice_id', v_inv.id,
    'paid_cents', v_new_paid,
    'status', v_new_status,
    'replayed', false
  );
END;
$$;

-- 11. Transactional RPC: Atomic Subscription + Initial Invoice Creation
CREATE OR REPLACE FUNCTION public.saas_create_subscription_with_invoice(
  p_school_id UUID,
  p_plan_id UUID,
  p_starts_on DATE,
  p_ends_on DATE,
  p_agreement_id UUID DEFAULT NULL,
  p_currency_code CHAR(3) DEFAULT 'MAD'
)
RETURNS JSONB
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  v_plan RECORD;
  v_agr RECORD;
  v_sub_id UUID;
  v_inv_id UUID;
  v_inv_num TEXT;
  v_inv_seq TEXT;
  v_amount INTEGER;
  v_currency CHAR(3);
  v_actor UUID;
BEGIN
  IF NOT public.is_platform_admin() THEN
    RAISE EXCEPTION 'FORBIDDEN_PLATFORM_ADMIN_REQUIRED';
  END IF;

  IF p_starts_on IS NULL OR p_ends_on IS NULL OR p_ends_on <= p_starts_on THEN
    RAISE EXCEPTION 'INVALID_SUBSCRIPTION_DATES';
  END IF;

  PERFORM 1 FROM public.schools WHERE id = p_school_id FOR UPDATE;
  IF NOT FOUND THEN
    RAISE EXCEPTION 'SCHOOL_NOT_FOUND';
  END IF;

  SELECT * INTO v_plan FROM public.saas_plans WHERE id = p_plan_id AND is_active = TRUE;
  IF NOT FOUND THEN
    RAISE EXCEPTION 'SAAS_PLAN_NOT_FOUND';
  END IF;

  v_currency := UPPER(COALESCE(p_currency_code, 'MAD'));
  v_amount := CASE WHEN v_plan.is_trial_plan THEN 0 ELSE v_plan.price_cents END;

  IF p_agreement_id IS NOT NULL THEN
    SELECT * INTO v_agr FROM public.saas_commercial_agreements WHERE id = p_agreement_id FOR UPDATE;
    IF NOT FOUND OR v_agr.status <> 'validated' THEN
      RAISE EXCEPTION 'AGREEMENT_NOT_FOUND_OR_NOT_VALIDATED';
    END IF;
    IF v_agr.plan_id IS DISTINCT FROM p_plan_id OR v_agr.starts_on IS DISTINCT FROM p_starts_on OR v_agr.ends_on IS DISTINCT FROM p_ends_on THEN
      RAISE EXCEPTION 'AGREEMENT_PLAN_OR_DATES_MISMATCH';
    END IF;
    IF v_agr.school_id IS NOT NULL AND v_agr.school_id <> p_school_id THEN
      RAISE EXCEPTION 'AGREEMENT_SCHOOL_MISMATCH';
    END IF;
    v_amount := CASE WHEN v_plan.is_trial_plan THEN 0 ELSE v_agr.agreed_amount_cents END;
    v_currency := v_agr.currency_code;

    IF v_agr.school_id IS NULL THEN
      UPDATE public.saas_commercial_agreements SET school_id = p_school_id WHERE id = p_agreement_id;
    END IF;
    UPDATE public.schools
       SET enabled_modules = (SELECT ARRAY(SELECT DISTINCT unnest(ARRAY['M01','M02']::TEXT[] || v_agr.included_modules || v_agr.optional_modules)))
     WHERE id = p_school_id;
  END IF;

  IF NOT v_plan.is_trial_plan AND p_agreement_id IS NULL THEN
    RAISE EXCEPTION 'PAID_SUBSCRIPTION_REQUIRES_AGREEMENT';
  END IF;
  IF NOT v_plan.is_trial_plan AND v_amount <= 0 THEN
    RAISE EXCEPTION 'NON_TRIAL_REQUIRES_POSITIVE_AMOUNT';
  END IF;

  INSERT INTO public.saas_subscriptions (
    school_id, plan_id, agreement_id, status, starts_on, ends_on,
    auto_renew, currency_code, agreed_amount_cents
  )
  VALUES (
    p_school_id, p_plan_id, p_agreement_id,
    CASE WHEN v_plan.is_trial_plan THEN 'trial'::public.subscription_status ELSE 'suspended'::public.subscription_status END,
    p_starts_on, p_ends_on, true, v_currency, v_amount
  )
  RETURNING id INTO v_sub_id;

  v_inv_seq := nextval('public.saas_invoice_number_seq')::text;
  v_inv_num := 'SAAS-' || to_char(CURRENT_DATE, 'YYYY') || '-' || lpad(v_inv_seq, greatest(6, length(v_inv_seq)), '0');

  INSERT INTO public.saas_invoices (
    school_id, subscription_id, agreement_id, invoice_number,
    period_start, period_end, amount_cents, paid_cents, currency_code, status
  )
  VALUES (
    p_school_id, v_sub_id, p_agreement_id, v_inv_num,
    p_starts_on, p_ends_on, v_amount, 0, v_currency,
    CASE WHEN v_plan.is_trial_plan THEN 'paid'::public.invoice_status ELSE 'issued'::public.invoice_status END
  )
  RETURNING id INTO v_inv_id;

  v_actor := public._saas_actor_profile_id();
  INSERT INTO public.audit_logs (domain, school_id, actor_user_id, action_code, entity_type, entity_id, metadata)
  VALUES (
    'saas',
    p_school_id,
    v_actor,
    'SAAS_SUBSCRIPTION_AND_INVOICE_CREATED',
    'saas_subscription',
    v_sub_id::text,
    jsonb_build_object(
      'subscription_id', v_sub_id,
      'invoice_id', v_inv_id,
      'invoice_number', v_inv_num,
      'agreement_id', p_agreement_id,
      'amount_cents', v_amount,
      'currency_code', v_currency,
      'result', 'success'
    )
  );

  RETURN jsonb_build_object(
    'subscription_id', v_sub_id,
    'invoice_id', v_inv_id,
    'invoice_number', v_inv_num,
    'amount_cents', v_amount,
    'currency_code', v_currency
  );
END;
$$;

-- 12. Transactional RPC: Single Prospect -> School Conversion (C15, C19)
CREATE OR REPLACE FUNCTION public.saas_convert_prospect_to_school(
  p_prospect_id UUID,
  p_school_name TEXT,
  p_school_code TEXT,
  p_city TEXT DEFAULT NULL,
  p_agreement_id UUID DEFAULT NULL
)
RETURNS JSONB
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  v_prospect RECORD;
  v_school_id UUID;
  v_actor UUID;
  v_modules TEXT[] := ARRAY['M01', 'M02', 'M03', 'M04']::TEXT[];
  v_agr RECORD;
BEGIN
  IF NOT public.is_platform_admin() THEN
    RAISE EXCEPTION 'FORBIDDEN_PLATFORM_ADMIN_REQUIRED';
  END IF;

  SELECT * INTO v_prospect FROM public.saas_prospects WHERE id = p_prospect_id FOR UPDATE;
  IF NOT FOUND THEN
    RAISE EXCEPTION 'PROSPECT_NOT_FOUND';
  END IF;

  IF v_prospect.converted_school_id IS NOT NULL THEN
    RAISE EXCEPTION 'PROSPECT_ALREADY_CONVERTED';
  END IF;

  IF p_agreement_id IS NOT NULL THEN
    SELECT * INTO v_agr FROM public.saas_commercial_agreements WHERE id = p_agreement_id FOR UPDATE;
    IF NOT FOUND OR v_agr.status <> 'validated' THEN
      RAISE EXCEPTION 'AGREEMENT_MUST_BE_VALIDATED';
    END IF;
    IF v_agr.prospect_id IS DISTINCT FROM p_prospect_id OR v_agr.school_id IS NOT NULL THEN
      RAISE EXCEPTION 'AGREEMENT_PROSPECT_OR_SCHOOL_MISMATCH';
    END IF;
    v_modules := ARRAY(SELECT DISTINCT unnest(ARRAY['M01','M02']::TEXT[] || v_agr.included_modules || v_agr.optional_modules));
  END IF;

  INSERT INTO public.schools (
    name, official_name, commercial_name, slug, code, city, email, phone,
    status, is_active, enabled_modules
  )
  VALUES (
    p_school_name, p_school_name, p_school_name, lower(p_school_code), lower(p_school_code),
    COALESCE(NULLIF(btrim(p_city), ''), v_prospect.city),
    v_prospect.contact_email, v_prospect.contact_phone,
    'draft'::public.school_status, FALSE, v_modules
  )
  RETURNING id INTO v_school_id;

  UPDATE public.saas_prospects
     SET converted_school_id = v_school_id,
         converted_at = NOW(),
         stage = 'won',
         updated_at = NOW()
   WHERE id = p_prospect_id;

  IF p_agreement_id IS NOT NULL THEN
    UPDATE public.saas_commercial_agreements
       SET school_id = v_school_id,
           prospect_id = COALESCE(prospect_id, p_prospect_id)
     WHERE id = p_agreement_id;
  END IF;

  v_actor := public._saas_actor_profile_id();
  INSERT INTO public.saas_prospect_events (prospect_id, from_stage, to_stage, note, actor_user_id)
  VALUES (p_prospect_id, v_prospect.stage, 'won', 'Converted to school ' || v_school_id::text, v_actor);

  INSERT INTO public.audit_logs (domain, school_id, actor_user_id, action_code, entity_type, entity_id, metadata)
  VALUES (
    'saas', v_school_id, v_actor, 'SAAS_PROSPECT_CONVERTED', 'saas_prospect', p_prospect_id::text,
    jsonb_build_object('school_id', v_school_id, 'agreement_id', p_agreement_id, 'result', 'success')
  );

  RETURN jsonb_build_object('prospect_id', p_prospect_id, 'school_id', v_school_id);
END;
$$;

-- 13. Transactional RPC: Owner Invitation Lifecycle & Secure Acceptance
CREATE OR REPLACE FUNCTION public.saas_manage_owner_invitation(
  p_action TEXT,
  p_school_id UUID,
  p_email TEXT,
  p_first_name TEXT DEFAULT NULL,
  p_last_name TEXT DEFAULT NULL,
  p_accepted_user_id UUID DEFAULT NULL
)
RETURNS JSONB
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  v_school RECORD;
  v_sub RECORD;
  v_inv RECORD;
  v_actor UUID;
  v_email TEXT;
  v_owner_role_id UUID;
BEGIN
  v_email := lower(btrim(COALESCE(p_email, '')));
  IF v_email = '' THEN
    RAISE EXCEPTION 'INVALID_EMAIL';
  END IF;

  IF p_action IN ('prepare', 'mark_sent', 'resend', 'revoke') THEN
    IF NOT public.is_platform_admin() THEN
      RAISE EXCEPTION 'FORBIDDEN_PLATFORM_ADMIN_REQUIRED';
    END IF;
  ELSIF p_action = 'accept' THEN
    IF auth.uid() IS NULL OR p_accepted_user_id IS DISTINCT FROM auth.uid() THEN
      RAISE EXCEPTION 'FORBIDDEN_ACCEPT_SELF_ONLY';
    END IF;
    IF NOT EXISTS (SELECT 1 FROM auth.users u WHERE u.id = auth.uid() AND lower(btrim(u.email)) = v_email AND u.email_confirmed_at IS NOT NULL) THEN
      RAISE EXCEPTION 'INVITATION_EMAIL_MISMATCH_OR_UNVERIFIED';
    END IF;
  ELSE
    RAISE EXCEPTION 'UNKNOWN_INVITATION_ACTION';
  END IF;

  SELECT * INTO v_school FROM public.schools WHERE id = p_school_id FOR UPDATE;
  IF NOT FOUND THEN
    RAISE EXCEPTION 'SCHOOL_NOT_FOUND';
  END IF;

  IF p_action <> 'revoke' THEN
    IF v_school.status = 'trial' THEN
      SELECT * INTO v_sub FROM public.saas_subscriptions WHERE school_id = p_school_id AND status = 'trial' ORDER BY created_at DESC LIMIT 1;
      IF NOT FOUND OR v_sub.starts_on > CURRENT_DATE OR v_sub.ends_on < CURRENT_DATE THEN
        RAISE EXCEPTION 'TRIAL_EXPIRED_CANNOT_INVITE';
      END IF;
    ELSIF v_school.status <> 'active' THEN
      RAISE EXCEPTION 'SCHOOL_MUST_BE_ACTIVE_OR_VALID_TRIAL';
    END IF;
  END IF;

  SELECT * INTO v_inv FROM public.saas_owner_invitations WHERE school_id = p_school_id AND email = v_email FOR UPDATE;
  IF p_action = 'accept' THEN
    IF v_inv.id IS NULL OR v_inv.status <> 'sent' OR v_inv.sent_at IS NULL THEN
      RAISE EXCEPTION 'INVITATION_NOT_ACCEPTABLE';
    END IF;
    IF v_inv.expires_at IS NOT NULL AND v_inv.expires_at < NOW() THEN
      UPDATE public.saas_owner_invitations SET status = 'expired' WHERE id = v_inv.id;
      RETURN jsonb_build_object('invitation_id', v_inv.id, 'status', 'expired', 'error', 'INVITATION_EXPIRED');
    END IF;
    INSERT INTO public.profiles (id, school_id, role, first_name, last_name, email, full_name)
    VALUES (auth.uid(), p_school_id, 'school_admin', v_inv.first_name, v_inv.last_name, v_email,
            btrim(v_inv.first_name || ' ' || v_inv.last_name))
    ON CONFLICT (id) DO NOTHING;
  END IF;
  v_actor := public._saas_actor_profile_id();

  IF p_action IN ('prepare', 'mark_sent', 'resend') AND v_school.owner_user_id IS NOT NULL THEN
    RAISE EXCEPTION 'SCHOOL_OWNER_ALREADY_ASSIGNED';
  END IF;

  IF p_action = 'prepare' THEN
    IF v_inv.id IS NOT NULL AND v_inv.status IN ('accepted', 'revoked') THEN
      RAISE EXCEPTION 'INVITATION_TERMINAL_STATE_CANNOT_REPREPARE';
    END IF;
    IF v_inv.id IS NULL THEN
      INSERT INTO public.saas_owner_invitations (school_id, email, first_name, last_name, status, invited_by, expires_at)
      VALUES (p_school_id, v_email, COALESCE(p_first_name, ''), COALESCE(p_last_name, ''), 'pending', v_actor, NOW() + INTERVAL '7 days')
      RETURNING * INTO v_inv;
    ELSE
      UPDATE public.saas_owner_invitations
         SET first_name = COALESCE(NULLIF(btrim(p_first_name), ''), first_name),
             last_name = COALESCE(NULLIF(btrim(p_last_name), ''), last_name),
             expires_at = NOW() + INTERVAL '7 days'
       WHERE id = v_inv.id
      RETURNING * INTO v_inv;
    END IF;
  ELSIF p_action IN ('mark_sent', 'resend') THEN
    IF v_inv.id IS NULL THEN
      RAISE EXCEPTION 'INVITATION_NOT_FOUND';
    END IF;
    IF v_inv.status IN ('accepted', 'revoked') THEN
      RAISE EXCEPTION 'INVITATION_TERMINAL_STATE';
    END IF;
    UPDATE public.saas_owner_invitations
       SET status = 'sent',
           sent_at = NOW(),
           expires_at = NOW() + INTERVAL '7 days',
           resend_count = CASE WHEN p_action = 'resend' THEN resend_count + 1 ELSE resend_count END
     WHERE id = v_inv.id
    RETURNING * INTO v_inv;
  ELSIF p_action = 'revoke' THEN
    IF NOT FOUND THEN
      RAISE EXCEPTION 'INVITATION_NOT_FOUND';
    END IF;
    IF v_inv.status = 'accepted' THEN
      RAISE EXCEPTION 'CANNOT_REVOKE_ACCEPTED_INVITATION';
    END IF;
    UPDATE public.saas_owner_invitations
       SET status = 'revoked', revoked_at = NOW()
     WHERE id = v_inv.id
    RETURNING * INTO v_inv;
  ELSIF p_action = 'accept' THEN
    IF v_inv.id IS NULL OR v_inv.status <> 'sent' OR v_inv.sent_at IS NULL THEN
      RAISE EXCEPTION 'INVITATION_NOT_ACCEPTABLE';
    END IF;
    IF v_inv.expires_at IS NOT NULL AND v_inv.expires_at < NOW() THEN
      UPDATE public.saas_owner_invitations SET status = 'expired' WHERE id = v_inv.id;
      RETURN jsonb_build_object('invitation_id', v_inv.id, 'status', 'expired', 'error', 'INVITATION_EXPIRED');
    END IF;

    IF v_school.owner_user_id IS NOT NULL AND v_school.owner_user_id IS DISTINCT FROM p_accepted_user_id THEN
      RAISE EXCEPTION 'SCHOOL_ALREADY_HAS_OWNER';
    END IF;

    UPDATE public.saas_owner_invitations
       SET status = 'accepted', accepted_at = NOW(), accepted_user_id = p_accepted_user_id
     WHERE id = v_inv.id
    RETURNING * INTO v_inv;

    UPDATE public.schools SET owner_user_id = p_accepted_user_id
     WHERE id = p_school_id AND (owner_user_id IS NULL OR owner_user_id = p_accepted_user_id);
    IF NOT FOUND THEN
      RAISE EXCEPTION 'SCHOOL_OWNER_ALREADY_ASSIGNED';
    END IF;

    SELECT id INTO v_owner_role_id FROM public.school_roles WHERE school_id = p_school_id AND code = 'owner' LIMIT 1;
    IF v_owner_role_id IS NULL THEN
      RAISE EXCEPTION 'OWNER_ROLE_NOT_CONFIGURED';
    END IF;
    INSERT INTO public.memberships (school_id, user_id, role_id, status)
    VALUES (p_school_id, p_accepted_user_id, v_owner_role_id, 'active')
    ON CONFLICT DO NOTHING;
    IF NOT EXISTS (SELECT 1 FROM public.memberships WHERE school_id = p_school_id AND user_id = p_accepted_user_id AND role_id = v_owner_role_id AND status = 'active') THEN
      RAISE EXCEPTION 'OWNER_MEMBERSHIP_NOT_ACTIVE';
    END IF;
  END IF;

  INSERT INTO public.audit_logs (domain, school_id, actor_user_id, action_code, entity_type, entity_id, metadata)
  VALUES (
    'saas', p_school_id, v_actor, 'SAAS_OWNER_INVITATION_' || upper(p_action),
    'saas_owner_invitation', v_inv.id::text,
    jsonb_build_object('status', v_inv.status, 'resend_count', v_inv.resend_count, 'result', 'success')
  );

  RETURN jsonb_build_object('invitation_id', v_inv.id, 'status', v_inv.status, 'resend_count', v_inv.resend_count);
END;
$$;

REVOKE ALL ON FUNCTION public.tg_block_commercial_history_mutation() FROM PUBLIC, anon;
REVOKE ALL ON FUNCTION public.tg_guard_owner_invitation_transition() FROM PUBLIC, anon;
REVOKE ALL ON FUNCTION public.tg_guard_school_activation() FROM PUBLIC, anon;
REVOKE ALL ON FUNCTION public._saas_actor_profile_id() FROM PUBLIC, anon;
REVOKE ALL ON FUNCTION public.saas_transition_school_status(UUID, public.school_status, TEXT) FROM PUBLIC, anon;
REVOKE ALL ON FUNCTION public.saas_record_payment(UUID, INTEGER, CHAR(3), public.payment_method, TEXT, TEXT) FROM PUBLIC, anon;
REVOKE ALL ON FUNCTION public.saas_create_subscription_with_invoice(UUID, UUID, DATE, DATE, UUID, CHAR(3)) FROM PUBLIC, anon;
REVOKE ALL ON FUNCTION public.saas_convert_prospect_to_school(UUID, TEXT, TEXT, TEXT, UUID) FROM PUBLIC, anon;
REVOKE ALL ON FUNCTION public.saas_manage_owner_invitation(TEXT, UUID, TEXT, TEXT, TEXT, UUID) FROM PUBLIC, anon;

GRANT EXECUTE ON FUNCTION public.saas_transition_school_status(UUID, public.school_status, TEXT) TO authenticated;
GRANT EXECUTE ON FUNCTION public.saas_record_payment(UUID, INTEGER, CHAR(3), public.payment_method, TEXT, TEXT) TO authenticated;
GRANT EXECUTE ON FUNCTION public.saas_create_subscription_with_invoice(UUID, UUID, DATE, DATE, UUID, CHAR(3)) TO authenticated;
GRANT EXECUTE ON FUNCTION public.saas_convert_prospect_to_school(UUID, TEXT, TEXT, TEXT, UUID) TO authenticated;
GRANT EXECUTE ON FUNCTION public.saas_manage_owner_invitation(TEXT, UUID, TEXT, TEXT, TEXT, UUID) TO authenticated;

-- CTO 03: provision the mandatory owner role for newly created schools.
CREATE OR REPLACE FUNCTION public.tg_seed_school_owner_role()
RETURNS trigger LANGUAGE plpgsql SECURITY DEFINER SET search_path = '' AS $$
BEGIN
  INSERT INTO public.school_roles (school_id, code, origin, route, label, is_sensitive)
  VALUES (NEW.id, 'owner', 'system', '/school/dashboard', 'PropriÃ©taire / Fondateur', TRUE)
  ON CONFLICT DO NOTHING;
  RETURN NEW;
END;
$$;
REVOKE ALL ON FUNCTION public.tg_seed_school_owner_role() FROM PUBLIC, anon, authenticated;
DROP TRIGGER IF EXISTS trg_seed_school_owner_role ON public.schools;
CREATE TRIGGER trg_seed_school_owner_role AFTER INSERT ON public.schools
FOR EACH ROW EXECUTE FUNCTION public.tg_seed_school_owner_role();

-- Auto-seed canonical system roles for every new school (ANO-01)
CREATE OR REPLACE FUNCTION public.tg_seed_default_school_roles()
RETURNS TRIGGER
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
  INSERT INTO public.school_roles (school_id, code, origin, route, label, is_sensitive)
  VALUES
    (NEW.id, 'owner', 'system', '/school/dashboard', 'PropriÃ©taire / Fondateur', TRUE),
    (NEW.id, 'director', 'system', '/school/dashboard', 'Directeur GÃ©nÃ©ral', TRUE),
    (NEW.id, 'pedagogic_director', 'system', '/school/academics', 'Directeur PÃ©dagogique', FALSE),
    (NEW.id, 'school_admin', 'system', '/school/workspace', 'Administration & SecrÃ©tariat', FALSE),
    (NEW.id, 'finance', 'system', '/school/finance', 'Direction FinanciÃ¨re / Ã‰conomat', TRUE),
    (NEW.id, 'teacher', 'system', '/portal/teacher', 'Enseignant', FALSE),
    (NEW.id, 'parent', 'system', '/portal/parent', 'Parent / Tuteur', FALSE),
    (NEW.id, 'student', 'system', '/portal/student', 'Ã‰lÃ¨ve', FALSE)
  ON CONFLICT (school_id, code) DO NOTHING;

  RETURN NEW;
END;
$$;

DROP TRIGGER IF EXISTS trg_schools_seed_default_roles ON public.schools;
CREATE TRIGGER trg_schools_seed_default_roles
  AFTER INSERT ON public.schools
  FOR EACH ROW EXECUTE FUNCTION public.tg_seed_default_school_roles();

REVOKE ALL ON FUNCTION public.tg_seed_default_school_roles() FROM PUBLIC;

-- Backfill canonical system roles for any existing schools missing them
INSERT INTO public.school_roles (school_id, code, origin, route, label, is_sensitive)
SELECT s.id, r.code, 'system', r.route, r.label, r.is_sensitive
FROM public.schools s
CROSS JOIN (VALUES
  ('owner', '/school/dashboard', 'PropriÃ©taire / Fondateur', TRUE),
  ('director', '/school/dashboard', 'Directeur GÃ©nÃ©ral', TRUE),
  ('pedagogic_director', '/school/academics', 'Directeur PÃ©dagogique', FALSE),
  ('school_admin', '/school/workspace', 'Administration & SecrÃ©tariat', FALSE),
  ('finance', '/school/finance', 'Direction FinanciÃ¨re / Ã‰conomat', TRUE),
  ('teacher', '/portal/teacher', 'Enseignant', FALSE),
  ('parent', '/portal/parent', 'Parent / Tuteur', FALSE),
  ('student', '/portal/student', 'Ã‰lÃ¨ve', FALSE)
) AS r(code, route, label, is_sensitive)
ON CONFLICT (school_id, code) DO NOTHING;

-- CTO 03: financial writes are restricted to checked transactional RPCs.
REVOKE INSERT, UPDATE, DELETE, TRUNCATE ON public.saas_subscriptions, public.saas_invoices, public.saas_payments, public.saas_owner_invitations FROM PUBLIC, anon, authenticated;
DROP POLICY IF EXISTS v3_saas_subscriptions_access ON public.saas_subscriptions;
CREATE POLICY v3_saas_subscriptions_read ON public.saas_subscriptions FOR SELECT TO authenticated USING (public.is_platform_admin() OR public.is_school_owner(school_id));
DROP POLICY IF EXISTS v3_saas_invoices_access ON public.saas_invoices;
CREATE POLICY v3_saas_invoices_read ON public.saas_invoices FOR SELECT TO authenticated USING (public.is_platform_admin() OR public.is_school_owner(school_id));
DROP POLICY IF EXISTS v3_saas_payments_admin ON public.saas_payments;
CREATE POLICY v3_saas_payments_read ON public.saas_payments FOR SELECT TO authenticated USING (public.is_platform_admin());
DROP POLICY IF EXISTS saas_owner_invitations_insert ON public.saas_owner_invitations;
DROP POLICY IF EXISTS saas_owner_invitations_update ON public.saas_owner_invitations;
GRANT SELECT ON public.saas_subscriptions, public.saas_invoices, public.saas_payments, public.saas_owner_invitations TO authenticated;

-- Protect commercial fields even when historical school UPDATE policies allow a row.
-- SECURITY INVOKER preserves the effective role of the calling statement.
CREATE OR REPLACE FUNCTION public.tg_guard_school_commercial_fields()
RETURNS trigger LANGUAGE plpgsql SECURITY INVOKER SET search_path = '' AS $$
BEGIN
  IF current_user IN ('authenticated', 'anon') THEN
    IF OLD.status IS DISTINCT FROM NEW.status OR OLD.is_active IS DISTINCT FROM NEW.is_active
       OR OLD.owner_user_id IS DISTINCT FROM NEW.owner_user_id
       OR OLD.enabled_modules IS DISTINCT FROM NEW.enabled_modules THEN
      RAISE EXCEPTION 'SCHOOL_COMMERCIAL_FIELDS_REQUIRE_RPC';
    END IF;
  END IF;
  RETURN NEW;
END;
$$;
REVOKE ALL ON FUNCTION public.tg_guard_school_commercial_fields() FROM PUBLIC, anon, authenticated;
DROP TRIGGER IF EXISTS trg_school_commercial_fields ON public.schools;
CREATE TRIGGER trg_school_commercial_fields BEFORE UPDATE ON public.schools
FOR EACH ROW EXECUTE FUNCTION public.tg_guard_school_commercial_fields();

CREATE OR REPLACE FUNCTION public.saas_update_school_modules(p_school_id uuid, p_modules text[])
RETURNS void LANGUAGE plpgsql SECURITY DEFINER SET search_path = '' AS $$
DECLARE v_school public.schools%ROWTYPE; v_allowed text[]; v_modules text[];
BEGIN
  IF auth.uid() IS NULL OR NOT public.is_platform_admin() THEN RAISE EXCEPTION 'FORBIDDEN_PLATFORM_ADMIN_REQUIRED'; END IF;
  SELECT * INTO v_school FROM public.schools WHERE id=p_school_id FOR UPDATE;
  IF NOT FOUND THEN RAISE EXCEPTION 'SCHOOL_NOT_FOUND'; END IF;
  IF v_school.status='archived' THEN RAISE EXCEPTION 'SCHOOL_ARCHIVED'; END IF;
  SELECT ARRAY['M01','M02']::text[] || a.included_modules || a.optional_modules INTO v_allowed
    FROM public.saas_subscriptions s JOIN public.saas_commercial_agreements a ON a.id=s.agreement_id
    WHERE s.school_id=p_school_id AND a.school_id=p_school_id AND a.status='validated' AND s.status<>'cancelled'
    ORDER BY s.created_at DESC LIMIT 1;
  IF v_allowed IS NULL THEN RAISE EXCEPTION 'VALIDATED_AGREEMENT_REQUIRED'; END IF;
  SELECT ARRAY(SELECT DISTINCT m FROM unnest(ARRAY['M01','M02']::text[] || coalesce(p_modules,ARRAY[]::text[])) AS t(m) ORDER BY m) INTO v_modules;
  IF NOT (v_allowed @> v_modules) THEN RAISE EXCEPTION 'MODULES_OUTSIDE_AGREEMENT'; END IF;
  UPDATE public.schools SET enabled_modules=v_modules WHERE id=p_school_id;
  INSERT INTO public.audit_logs(domain,school_id,actor_user_id,action_code,entity_type,entity_id,metadata)
  VALUES ('saas',p_school_id,public._saas_actor_profile_id(),'SAAS_SCHOOL_MODULES_UPDATED','school',p_school_id::text,jsonb_build_object('enabled_modules',v_modules));
END;
$$;
REVOKE ALL ON FUNCTION public.saas_update_school_modules(uuid,text[]) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.saas_update_school_modules(uuid,text[]) TO authenticated;

-- RLS Hardening (ANO-04, ANO-05)
-- ANO-04: Prevent owners from directly updating public.schools outside controlled RPCs
DROP POLICY IF EXISTS v3_schools_owner_update ON public.schools;

-- ANO-05: Replace broad FOR ALL policies on historical SaaS tables with granular / RPC-only policies
DROP POLICY IF EXISTS v3_saas_prospects_admin ON public.saas_prospects;
CREATE POLICY v4_saas_prospects_select ON public.saas_prospects
  FOR SELECT TO authenticated
  USING (public.is_platform_admin());
CREATE POLICY v4_saas_prospects_insert ON public.saas_prospects
  FOR INSERT TO authenticated
  WITH CHECK (public.is_platform_admin());
CREATE POLICY v4_saas_prospects_update ON public.saas_prospects
  FOR UPDATE TO authenticated
  USING (public.is_platform_admin())
  WITH CHECK (public.is_platform_admin());

DROP POLICY IF EXISTS v3_saas_subscriptions_access ON public.saas_subscriptions;
CREATE POLICY v4_saas_subscriptions_select ON public.saas_subscriptions
  FOR SELECT TO authenticated
  USING (public.is_platform_admin() OR public.is_school_owner(school_id));

DROP POLICY IF EXISTS v3_saas_invoices_access ON public.saas_invoices;
CREATE POLICY v4_saas_invoices_select ON public.saas_invoices
  FOR SELECT TO authenticated
  USING (public.is_platform_admin() OR public.is_school_owner(school_id));

DROP POLICY IF EXISTS v3_saas_payments_admin ON public.saas_payments;
CREATE POLICY v4_saas_payments_select ON public.saas_payments
  FOR SELECT TO authenticated
  USING (public.is_platform_admin());


-- ---------------- MIGRATION 47 / 47: 20261201180000_cto04_invitation_send_concurrency.sql ----------------
-- CHANTIER 01 â€” CORRECTIF CTO 04
-- RÃ©servation idempotente et sÃ©rialisÃ©e des envois dâ€™invitations propriÃ©taire.
-- Ne pas appliquer sur une base distante sans autorisation CTO et instance isolÃ©e.

CREATE TABLE IF NOT EXISTS public.saas_invitation_send_reservations (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  school_id UUID NOT NULL REFERENCES public.schools(id) ON DELETE RESTRICT,
  email TEXT NOT NULL,
  send_key UUID NOT NULL DEFAULT gen_random_uuid(),
  status TEXT NOT NULL DEFAULT 'reserved' CHECK (status IN ('reserved','sent','failed')),
  reserved_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  completed_at TIMESTAMPTZ,
  error_message TEXT,
  UNIQUE (school_id, email)
);

ALTER TABLE public.saas_invitation_send_reservations ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS saas_invitation_send_reservations_select ON public.saas_invitation_send_reservations;
DROP POLICY IF EXISTS saas_invitation_send_reservations_insert ON public.saas_invitation_send_reservations;
DROP POLICY IF EXISTS saas_invitation_send_reservations_update ON public.saas_invitation_send_reservations;

CREATE POLICY saas_invitation_send_reservations_select
  FOR SELECT TO authenticated
  USING (public.is_platform_admin());
CREATE POLICY saas_invitation_send_reservations_insert
  FOR INSERT TO authenticated
  WITH CHECK (public.is_platform_admin());
CREATE POLICY saas_invitation_send_reservations_update
  FOR UPDATE TO authenticated
  USING (public.is_platform_admin())
  WITH CHECK (public.is_platform_admin());

CREATE OR REPLACE FUNCTION public.saas_reserve_invitation_send(
  p_school_id UUID,
  p_email TEXT,
  p_is_resend BOOLEAN DEFAULT FALSE
)
RETURNS JSONB
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  v_school RECORD;
  v_inv RECORD;
  v_res RECORD;
  v_email TEXT;
BEGIN
  v_email := lower(btrim(COALESCE(p_email, '')));
  IF v_email = '' THEN
    RAISE EXCEPTION 'INVALID_EMAIL';
  END IF;

  SELECT * INTO v_school FROM public.schools WHERE id = p_school_id FOR UPDATE;
  IF NOT FOUND THEN
    RAISE EXCEPTION 'SCHOOL_NOT_FOUND';
  END IF;
  IF v_school.owner_user_id IS NOT NULL THEN
    RAISE EXCEPTION 'SCHOOL_OWNER_ALREADY_ASSIGNED';
  END IF;
  IF v_school.status NOT IN ('active', 'trial') THEN
    RAISE EXCEPTION 'SCHOOL_MUST_BE_ACTIVE_OR_VALID_TRIAL';
  END IF;

  SELECT * INTO v_inv FROM public.saas_owner_invitations
  WHERE school_id = p_school_id AND email = v_email FOR UPDATE;
  IF NOT FOUND THEN
    RAISE EXCEPTION 'INVITATION_NOT_FOUND';
  END IF;
  IF v_inv.status IN ('accepted', 'revoked') THEN
    RAISE EXCEPTION 'INVITATION_TERMINAL_STATE';
  END IF;
  IF NOT p_is_resend AND v_inv.status <> 'pending' THEN
    RAISE EXCEPTION 'INVITATION_ALREADY_SENT';
  END IF;
  IF p_is_resend AND v_inv.status NOT IN ('sent', 'expired') THEN
    RAISE EXCEPTION 'INVITATION_NOT_RESENDABLE';
  END IF;

  PERFORM pg_advisory_xact_lock(hashtext('sms:invitation-send:' || p_school_id::text || ':' || v_email));

  INSERT INTO public.saas_invitation_send_reservations (school_id, email, status)
  VALUES (p_school_id, v_email, 'reserved')
  ON CONFLICT (school_id, email) DO UPDATE
  SET send_key = gen_random_uuid(),
      status = 'reserved',
      reserved_at = NOW(),
      completed_at = NULL,
      error_message = NULL
  WHERE public.saas_invitation_send_reservations.status <> 'reserved'
     OR public.saas_invitation_send_reservations.reserved_at < NOW() - INTERVAL '10 minutes'
  RETURNING * INTO v_res;

  IF NOT FOUND THEN
    RETURN jsonb_build_object(
      'send_key', NULL,
      'status', 'busy',
      'reason', 'INVITATION_SEND_IN_PROGRESS'
    );
  END IF;

  RETURN jsonb_build_object('send_key', v_res.send_key, 'status', 'reserved');
END;
$$;

CREATE OR REPLACE FUNCTION public.saas_complete_invitation_send(
  p_send_key UUID,
  p_is_resend BOOLEAN DEFAULT FALSE
)
RETURNS JSONB
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  v_res RECORD;
BEGIN
  SELECT * INTO v_res FROM public.saas_invitation_send_reservations
  WHERE send_key = p_send_key FOR UPDATE;
  IF NOT FOUND THEN
    RAISE EXCEPTION 'INVITATION_SEND_NOT_FOUND';
  END IF;
  IF v_res.status <> 'reserved' THEN
    RAISE EXCEPTION 'INVITATION_SEND_NOT_RESERVED';
  END IF;

  UPDATE public.saas_invitation_send_reservations
  SET status = 'sent',
      completed_at = NOW()
  WHERE send_key = p_send_key
  RETURNING * INTO v_res;

  UPDATE public.saas_owner_invitations
  SET status = 'sent',
      sent_at = NOW(),
      expires_at = NOW() + INTERVAL '7 days',
      resend_count = resend_count + CASE WHEN p_is_resend THEN 1 ELSE 0 END
  WHERE school_id = v_res.school_id AND email = v_res.email;

  INSERT INTO public.audit_logs (
    domain, school_id, actor_user_id, action_code, entity_type, entity_id, metadata
  )
  VALUES (
    'saas', v_res.school_id, NULL, 'SAAS_OWNER_INVITATION_SEND_COMPLETED',
    'saas_invitation_send_reservation', v_res.id::text,
    jsonb_build_object('send_key', p_send_key, 'is_resend', p_is_resend, 'result', 'success')
  );

  RETURN jsonb_build_object('send_key', p_send_key, 'status', 'sent');
END;
$$;

CREATE OR REPLACE FUNCTION public.saas_release_invitation_send(
  p_send_key UUID,
  p_error TEXT DEFAULT NULL
)
RETURNS JSONB
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  v_res RECORD;
BEGIN
  SELECT * INTO v_res FROM public.saas_invitation_send_reservations
  WHERE send_key = p_send_key FOR UPDATE;
  IF NOT FOUND THEN
    RAISE EXCEPTION 'INVITATION_SEND_NOT_FOUND';
  END IF;
  IF v_res.status <> 'reserved' THEN
    RAISE EXCEPTION 'INVITATION_SEND_NOT_RESERVED';
  END IF;

  UPDATE public.saas_invitation_send_reservations
  SET status = 'failed',
      completed_at = NOW(),
      error_message = COALESCE(p_error, 'INVITATION_EMAIL_FAILED')
  WHERE send_key = p_send_key
  RETURNING * INTO v_res;

  INSERT INTO public.audit_logs (
    domain, school_id, actor_user_id, action_code, entity_type, entity_id, metadata
  )
  VALUES (
    'saas', v_res.school_id, NULL, 'SAAS_OWNER_INVITATION_SEND_RELEASED',
    'saas_invitation_send_reservation', v_res.id::text,
    jsonb_build_object('send_key', p_send_key, 'error', p_error, 'result', 'failure')
  );

  RETURN jsonb_build_object('send_key', p_send_key, 'status', 'failed');
END;
$$;

GRANT EXECUTE ON FUNCTION public.saas_reserve_invitation_send(UUID, TEXT, BOOLEAN) TO authenticated;
GRANT EXECUTE ON FUNCTION public.saas_complete_invitation_send(UUID, BOOLEAN) TO authenticated;
GRANT EXECUTE ON FUNCTION public.saas_release_invitation_send(UUID, TEXT) TO authenticated;



