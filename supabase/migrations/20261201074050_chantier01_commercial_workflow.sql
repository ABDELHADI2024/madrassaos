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
  VALUES (NEW.id, 'owner', 'system', '/school/dashboard', 'Propriétaire / Fondateur', TRUE)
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
    (NEW.id, 'owner', 'system', '/school/dashboard', 'Propriétaire / Fondateur', TRUE),
    (NEW.id, 'director', 'system', '/school/dashboard', 'Directeur Général', TRUE),
    (NEW.id, 'pedagogic_director', 'system', '/school/academics', 'Directeur Pédagogique', FALSE),
    (NEW.id, 'school_admin', 'system', '/school/workspace', 'Administration & Secrétariat', FALSE),
    (NEW.id, 'finance', 'system', '/school/finance', 'Direction Financière / Économat', TRUE),
    (NEW.id, 'teacher', 'system', '/portal/teacher', 'Enseignant', FALSE),
    (NEW.id, 'parent', 'system', '/portal/parent', 'Parent / Tuteur', FALSE),
    (NEW.id, 'student', 'system', '/portal/student', 'Élève', FALSE)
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
  ('owner', '/school/dashboard', 'Propriétaire / Fondateur', TRUE),
  ('director', '/school/dashboard', 'Directeur Général', TRUE),
  ('pedagogic_director', '/school/academics', 'Directeur Pédagogique', FALSE),
  ('school_admin', '/school/workspace', 'Administration & Secrétariat', FALSE),
  ('finance', '/school/finance', 'Direction Financière / Économat', TRUE),
  ('teacher', '/portal/teacher', 'Enseignant', FALSE),
  ('parent', '/portal/parent', 'Parent / Tuteur', FALSE),
  ('student', '/portal/student', 'Élève', FALSE)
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
