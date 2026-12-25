-- DEV02 — Mandat de dépense plafonné (Ahmed) + demande personnelle R21
-- 1) delegations.max_amount_cents : plafond EXCLUSIF (en centimes) d'une délégation
--    de validation. NULL = pas de plafond pour cette délégation.
-- 2) sms_approve_school_expense : refus si l'approbateur agit sous délégation
--    plafonnée (sans rôle finance direct) et montant >= plafond.
--    9 999 MAD admis / 10 000 et 10 001 MAD transmis au titulaire (plafond 1 000 000 centimes).
-- 3) sms_create_personal_school_expense : un membre actif (ex. R21 staff) dépose
--    SA demande, sans les droits finance globaux ; requested_by = auth.uid().

ALTER TABLE public.delegations
  ADD COLUMN IF NOT EXISTS max_amount_cents BIGINT
    CONSTRAINT delegations_max_amount_positive CHECK (max_amount_cents IS NULL OR max_amount_cents > 0);

COMMENT ON COLUMN public.delegations.max_amount_cents IS
  'Plafond exclusif (centimes) de validation en délégation ; NULL = sans plafond. DEV02.';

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
  v_cap BIGINT;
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

  -- DEV02 : plafond de mandat (approbateur sans rôle finance direct)
  IF NOT public.v4_has_role(p_school_id, array['finance']) THEN
    SELECT MIN(d.max_amount_cents) INTO v_cap
      FROM public.delegations d
     WHERE d.school_id = p_school_id
       AND d.delegate_user_id = auth.uid()
       AND d.status = 'active'
       AND d.starts_at <= now()
       AND d.ends_at > now()
       AND 'finance.approve' = ANY (d.granted_permissions)
       AND d.max_amount_cents IS NOT NULL;
    IF v_cap IS NOT NULL AND v_exp.amount_cents >= v_cap THEN
      RAISE EXCEPTION 'Expense amount exceeds delegation mandate' USING ERRCODE = '42501';
    END IF;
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

CREATE OR REPLACE FUNCTION public.sms_create_personal_school_expense(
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
     OR NOT public.v4_module_enabled(p_school_id, 'M05') THEN
    RAISE EXCEPTION 'Personal expense access denied' USING ERRCODE = '42501';
  END IF;

  -- Membre actif de l'école (tout rôle, ex. R21 staff) ou propriétaire de l'école.
  IF NOT EXISTS (
       SELECT 1 FROM public.memberships m
        WHERE m.user_id = auth.uid() AND m.school_id = p_school_id AND m.status = 'active'
     )
     AND NOT EXISTS (
       SELECT 1 FROM public.schools s
        WHERE s.id = p_school_id AND s.owner_user_id = auth.uid()
     ) THEN
    RAISE EXCEPTION 'Personal expense access denied' USING ERRCODE = '42501';
  END IF;

  IF p_amount_cents IS NULL OR p_amount_cents <= 0
     OR p_category IS NULL OR pg_catalog.length(pg_catalog.btrim(p_category)) < 2
     OR p_label IS NULL OR pg_catalog.length(pg_catalog.btrim(p_label)) < 2 THEN
    RAISE EXCEPTION 'Invalid expense data' USING ERRCODE = '22023';
  END IF;

  INSERT INTO public.school_expenses (school_id, academic_year_id, category, label, amount_cents, status, requested_by)
  VALUES (p_school_id, p_academic_year_id, pg_catalog.btrim(p_category), pg_catalog.btrim(p_label), p_amount_cents, 'pending', auth.uid())
  RETURNING id INTO v_id;

  INSERT INTO public.audit_logs (domain, school_id, actor_user_id, action_code, entity_type, entity_id, metadata)
  VALUES ('school', p_school_id, auth.uid(), 'EXPENSE_CREATED_PERSONAL', 'school_expense', v_id::text,
          jsonb_build_object('amount_cents', p_amount_cents, 'category', pg_catalog.btrim(p_category)));

  RETURN v_id;
END;
$$;
REVOKE ALL ON FUNCTION public.sms_create_personal_school_expense(uuid,uuid,text,text,integer) FROM public, anon;
GRANT EXECUTE ON FUNCTION public.sms_create_personal_school_expense(uuid,uuid,text,text,integer) TO authenticated, service_role;
