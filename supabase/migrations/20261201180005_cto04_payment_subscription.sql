-- CHANTIER 01 — CORRECTIF CTO 04
-- Patch 6/15 : payment-subscription-missing-column.sql
-- RPC saas_record_payment : idempotence, empreinte, anti-surpaiement, contrôle is_platform_admin.

CREATE OR REPLACE FUNCTION public.saas_record_payment(p_invoice_id uuid, p_amount_cents integer, p_currency_code character, p_method payment_method, p_reference text, p_idempotency_key text)
 RETURNS jsonb
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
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
       SET status = 'active'::public.subscription_status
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
$function$
;
