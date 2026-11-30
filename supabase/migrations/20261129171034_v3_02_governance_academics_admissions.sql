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
  ('owner', '/school/dashboard', 'Propriétaire / Fondateur', true),
  ('director', '/school/dashboard', 'Directeur Général', true),
  ('pedagogic_director', '/school/academics', 'Directeur Pédagogique', false),
  ('school_admin', '/school/workspace', 'Administration & Secrétariat', false),
  ('finance', '/school/finance', 'Direction Financière / Économat', true),
  ('teacher', '/portal/teacher', 'Enseignant', false),
  ('parent', '/portal/parent', 'Parent / Tuteur', false),
  ('student', '/portal/student', 'Élève', false)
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
