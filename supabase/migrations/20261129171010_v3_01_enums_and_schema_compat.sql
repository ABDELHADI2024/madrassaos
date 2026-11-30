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
