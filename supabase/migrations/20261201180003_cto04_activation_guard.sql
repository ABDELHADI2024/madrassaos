-- CHANTIER 01 — CORRECTIF CTO 04
-- Patch 4/15 : activation-trial-unassigned-record.sql
-- Trigger tg_guard_school_activation : école créée inactiver, activation uniquement via abonnement valide + convention + facture payée.

CREATE OR REPLACE FUNCTION public.tg_guard_school_activation()
 RETURNS trigger
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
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
    IF v_sub.agreement_id IS NOT NULL THEN
      IF v_agr.school_id IS DISTINCT FROM NEW.id OR v_agr.plan_id IS DISTINCT FROM v_sub.plan_id OR NOT ((ARRAY['M01','M02']::TEXT[] || v_agr.included_modules || v_agr.optional_modules) @> NEW.enabled_modules) THEN
        RAISE EXCEPTION 'SCHOOL_AGREEMENT_MISMATCH';
      END IF;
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
$function$
;
