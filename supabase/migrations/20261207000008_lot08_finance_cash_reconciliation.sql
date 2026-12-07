-- LOT-08: Finance scolaire, tarification, facturation, paiements atomiques, caisse, dépenses et sécurité RBAC

-- 1. Extend invoice_status enum to support 'overdue'
ALTER TYPE public.invoice_status ADD VALUE IF NOT EXISTS 'overdue';

-- 2. Extend school_invoices for labels, schedules, credit notes, cancellation & idempotency
ALTER TABLE public.school_invoices
  ADD COLUMN IF NOT EXISTS label TEXT,
  ADD COLUMN IF NOT EXISTS fee_schedule_id UUID REFERENCES public.school_fee_schedules(id) ON DELETE SET NULL,
  ADD COLUMN IF NOT EXISTS installment_no INTEGER,
  ADD COLUMN IF NOT EXISTS credit_cents INTEGER NOT NULL DEFAULT 0 CHECK (credit_cents >= 0),
  ADD COLUMN IF NOT EXISTS credit_note_number TEXT,
  ADD COLUMN IF NOT EXISTS cancelled_reason TEXT,
  ADD COLUMN IF NOT EXISTS cancelled_by UUID REFERENCES public.profiles(id),
  ADD COLUMN IF NOT EXISTS cancelled_at TIMESTAMPTZ,
  ADD COLUMN IF NOT EXISTS idempotency_key TEXT;

DROP INDEX IF EXISTS public.idx_school_invoices_schedule_installment;
CREATE UNIQUE INDEX IF NOT EXISTS idx_school_invoices_schedule_student_installment
  ON public.school_invoices (school_id, fee_schedule_id, student_id, installment_no)
  WHERE fee_schedule_id IS NOT NULL;

DROP INDEX IF EXISTS public.idx_school_invoices_credit_note_number;
CREATE UNIQUE INDEX IF NOT EXISTS idx_school_invoices_school_credit_note_number
  ON public.school_invoices (school_id, credit_note_number)
  WHERE credit_note_number IS NOT NULL;

CREATE UNIQUE INDEX IF NOT EXISTS idx_school_invoices_school_idempotency
  ON public.school_invoices (school_id, idempotency_key)
  WHERE idempotency_key IS NOT NULL;

-- 3. Per-school credit note counter (not exposed via Data API)
CREATE TABLE IF NOT EXISTS public.school_credit_counters (
  school_id UUID PRIMARY KEY REFERENCES public.schools(id) ON DELETE CASCADE,
  last_number BIGINT NOT NULL DEFAULT 0 CHECK (last_number >= 0)
);
ALTER TABLE public.school_credit_counters ENABLE ROW LEVEL SECURITY;
REVOKE ALL ON TABLE public.school_credit_counters FROM public, anon, authenticated;

-- 4. Cash registers & expenses alignment
ALTER TABLE public.school_cash_registers
  ADD COLUMN IF NOT EXISTS created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  ADD COLUMN IF NOT EXISTS theoretical_balance_cents INTEGER,
  ADD COLUMN IF NOT EXISTS declared_balance_cents INTEGER,
  ADD COLUMN IF NOT EXISTS discrepancy_cents INTEGER;

CREATE UNIQUE INDEX IF NOT EXISTS idx_school_cash_registers_one_open
  ON public.school_cash_registers (school_id)
  WHERE status = 'open';

ALTER TABLE public.school_expenses
  ADD COLUMN IF NOT EXISTS academic_year_id UUID REFERENCES public.academic_years(id) ON DELETE SET NULL,
  ADD COLUMN IF NOT EXISTS cash_register_id UUID REFERENCES public.school_cash_registers(id) ON DELETE RESTRICT,
  ADD COLUMN IF NOT EXISTS paid_by UUID REFERENCES public.profiles(id),
  ADD COLUMN IF NOT EXISTS paid_at TIMESTAMPTZ,
  ADD COLUMN IF NOT EXISTS rejection_reason TEXT;

-- 5. RLS hardening for school_expenses, school_fee_schedules, school_scholarships
DO $$
DECLARE p RECORD;
BEGIN
  FOR p IN
    SELECT schemaname, tablename, policyname
      FROM pg_policies
     WHERE schemaname = 'public'
       AND tablename IN ('school_expenses', 'school_fee_schedules', 'school_scholarships')
  LOOP
    EXECUTE format('DROP POLICY %I ON %I.%I', p.policyname, p.schemaname, p.tablename);
  END LOOP;
END $$;

CREATE POLICY school_fee_schedules_select_scoped
  ON public.school_fee_schedules FOR SELECT TO authenticated
  USING (
    public.v4_module_enabled(school_id, 'M05')
    AND public.v4_has_role(school_id, array['owner','director','finance','school_admin','secretary'])
  );

CREATE POLICY school_fee_schedules_write_scoped
  ON public.school_fee_schedules FOR ALL TO authenticated
  USING (
    public.v4_module_enabled(school_id, 'M05')
    AND public.v4_has_role(school_id, array['owner','director','finance','school_admin'])
  )
  WITH CHECK (
    public.v4_module_enabled(school_id, 'M05')
    AND public.v4_has_role(school_id, array['owner','director','finance','school_admin'])
  );

CREATE POLICY school_scholarships_select_scoped
  ON public.school_scholarships FOR SELECT TO authenticated
  USING (
    public.v4_module_enabled(school_id, 'M05')
    AND (
      public.v4_has_role(school_id, array['owner','director','finance','school_admin'])
      OR public.is_parent_of_student(student_id)
      OR public.is_student_self(student_id)
    )
  );

CREATE POLICY school_scholarships_write_scoped
  ON public.school_scholarships FOR ALL TO authenticated
  USING (
    public.v4_module_enabled(school_id, 'M05')
    AND public.v4_has_role(school_id, array['owner','director','finance','school_admin'])
  )
  WITH CHECK (
    public.v4_module_enabled(school_id, 'M05')
    AND public.v4_has_role(school_id, array['owner','director','finance','school_admin'])
  );

CREATE POLICY school_expenses_select_scoped
  ON public.school_expenses FOR SELECT TO authenticated
  USING (
    public.v4_module_enabled(school_id, 'M05')
    AND public.v4_has_role(school_id, array['owner','director','finance','school_admin'])
  );

-- 6. Remove ambiguous RPC overloads before creating canonical signatures
DROP FUNCTION IF EXISTS public.sms_record_school_payment(uuid, uuid, uuid, integer, public.payment_method, text, text);
DROP FUNCTION IF EXISTS public.sms_create_school_invoice(uuid, uuid, uuid, integer, date);
DROP FUNCTION IF EXISTS public.sms_create_school_invoice(uuid, uuid, uuid, integer, date, text);

-- 7. Trigger: allow payment reversal on closed register without mutating register or amount
CREATE OR REPLACE FUNCTION public.sms_prevent_payment_on_closed_register()
RETURNS TRIGGER
LANGUAGE plpgsql
SECURITY INVOKER
SET search_path = ''
AS $$
BEGIN
  IF TG_OP = 'UPDATE'
     AND OLD.status = 'recorded'
     AND NEW.status = 'reversed'
     AND NEW.amount_cents = OLD.amount_cents
     AND NEW.method = OLD.method
     AND NEW.cash_register_id IS NOT DISTINCT FROM OLD.cash_register_id
     AND NEW.invoice_id = OLD.invoice_id
     AND NEW.school_id = OLD.school_id THEN
    RETURN NEW;
  END IF;

  IF NEW.cash_register_id IS NOT NULL THEN
    IF NOT EXISTS (
      SELECT 1 FROM public.school_cash_registers r
      WHERE r.id = NEW.cash_register_id AND r.school_id = NEW.school_id AND r.status = 'open'
    ) THEN
      RAISE EXCEPTION 'Cash register is not open or belongs to another school' USING ERRCODE = '22023';
    END IF;
  END IF;

  IF NEW.method = 'cash' AND NEW.cash_register_id IS NULL THEN
    RAISE EXCEPTION 'Cash payment requires an open cash register' USING ERRCODE = '22023';
  END IF;

  RETURN NEW;
END;
$$;

-- 8. Canonical sms_create_school_invoice (7 params with defaults, no overload ambiguity)
CREATE OR REPLACE FUNCTION public.sms_create_school_invoice(
  p_school_id UUID,
  p_student_id UUID,
  p_academic_year_id UUID,
  p_amount_cents INTEGER,
  p_due_date DATE,
  p_label TEXT DEFAULT NULL,
  p_idempotency_key TEXT DEFAULT NULL
) RETURNS UUID
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = ''
AS $$
DECLARE
  v_existing_max BIGINT;
  v_next BIGINT;
  v_invoice_id UUID;
  v_invoice_number TEXT;
  v_clean_key TEXT := NULLIF(pg_catalog.btrim(p_idempotency_key), '');
BEGIN
  IF auth.uid() IS NULL
     OR NOT public.v4_has_role(p_school_id, array['owner','director','finance','school_admin'])
     OR NOT public.v4_module_enabled(p_school_id, 'M05') THEN
    RAISE EXCEPTION 'Invoice access denied' USING ERRCODE = '42501';
  END IF;

  IF p_school_id IS NULL OR p_student_id IS NULL OR p_academic_year_id IS NULL
     OR p_amount_cents IS NULL OR p_amount_cents <= 0 OR p_due_date IS NULL THEN
    RAISE EXCEPTION 'Invalid invoice data' USING ERRCODE = '22023';
  END IF;

  IF v_clean_key IS NOT NULL THEN
    PERFORM pg_catalog.pg_advisory_xact_lock(
      pg_catalog.hashtextextended(p_school_id::text || ':inv:' || v_clean_key, 0)
    );
    SELECT id INTO v_invoice_id
      FROM public.school_invoices
     WHERE school_id = p_school_id AND idempotency_key = v_clean_key;
    IF FOUND THEN
      RETURN v_invoice_id;
    END IF;
  END IF;

  IF NOT EXISTS (
    SELECT 1 FROM public.students s
     WHERE s.id = p_student_id AND s.school_id = p_school_id
  ) THEN
    RAISE EXCEPTION 'Student does not belong to the school' USING ERRCODE = '22023';
  END IF;

  IF NOT EXISTS (
    SELECT 1 FROM public.academic_years ay
     WHERE ay.id = p_academic_year_id AND ay.school_id = p_school_id
  ) THEN
    RAISE EXCEPTION 'Academic year does not belong to the school' USING ERRCODE = '22023';
  END IF;

  SELECT COALESCE(MAX(substring(i.invoice_number FROM '([0-9]+)$')::BIGINT), 0)
    INTO v_existing_max
    FROM public.school_invoices i
   WHERE i.school_id = p_school_id
     AND i.invoice_number ~ '-[0-9]+$';

  INSERT INTO public.school_invoice_counters AS c (school_id, last_number)
  VALUES (p_school_id, v_existing_max + 1)
  ON CONFLICT (school_id) DO UPDATE
     SET last_number = GREATEST(c.last_number, v_existing_max) + 1
  RETURNING last_number INTO v_next;

  v_invoice_number :=
    'INV-' || pg_catalog.upper(pg_catalog.substr(p_school_id::text, 1, 8))
    || '-' || pg_catalog.lpad(v_next::text, 6, '0');

  INSERT INTO public.school_invoices
    (school_id, academic_year_id, student_id, invoice_number, due_date, total_cents, paid_cents, status, label, idempotency_key)
  VALUES
    (p_school_id, p_academic_year_id, p_student_id, v_invoice_number, p_due_date, p_amount_cents, 0, 'issued', NULLIF(pg_catalog.btrim(p_label), ''), v_clean_key)
  RETURNING id INTO v_invoice_id;

  RETURN v_invoice_id;
END;
$$;
REVOKE ALL ON FUNCTION public.sms_create_school_invoice(uuid,uuid,uuid,integer,date,text,text) FROM public, anon;
GRANT EXECUTE ON FUNCTION public.sms_create_school_invoice(uuid,uuid,uuid,integer,date,text,text) TO authenticated, service_role;

-- 9. Generate schedule installments for a student (exact integer split + scholarship + per-student uniqueness)
CREATE OR REPLACE FUNCTION public.sms_generate_schedule_invoices(
  p_school_id UUID,
  p_fee_schedule_id UUID,
  p_student_id UUID,
  p_first_due_date DATE
) RETURNS INTEGER
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = ''
AS $$
DECLARE
  v_sched public.school_fee_schedules%rowtype;
  v_net_cents INTEGER;
  v_discount_pct NUMERIC(5,2);
  v_discount_cents INTEGER;
  v_base INTEGER;
  v_rem INTEGER;
  v_amt INTEGER;
  v_i INTEGER;
  v_due DATE;
  v_existing_max BIGINT;
  v_next BIGINT;
  v_inv_num TEXT;
  v_created INTEGER := 0;
BEGIN
  IF auth.uid() IS NULL
     OR NOT public.v4_has_role(p_school_id, array['owner','director','finance','school_admin'])
     OR NOT public.v4_module_enabled(p_school_id, 'M05') THEN
    RAISE EXCEPTION 'Schedule invoice access denied' USING ERRCODE = '42501';
  END IF;

  SELECT * INTO v_sched
    FROM public.school_fee_schedules
   WHERE id = p_fee_schedule_id AND school_id = p_school_id;
  IF NOT FOUND THEN
    RAISE EXCEPTION 'Fee schedule not found' USING ERRCODE = 'P0002';
  END IF;

  IF NOT EXISTS (
    SELECT 1 FROM public.students WHERE id = p_student_id AND school_id = p_school_id
  ) THEN
    RAISE EXCEPTION 'Student does not belong to the school' USING ERRCODE = '22023';
  END IF;

  v_net_cents := v_sched.amount_cents;

  SELECT discount_percent, discount_cents
    INTO v_discount_pct, v_discount_cents
    FROM public.school_scholarships
   WHERE school_id = p_school_id
     AND student_id = p_student_id
     AND academic_year_id = v_sched.academic_year_id
   ORDER BY created_at DESC
   LIMIT 1;

  IF v_discount_pct IS NOT NULL THEN
    v_net_cents := GREATEST(0, v_net_cents - ROUND((v_net_cents::NUMERIC * v_discount_pct) / 100.0)::INTEGER);
  ELSIF v_discount_cents IS NOT NULL THEN
    v_net_cents := GREATEST(0, v_net_cents - v_discount_cents);
  END IF;

  IF v_net_cents <= 0 THEN
    RETURN 0;
  END IF;

  v_base := v_net_cents / v_sched.installments_count;
  v_rem := v_net_cents - (v_base * v_sched.installments_count);

  FOR v_i IN 1..v_sched.installments_count LOOP
    IF EXISTS (
      SELECT 1 FROM public.school_invoices
       WHERE school_id = p_school_id
         AND fee_schedule_id = p_fee_schedule_id
         AND student_id = p_student_id
         AND installment_no = v_i
    ) THEN
      CONTINUE;
    END IF;

    v_amt := CASE WHEN v_i = v_sched.installments_count THEN v_base + v_rem ELSE v_base END;
    IF v_amt <= 0 THEN
      CONTINUE;
    END IF;

    v_due := (p_first_due_date + ((v_i - 1) || ' months')::INTERVAL)::DATE;

    SELECT COALESCE(MAX(substring(i.invoice_number FROM '([0-9]+)$')::BIGINT), 0)
      INTO v_existing_max
      FROM public.school_invoices i
     WHERE i.school_id = p_school_id
       AND i.invoice_number ~ '-[0-9]+$';

    INSERT INTO public.school_invoice_counters AS c (school_id, last_number)
    VALUES (p_school_id, v_existing_max + 1)
    ON CONFLICT (school_id) DO UPDATE
       SET last_number = GREATEST(c.last_number, v_existing_max) + 1
    RETURNING last_number INTO v_next;

    v_inv_num :=
      'INV-' || pg_catalog.upper(pg_catalog.substr(p_school_id::text, 1, 8))
      || '-' || pg_catalog.lpad(v_next::text, 6, '0');

    INSERT INTO public.school_invoices
      (school_id, academic_year_id, student_id, invoice_number, due_date, total_cents, paid_cents, status, label, fee_schedule_id, installment_no)
    VALUES
      (p_school_id, v_sched.academic_year_id, p_student_id, v_inv_num, v_due, v_amt, 0, 'issued',
       v_sched.label || ' (' || v_i || '/' || v_sched.installments_count || ')', p_fee_schedule_id, v_i);

    v_created := v_created + 1;
  END LOOP;

  RETURN v_created;
END;
$$;
REVOKE ALL ON FUNCTION public.sms_generate_schedule_invoices(uuid,uuid,uuid,date) FROM public, anon;
GRANT EXECUTE ON FUNCTION public.sms_generate_schedule_invoices(uuid,uuid,uuid,date) TO authenticated, service_role;

-- 10. Cancel invoice & Credit note RPCs (per-school counter + audit)
CREATE OR REPLACE FUNCTION public.sms_cancel_school_invoice(
  p_school_id UUID,
  p_invoice_id UUID,
  p_reason TEXT
) RETURNS UUID
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = ''
AS $$
DECLARE
  v_inv public.school_invoices%rowtype;
BEGIN
  IF auth.uid() IS NULL
     OR NOT public.v4_has_role(p_school_id, array['owner','director','finance','school_admin'])
     OR NOT public.v4_module_enabled(p_school_id, 'M05') THEN
    RAISE EXCEPTION 'Invoice cancel denied' USING ERRCODE = '42501';
  END IF;

  IF p_reason IS NULL OR pg_catalog.length(pg_catalog.btrim(p_reason)) < 3 THEN
    RAISE EXCEPTION 'Cancellation reason required' USING ERRCODE = '22023';
  END IF;

  SELECT * INTO v_inv
    FROM public.school_invoices
   WHERE id = p_invoice_id AND school_id = p_school_id
   FOR UPDATE;
  IF NOT FOUND THEN
    RAISE EXCEPTION 'Invoice not found' USING ERRCODE = 'P0002';
  END IF;

  IF v_inv.status = 'cancelled' THEN
    RETURN v_inv.id;
  END IF;

  IF v_inv.paid_cents > 0 THEN
    RAISE EXCEPTION 'Cannot cancel an invoice with recorded payments' USING ERRCODE = '22023';
  END IF;

  UPDATE public.school_invoices
     SET status = 'cancelled',
         cancelled_reason = pg_catalog.btrim(p_reason),
         cancelled_by = auth.uid(),
         cancelled_at = pg_catalog.now()
   WHERE id = v_inv.id AND school_id = p_school_id;

  INSERT INTO public.audit_logs (domain, school_id, actor_user_id, action_code, entity_type, entity_id, metadata)
  VALUES ('school', p_school_id, auth.uid(), 'INVOICE_CANCELLED', 'school_invoice', v_inv.id::text,
          jsonb_build_object('invoice_number', v_inv.invoice_number, 'reason', pg_catalog.btrim(p_reason)));

  RETURN v_inv.id;
END;
$$;
REVOKE ALL ON FUNCTION public.sms_cancel_school_invoice(uuid,uuid,text) FROM public, anon;
GRANT EXECUTE ON FUNCTION public.sms_cancel_school_invoice(uuid,uuid,text) TO authenticated, service_role;

CREATE OR REPLACE FUNCTION public.sms_create_school_credit_note(
  p_school_id UUID,
  p_invoice_id UUID,
  p_amount_cents INTEGER,
  p_reason TEXT,
  p_idempotency_key TEXT
) RETURNS TEXT
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = ''
AS $$
DECLARE
  v_inv public.school_invoices%rowtype;
  v_next BIGINT;
  v_cr_num TEXT;
  v_remaining_creditable INTEGER;
BEGIN
  IF auth.uid() IS NULL
     OR NOT public.v4_has_role(p_school_id, array['owner','director','finance','school_admin'])
     OR NOT public.v4_module_enabled(p_school_id, 'M05') THEN
    RAISE EXCEPTION 'Credit note denied' USING ERRCODE = '42501';
  END IF;

  IF p_amount_cents IS NULL OR p_amount_cents <= 0
     OR p_reason IS NULL OR pg_catalog.length(pg_catalog.btrim(p_reason)) < 3
     OR p_idempotency_key IS NULL OR pg_catalog.length(pg_catalog.btrim(p_idempotency_key)) = 0 THEN
    RAISE EXCEPTION 'Invalid credit note parameters' USING ERRCODE = '22023';
  END IF;

  PERFORM pg_catalog.pg_advisory_xact_lock(
    pg_catalog.hashtextextended(p_school_id::text || ':cr:' || p_idempotency_key, 0)
  );

  SELECT * INTO v_inv
    FROM public.school_invoices
   WHERE id = p_invoice_id AND school_id = p_school_id
   FOR UPDATE;
  IF NOT FOUND THEN
    RAISE EXCEPTION 'Invoice not found' USING ERRCODE = 'P0002';
  END IF;

  IF v_inv.credit_note_number IS NOT NULL THEN
    RETURN v_inv.credit_note_number;
  END IF;

  IF v_inv.status = 'cancelled' THEN
    RAISE EXCEPTION 'Cannot issue credit note on cancelled invoice' USING ERRCODE = '22023';
  END IF;

  v_remaining_creditable := v_inv.total_cents - v_inv.paid_cents - v_inv.credit_cents;
  IF p_amount_cents > v_remaining_creditable THEN
    RAISE EXCEPTION 'Credit note exceeds remaining unpaid balance' USING ERRCODE = '22023';
  END IF;

  INSERT INTO public.school_credit_counters AS c (school_id, last_number)
  VALUES (p_school_id, 1)
  ON CONFLICT (school_id) DO UPDATE
     SET last_number = c.last_number + 1
  RETURNING last_number INTO v_next;

  v_cr_num :=
    'CR-' || pg_catalog.upper(pg_catalog.substr(p_school_id::text, 1, 8))
    || '-' || to_char(pg_catalog.now(), 'YYYY')
    || '-' || pg_catalog.lpad(v_next::text, 4, '0');

  UPDATE public.school_invoices
     SET credit_cents = v_inv.credit_cents + p_amount_cents,
         credit_note_number = v_cr_num,
         status = CASE
           WHEN v_inv.paid_cents >= (v_inv.total_cents - (v_inv.credit_cents + p_amount_cents)) THEN 'paid'::public.invoice_status
           ELSE v_inv.status
         END
   WHERE id = v_inv.id AND school_id = p_school_id;

  INSERT INTO public.audit_logs (domain, school_id, actor_user_id, action_code, entity_type, entity_id, metadata)
  VALUES ('school', p_school_id, auth.uid(), 'CREDIT_NOTE_ISSUED', 'school_invoice', v_inv.id::text,
          jsonb_build_object('credit_note_number', v_cr_num, 'amount_cents', p_amount_cents, 'reason', pg_catalog.btrim(p_reason)));

  RETURN v_cr_num;
END;
$$;
REVOKE ALL ON FUNCTION public.sms_create_school_credit_note(uuid,uuid,integer,text,text) FROM public, anon;
GRANT EXECUTE ON FUNCTION public.sms_create_school_credit_note(uuid,uuid,integer,text,text) TO authenticated, service_role;

-- 11. Mark overdue invoices
CREATE OR REPLACE FUNCTION public.sms_mark_overdue_school_invoices(
  p_school_id UUID,
  p_as_of DATE DEFAULT CURRENT_DATE
) RETURNS INTEGER
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = ''
AS $$
DECLARE
  v_count INTEGER := 0;
BEGIN
  IF auth.uid() IS NULL
     OR NOT public.v4_has_role(p_school_id, array['owner','director','finance','school_admin','secretary'])
     OR NOT public.v4_module_enabled(p_school_id, 'M05') THEN
    RAISE EXCEPTION 'Overdue check denied' USING ERRCODE = '42501';
  END IF;

  UPDATE public.school_invoices
     SET status = 'overdue'::public.invoice_status
   WHERE school_id = p_school_id
     AND status::text IN ('issued', 'partial')
     AND due_date < p_as_of
     AND (total_cents - credit_cents - paid_cents) > 0;

  GET DIAGNOSTICS v_count = ROW_COUNT;
  RETURN v_count;
END;
$$;
REVOKE ALL ON FUNCTION public.sms_mark_overdue_school_invoices(uuid,date) FROM public, anon;
GRANT EXECUTE ON FUNCTION public.sms_mark_overdue_school_invoices(uuid,date) TO authenticated, service_role;

-- 12. Canonical atomic sms_record_school_payment (consistent lock order, overdue allowed, credit_cents respected)
CREATE OR REPLACE FUNCTION public.sms_record_school_payment(
  p_school_id UUID,
  p_year_id UUID,
  p_invoice_id UUID,
  p_amount INTEGER,
  p_method public.payment_method,
  p_reference TEXT,
  p_key TEXT,
  p_cash_register_id UUID DEFAULT NULL
) RETURNS UUID
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = ''
AS $$
DECLARE
  inv public.school_invoices%rowtype;
  existing public.school_payments%rowtype;
  payment_id UUID;
  v_register_school UUID;
  v_net_total INTEGER;
BEGIN
  IF auth.uid() IS NULL
     OR NOT public.v4_has_role(p_school_id, array['owner','director','finance','school_admin'])
     OR NOT public.v4_module_enabled(p_school_id, 'M05') THEN
    RAISE EXCEPTION 'Payment access denied' USING ERRCODE = '42501';
  END IF;

  IF p_amount IS NULL OR p_amount <= 0
     OR p_method IS NULL
     OR p_key IS NULL
     OR pg_catalog.length(pg_catalog.btrim(p_key)) = 0
     OR pg_catalog.length(p_key) > 200 THEN
    RAISE EXCEPTION 'Invalid payment' USING ERRCODE = '22023';
  END IF;

  PERFORM pg_catalog.pg_advisory_xact_lock(
    pg_catalog.hashtextextended(p_school_id::text || ':' || p_key, 0)
  );

  -- Idempotency replay check first
  SELECT * INTO existing
    FROM public.school_payments
   WHERE school_id = p_school_id
     AND idempotency_key = p_key;
  IF FOUND THEN
    IF existing.invoice_id IS DISTINCT FROM p_invoice_id
       OR existing.amount_cents IS DISTINCT FROM p_amount
       OR existing.method IS DISTINCT FROM p_method
       OR existing.reference IS DISTINCT FROM p_reference
       OR existing.cash_register_id IS DISTINCT FROM p_cash_register_id
       OR existing.status <> 'recorded' THEN
      RAISE EXCEPTION 'Idempotency conflict' USING ERRCODE = '23505';
    END IF;
    RETURN existing.id;
  END IF;

  -- Lock cash register first if cash payment (consistent lock order with close_cash_register)
  IF p_method = 'cash' THEN
    IF p_cash_register_id IS NULL THEN
      RAISE EXCEPTION 'Cash payment requires an open cash register' USING ERRCODE = '22023';
    END IF;
    SELECT school_id INTO v_register_school
      FROM public.school_cash_registers
     WHERE id = p_cash_register_id AND status = 'open'
     FOR UPDATE;
    IF v_register_school IS NULL OR v_register_school <> p_school_id THEN
      RAISE EXCEPTION 'Cash register not open or belongs to another school' USING ERRCODE = '22023';
    END IF;
  END IF;

  SELECT * INTO inv
    FROM public.school_invoices
   WHERE id = p_invoice_id
     AND school_id = p_school_id
     AND academic_year_id = p_year_id
   FOR UPDATE;
  IF NOT FOUND THEN
    RAISE EXCEPTION 'Invoice unavailable' USING ERRCODE = 'P0002';
  END IF;

  IF inv.status = 'cancelled' THEN
    RAISE EXCEPTION 'Invoice cancelled' USING ERRCODE = '22023';
  END IF;

  v_net_total := GREATEST(0, inv.total_cents - COALESCE(inv.credit_cents, 0));
  IF inv.status::text NOT IN ('issued', 'partial', 'overdue')
     OR p_amount > v_net_total - inv.paid_cents THEN
    RAISE EXCEPTION 'Overpayment rejected' USING ERRCODE = '22023';
  END IF;

  INSERT INTO public.school_payments
    (school_id, invoice_id, amount_cents, method, reference, idempotency_key, status, recorded_by, cash_register_id)
  VALUES
    (p_school_id, p_invoice_id, p_amount, p_method, p_reference, p_key, 'recorded', auth.uid(), p_cash_register_id)
  RETURNING id INTO payment_id;

  UPDATE public.school_invoices
     SET paid_cents = inv.paid_cents + p_amount,
         status = CASE
           WHEN inv.paid_cents + p_amount >= v_net_total THEN 'paid'::public.invoice_status
           ELSE 'partial'::public.invoice_status
         END
   WHERE id = inv.id AND school_id = p_school_id;

  RETURN payment_id;
END;
$$;
REVOKE ALL ON FUNCTION public.sms_record_school_payment(uuid,uuid,uuid,integer,public.payment_method,text,text,uuid) FROM public, anon;
GRANT EXECUTE ON FUNCTION public.sms_record_school_payment(uuid,uuid,uuid,integer,public.payment_method,text,text,uuid) TO authenticated, service_role;

-- 13. Reverse payment RPC (atomic, non-negative paid_cents, audit_logs)
CREATE OR REPLACE FUNCTION public.sms_reverse_school_payment(
  p_school_id UUID,
  p_payment_id UUID,
  p_reason TEXT,
  p_idempotency_key TEXT
) RETURNS UUID
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = ''
AS $$
DECLARE
  v_pay public.school_payments%rowtype;
  v_inv public.school_invoices%rowtype;
  v_new_paid INTEGER;
  v_new_status public.invoice_status;
BEGIN
  IF auth.uid() IS NULL
     OR NOT public.v4_has_role(p_school_id, array['owner','director','finance'])
     OR NOT public.v4_module_enabled(p_school_id, 'M05') THEN
    RAISE EXCEPTION 'Payment reversal denied' USING ERRCODE = '42501';
  END IF;

  IF p_reason IS NULL OR pg_catalog.length(pg_catalog.btrim(p_reason)) < 3
     OR p_idempotency_key IS NULL OR pg_catalog.length(pg_catalog.btrim(p_idempotency_key)) = 0 THEN
    RAISE EXCEPTION 'Reversal reason and key required' USING ERRCODE = '22023';
  END IF;

  SELECT * INTO v_pay
    FROM public.school_payments
   WHERE id = p_payment_id AND school_id = p_school_id
   FOR UPDATE;
  IF NOT FOUND THEN
    RAISE EXCEPTION 'Payment not found' USING ERRCODE = 'P0002';
  END IF;

  IF v_pay.status = 'reversed' THEN
    RETURN v_pay.id;
  END IF;

  SELECT * INTO v_inv
    FROM public.school_invoices
   WHERE id = v_pay.invoice_id AND school_id = p_school_id
   FOR UPDATE;
  IF NOT FOUND THEN
    RAISE EXCEPTION 'Invoice not found' USING ERRCODE = 'P0002';
  END IF;

  v_new_paid := v_inv.paid_cents - v_pay.amount_cents;
  IF v_new_paid < 0 THEN
    RAISE EXCEPTION 'Reversal would produce negative paid_cents' USING ERRCODE = '22023';
  END IF;

  v_new_status := CASE
    WHEN v_inv.status = 'cancelled' THEN 'cancelled'::public.invoice_status
    WHEN v_new_paid = 0 AND v_inv.due_date < CURRENT_DATE THEN 'overdue'::public.invoice_status
    WHEN v_new_paid = 0 THEN 'issued'::public.invoice_status
    ELSE 'partial'::public.invoice_status
  END;

  UPDATE public.school_payments
     SET status = 'reversed'::public.payment_status
   WHERE id = v_pay.id AND school_id = p_school_id;

  UPDATE public.school_invoices
     SET paid_cents = v_new_paid,
         status = v_new_status
   WHERE id = v_inv.id AND school_id = p_school_id;

  INSERT INTO public.audit_logs (domain, school_id, actor_user_id, action_code, entity_type, entity_id, metadata)
  VALUES ('school', p_school_id, auth.uid(), 'PAYMENT_REVERSED', 'school_payment', v_pay.id::text,
          jsonb_build_object('invoice_id', v_inv.id, 'amount_cents', v_pay.amount_cents, 'reason', pg_catalog.btrim(p_reason), 'idempotency_key', p_idempotency_key));

  RETURN v_pay.id;
END;
$$;
REVOKE ALL ON FUNCTION public.sms_reverse_school_payment(uuid,uuid,text,text) FROM public, anon;
GRANT EXECUTE ON FUNCTION public.sms_reverse_school_payment(uuid,uuid,text,text) TO authenticated, service_role;

-- 14. Cash register close with FOR UPDATE lock, real cash_out from paid expenses, and audit
CREATE OR REPLACE FUNCTION public.sms_close_school_cash_register(
  p_school_id UUID,
  p_register_id UUID,
  p_closing_balance_cents INTEGER
) RETURNS UUID
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = ''
AS $$
DECLARE
  v_register_id UUID;
  v_opening INTEGER;
  v_cash_in INTEGER;
  v_cash_out INTEGER;
  v_theoretical INTEGER;
BEGIN
  IF auth.uid() IS NULL
     OR NOT public.v4_has_role(p_school_id, array['owner','director','finance','school_admin'])
     OR NOT public.v4_module_enabled(p_school_id, 'M05') THEN
    RAISE EXCEPTION 'Cash register access denied' USING ERRCODE = '42501';
  END IF;

  IF p_closing_balance_cents IS NULL OR p_closing_balance_cents < 0 THEN
    RAISE EXCEPTION 'Invalid closing balance' USING ERRCODE = '22023';
  END IF;

  SELECT opening_balance_cents INTO v_opening
    FROM public.school_cash_registers
   WHERE id = p_register_id AND school_id = p_school_id AND status = 'open'
   FOR UPDATE;
  IF v_opening IS NULL THEN
    RAISE EXCEPTION 'Register not open or not found' USING ERRCODE = 'P0002';
  END IF;

  SELECT COALESCE(SUM(amount_cents), 0) INTO v_cash_in
    FROM public.school_payments
   WHERE cash_register_id = p_register_id AND status = 'recorded' AND method = 'cash';

  SELECT COALESCE(SUM(amount_cents), 0) INTO v_cash_out
    FROM public.school_expenses
   WHERE cash_register_id = p_register_id AND status = 'paid';

  v_theoretical := v_opening + v_cash_in - v_cash_out;

  UPDATE public.school_cash_registers
     SET closed_by = auth.uid(),
         closing_balance_cents = p_closing_balance_cents,
         closed_at = pg_catalog.now(),
         status = 'closed',
         theoretical_balance_cents = v_theoretical,
         declared_balance_cents = p_closing_balance_cents,
         discrepancy_cents = p_closing_balance_cents - v_theoretical
   WHERE id = p_register_id
     AND school_id = p_school_id
     AND status = 'open'
  RETURNING id INTO v_register_id;

  IF v_register_id IS NULL THEN
    RAISE EXCEPTION 'Register not open or not found' USING ERRCODE = 'P0002';
  END IF;

  INSERT INTO public.audit_logs (domain, school_id, actor_user_id, action_code, entity_type, entity_id, metadata)
  VALUES ('school', p_school_id, auth.uid(), 'CASH_REGISTER_CLOSED', 'school_cash_register', v_register_id::text,
          jsonb_build_object('opening_cents', v_opening, 'cash_in_cents', v_cash_in, 'cash_out_cents', v_cash_out,
                             'theoretical_cents', v_theoretical, 'declared_cents', p_closing_balance_cents,
                             'discrepancy_cents', p_closing_balance_cents - v_theoretical));

  RETURN v_register_id;
END;
$$;
REVOKE ALL ON FUNCTION public.sms_close_school_cash_register(uuid,uuid,integer) FROM public, anon;
GRANT EXECUTE ON FUNCTION public.sms_close_school_cash_register(uuid,uuid,integer) TO authenticated, service_role;

-- 15. Petty cash & expenses RPCs with separation of duties
CREATE OR REPLACE FUNCTION public.sms_create_school_expense(
  p_school_id UUID,
  p_academic_year_id UUID,
  p_category TEXT,
  p_label TEXT,
  p_amount_cents INTEGER
) RETURNS UUID
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = ''
AS $$
DECLARE
  v_id UUID;
BEGIN
  IF auth.uid() IS NULL
     OR NOT public.v4_has_role(p_school_id, array['owner','director','finance','school_admin'])
     OR NOT public.v4_module_enabled(p_school_id, 'M05') THEN
    RAISE EXCEPTION 'Expense access denied' USING ERRCODE = '42501';
  END IF;

  IF p_amount_cents IS NULL OR p_amount_cents <= 0
     OR p_category IS NULL OR pg_catalog.length(pg_catalog.btrim(p_category)) < 2
     OR p_label IS NULL OR pg_catalog.length(pg_catalog.btrim(p_label)) < 2 THEN
    RAISE EXCEPTION 'Invalid expense data' USING ERRCODE = '22023';
  END IF;

  INSERT INTO public.school_expenses (school_id, academic_year_id, category, label, amount_cents, status, requested_by)
  VALUES (p_school_id, p_academic_year_id, pg_catalog.btrim(p_category), pg_catalog.btrim(p_label), p_amount_cents, 'pending', auth.uid())
  RETURNING id INTO v_id;

  RETURN v_id;
END;
$$;
REVOKE ALL ON FUNCTION public.sms_create_school_expense(uuid,uuid,text,text,integer) FROM public, anon;
GRANT EXECUTE ON FUNCTION public.sms_create_school_expense(uuid,uuid,text,text,integer) TO authenticated, service_role;

CREATE OR REPLACE FUNCTION public.sms_approve_school_expense(
  p_school_id UUID,
  p_expense_id UUID
) RETURNS UUID
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = ''
AS $$
DECLARE
  v_exp public.school_expenses%rowtype;
BEGIN
  IF auth.uid() IS NULL
     OR NOT public.v4_has_role(p_school_id, array['owner','director','finance'])
     OR NOT public.v4_module_enabled(p_school_id, 'M05') THEN
    RAISE EXCEPTION 'Expense approval denied' USING ERRCODE = '42501';
  END IF;

  SELECT * INTO v_exp
    FROM public.school_expenses
   WHERE id = p_expense_id AND school_id = p_school_id
   FOR UPDATE;
  IF NOT FOUND THEN
    RAISE EXCEPTION 'Expense not found' USING ERRCODE = 'P0002';
  END IF;

  IF v_exp.status <> 'pending' THEN
    RAISE EXCEPTION 'Expense is not pending' USING ERRCODE = '22023';
  END IF;

  IF v_exp.requested_by = auth.uid() THEN
    RAISE EXCEPTION 'Self-approval forbidden' USING ERRCODE = '42501';
  END IF;

  UPDATE public.school_expenses
     SET status = 'approved', approved_by = auth.uid()
   WHERE id = v_exp.id AND school_id = p_school_id;

  INSERT INTO public.audit_logs (domain, school_id, actor_user_id, action_code, entity_type, entity_id, metadata)
  VALUES ('school', p_school_id, auth.uid(), 'EXPENSE_APPROVED', 'school_expense', v_exp.id::text,
          jsonb_build_object('amount_cents', v_exp.amount_cents, 'requested_by', v_exp.requested_by));

  RETURN v_exp.id;
END;
$$;
REVOKE ALL ON FUNCTION public.sms_approve_school_expense(uuid,uuid) FROM public, anon;
GRANT EXECUTE ON FUNCTION public.sms_approve_school_expense(uuid,uuid) TO authenticated, service_role;

CREATE OR REPLACE FUNCTION public.sms_reject_school_expense(
  p_school_id UUID,
  p_expense_id UUID,
  p_reason TEXT
) RETURNS UUID
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = ''
AS $$
DECLARE
  v_exp public.school_expenses%rowtype;
BEGIN
  IF auth.uid() IS NULL
     OR NOT public.v4_has_role(p_school_id, array['owner','director','finance'])
     OR NOT public.v4_module_enabled(p_school_id, 'M05') THEN
    RAISE EXCEPTION 'Expense rejection denied' USING ERRCODE = '42501';
  END IF;

  SELECT * INTO v_exp
    FROM public.school_expenses
   WHERE id = p_expense_id AND school_id = p_school_id
   FOR UPDATE;
  IF NOT FOUND THEN
    RAISE EXCEPTION 'Expense not found' USING ERRCODE = 'P0002';
  END IF;

  IF v_exp.status <> 'pending' THEN
    RAISE EXCEPTION 'Expense is not pending' USING ERRCODE = '22023';
  END IF;

  UPDATE public.school_expenses
     SET status = 'rejected',
         approved_by = auth.uid(),
         rejection_reason = NULLIF(pg_catalog.btrim(p_reason), '')
   WHERE id = v_exp.id AND school_id = p_school_id;

  RETURN v_exp.id;
END;
$$;
REVOKE ALL ON FUNCTION public.sms_reject_school_expense(uuid,uuid,text) FROM public, anon;
GRANT EXECUTE ON FUNCTION public.sms_reject_school_expense(uuid,uuid,text) TO authenticated, service_role;

CREATE OR REPLACE FUNCTION public.sms_pay_school_expense(
  p_school_id UUID,
  p_expense_id UUID,
  p_cash_register_id UUID
) RETURNS UUID
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = ''
AS $$
DECLARE
  v_exp public.school_expenses%rowtype;
  v_reg_school UUID;
BEGIN
  IF auth.uid() IS NULL
     OR NOT public.v4_has_role(p_school_id, array['owner','director','finance','school_admin'])
     OR NOT public.v4_module_enabled(p_school_id, 'M05') THEN
    RAISE EXCEPTION 'Expense payment denied' USING ERRCODE = '42501';
  END IF;

  SELECT school_id INTO v_reg_school
    FROM public.school_cash_registers
   WHERE id = p_cash_register_id AND status = 'open'
   FOR UPDATE;
  IF v_reg_school IS NULL OR v_reg_school <> p_school_id THEN
    RAISE EXCEPTION 'Open cash register required' USING ERRCODE = '22023';
  END IF;

  SELECT * INTO v_exp
    FROM public.school_expenses
   WHERE id = p_expense_id AND school_id = p_school_id
   FOR UPDATE;
  IF NOT FOUND THEN
    RAISE EXCEPTION 'Expense not found' USING ERRCODE = 'P0002';
  END IF;

  IF v_exp.status <> 'approved' THEN
    RAISE EXCEPTION 'Expense must be approved before payment' USING ERRCODE = '22023';
  END IF;

  UPDATE public.school_expenses
     SET status = 'paid',
         cash_register_id = p_cash_register_id,
         paid_by = auth.uid(),
         paid_at = pg_catalog.now()
   WHERE id = v_exp.id AND school_id = p_school_id;

  INSERT INTO public.audit_logs (domain, school_id, actor_user_id, action_code, entity_type, entity_id, metadata)
  VALUES ('school', p_school_id, auth.uid(), 'EXPENSE_PAID', 'school_expense', v_exp.id::text,
          jsonb_build_object('amount_cents', v_exp.amount_cents, 'cash_register_id', p_cash_register_id));

  RETURN v_exp.id;
END;
$$;
REVOKE ALL ON FUNCTION public.sms_pay_school_expense(uuid,uuid,uuid) FROM public, anon;
GRANT EXECUTE ON FUNCTION public.sms_pay_school_expense(uuid,uuid,uuid) TO authenticated, service_role;
