-- Migration: SMS finance reversal & cancel (tour 8)
-- Appliquee en DEV le 2026-12-02 (name: sms_finance_reversal_cancel)
-- Restoration from live DEV schema via pg_get_functiondef.

CREATE OR REPLACE FUNCTION public.sms_reverse_school_payment(p_school_id uuid, p_year_id uuid, p_payment_id uuid, p_reason text)
 RETURNS uuid
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO ''
AS $function$
DECLARE
  pay public.school_payments%rowtype;
  inv public.school_invoices%rowtype;
  new_status public.invoice_status;
BEGIN
  IF auth.uid() IS NULL
     OR NOT public.v4_has_role(p_school_id, ARRAY['owner','director','finance','school_admin'])
     OR NOT public.v4_module_enabled(p_school_id, 'M05') THEN
    RAISE EXCEPTION 'Reversal access denied' USING ERRCODE = '42501';
  END IF;
  IF p_reason IS NULL OR length(btrim(p_reason)) = 0 THEN
    RAISE EXCEPTION 'Reversal reason required' USING ERRCODE = '22023';
  END IF;

  SELECT * INTO pay FROM public.school_payments
   WHERE id = p_payment_id AND school_id = p_school_id FOR UPDATE;
  IF NOT FOUND THEN RAISE EXCEPTION 'Payment unavailable' USING ERRCODE = 'P0002'; END IF;
  IF pay.status = 'reversed' THEN RETURN pay.id; END IF;

  SELECT * INTO inv FROM public.school_invoices
   WHERE id = pay.invoice_id AND school_id = p_school_id AND academic_year_id = p_year_id FOR UPDATE;
  IF NOT FOUND THEN RAISE EXCEPTION 'Invoice unavailable' USING ERRCODE = 'P0002'; END IF;

  UPDATE public.school_payments
     SET status = 'reversed'
   WHERE id = pay.id;

  UPDATE public.school_invoices
     SET paid_cents = inv.paid_cents - pay.amount_cents,
         status = CASE
           WHEN inv.paid_cents - pay.amount_cents <= 0 THEN 'issued'::public.invoice_status
           ELSE 'partial'::public.invoice_status
         END
   WHERE id = inv.id;
  IF NOT FOUND THEN RAISE EXCEPTION 'Invoice update denied' USING ERRCODE = '42501'; END IF;

  INSERT INTO public.audit_logs (actor_user_id, school_id, action_code, entity_type, entity_id, metadata)
  VALUES (auth.uid(), p_school_id, 'SCHOOL_PAYMENT_REVERSED', 'school_payments', pay.id,
          jsonb_build_object('amount_cents', pay.amount_cents, 'invoice', inv.invoice_number, 'reason', p_reason));

  RETURN pay.id;
END;
$function$;

CREATE OR REPLACE FUNCTION public.sms_cancel_school_invoice(p_school_id uuid, p_year_id uuid, p_invoice_id uuid, p_reason text)
 RETURNS uuid
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO ''
AS $function$
DECLARE
  inv public.school_invoices%rowtype;
BEGIN
  IF auth.uid() IS NULL
     OR NOT public.v4_has_role(p_school_id, ARRAY['owner','director','finance','school_admin'])
     OR NOT public.v4_module_enabled(p_school_id, 'M05') THEN
    RAISE EXCEPTION 'Cancel access denied' USING ERRCODE = '42501';
  END IF;
  IF p_reason IS NULL OR length(btrim(p_reason)) = 0 THEN
    RAISE EXCEPTION 'Cancel reason required' USING ERRCODE = '22023';
  END IF;

  SELECT * INTO inv FROM public.school_invoices
   WHERE id = p_invoice_id AND school_id = p_school_id AND academic_year_id = p_year_id FOR UPDATE;
  IF NOT FOUND THEN RAISE EXCEPTION 'Invoice unavailable' USING ERRCODE = 'P0002'; END IF;
  IF inv.status = 'cancelled' THEN RETURN inv.id; END IF;
  IF inv.paid_cents > 0 THEN
    RAISE EXCEPTION 'INVOICE_HAS_PAYMENTS' USING ERRCODE = '22023';
  END IF;

  UPDATE public.school_invoices SET status = 'cancelled' WHERE id = inv.id;

  INSERT INTO public.audit_logs (actor_user_id, school_id, action_code, entity_type, entity_id, metadata)
  VALUES (auth.uid(), p_school_id, 'SCHOOL_INVOICE_CANCELLED', 'school_invoices', inv.id,
          jsonb_build_object('invoice_number', inv.invoice_number, 'reason', p_reason));

  RETURN inv.id;
END;
$function$;
