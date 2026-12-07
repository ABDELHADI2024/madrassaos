-- LOT-12: Durcissement RLS RH/Infirmerie et RPC atomiques Bibliothèque

-- 1. Restreindre la lecture des contrats RH, paie et infirmerie aux rôles habilités (ou propre dossier)
DROP POLICY IF EXISTS "School members can read hr_contracts" ON public.hr_contracts;
CREATE POLICY hr_contracts_select_restricted
  ON public.hr_contracts FOR SELECT TO authenticated
  USING (
    public.is_platform_admin()
    OR public.v4_has_role(school_id, ARRAY['owner','director','school_admin','hr','finance'])
    OR EXISTS (
      SELECT 1 FROM public.hr_employees e
       WHERE e.id = hr_contracts.employee_id AND e.user_id = auth.uid()
    )
  );

DROP POLICY IF EXISTS "School members can read hr_payroll" ON public.hr_payroll;
CREATE POLICY hr_payroll_select_restricted
  ON public.hr_payroll FOR SELECT TO authenticated
  USING (
    public.is_platform_admin()
    OR public.v4_has_role(school_id, ARRAY['owner','director','school_admin','hr','finance'])
    OR EXISTS (
      SELECT 1 FROM public.hr_employees e
       WHERE e.id = hr_payroll.employee_id AND e.user_id = auth.uid()
    )
  );

DROP POLICY IF EXISTS "School members can read logistics_infirmary" ON public.logistics_infirmary;
CREATE POLICY logistics_infirmary_select_restricted
  ON public.logistics_infirmary FOR SELECT TO authenticated
  USING (
    public.is_platform_admin()
    OR public.v4_has_role(school_id, ARRAY['owner','director','school_admin','nurse','medical'])
  );

-- 2. RPC atomique emprunt bibliothèque (verrou FOR UPDATE + décrément atomique)
CREATE OR REPLACE FUNCTION public.sms_borrow_library_book(
  p_school_id UUID,
  p_book_id UUID,
  p_borrower_profile_id UUID,
  p_due_date DATE
) RETURNS UUID
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = ''
AS $$
DECLARE
  v_avail INTEGER;
  v_loan_id UUID;
BEGIN
  IF auth.uid() IS NULL
     OR NOT public.v4_has_role(p_school_id, ARRAY['owner','director','school_admin','librarian','staff'])
     OR NOT public.v4_module_enabled(p_school_id, 'M09') THEN
    RAISE EXCEPTION 'Library borrow denied' USING ERRCODE = '42501';
  END IF;

  SELECT copies_available INTO v_avail
    FROM public.library_books
   WHERE id = p_book_id AND school_id = p_school_id
   FOR UPDATE;

  IF v_avail IS NULL OR v_avail <= 0 THEN
    RAISE EXCEPTION 'No available copies' USING ERRCODE = '22023';
  END IF;

  INSERT INTO public.library_loans (school_id, book_id, borrower_profile_id, due_date)
  VALUES (p_school_id, p_book_id, p_borrower_profile_id, p_due_date)
  RETURNING id INTO v_loan_id;

  UPDATE public.library_books
     SET copies_available = copies_available - 1
   WHERE id = p_book_id AND school_id = p_school_id;

  RETURN v_loan_id;
END;
$$;
REVOKE ALL ON FUNCTION public.sms_borrow_library_book(uuid,uuid,uuid,date) FROM public, anon;
GRANT EXECUTE ON FUNCTION public.sms_borrow_library_book(uuid,uuid,uuid,date) TO authenticated, service_role;

-- 3. RPC atomique retour bibliothèque (incrément plafonné à copies_total)
CREATE OR REPLACE FUNCTION public.sms_return_library_book(
  p_school_id UUID,
  p_loan_id UUID
) RETURNS UUID
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = ''
AS $$
DECLARE
  v_loan public.library_loans%rowtype;
BEGIN
  IF auth.uid() IS NULL
     OR NOT public.v4_has_role(p_school_id, ARRAY['owner','director','school_admin','librarian','staff'])
     OR NOT public.v4_module_enabled(p_school_id, 'M09') THEN
    RAISE EXCEPTION 'Library return denied' USING ERRCODE = '42501';
  END IF;

  SELECT * INTO v_loan
    FROM public.library_loans
   WHERE id = p_loan_id AND school_id = p_school_id
   FOR UPDATE;

  IF NOT FOUND THEN
    RAISE EXCEPTION 'Loan not found' USING ERRCODE = 'P0002';
  END IF;

  IF v_loan.returned_at IS NOT NULL THEN
    RETURN v_loan.id;
  END IF;

  UPDATE public.library_loans
     SET returned_at = pg_catalog.now()
   WHERE id = v_loan.id AND school_id = p_school_id;

  UPDATE public.library_books
     SET copies_available = LEAST(copies_total, copies_available + 1)
   WHERE id = v_loan.book_id AND school_id = p_school_id;

  RETURN v_loan.id;
END;
$$;
REVOKE ALL ON FUNCTION public.sms_return_library_book(uuid,uuid) FROM public, anon;
GRANT EXECUTE ON FUNCTION public.sms_return_library_book(uuid,uuid) TO authenticated, service_role;
