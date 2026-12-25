CREATE OR REPLACE FUNCTION public.sms_is_worker(p_school uuid) RETURNS boolean
LANGUAGE sql STABLE SECURITY DEFINER SET search_path='' AS $$
 SELECT auth.uid() IS NOT NULL AND EXISTS(SELECT FROM public.schools WHERE id=p_school AND is_active)
 AND public.v4_direct_roles(p_school,auth.uid()) && ARRAY['owner','director','pedagogic_director','school_admin','secretary','finance','admissions','teacher','staff','hr','communication','transport','canteen','librarian','nurse','surveillant','surveillant_general','services']
$$;
REVOKE ALL ON FUNCTION public.sms_is_worker(uuid) FROM PUBLIC,anon;
GRANT EXECUTE ON FUNCTION public.sms_is_worker(uuid) TO authenticated;
CREATE POLICY personal_expense_read ON public.school_expenses FOR SELECT TO authenticated
USING (requested_by=auth.uid() AND public.sms_is_worker(school_id) AND public.v4_module_enabled(school_id,'M05'));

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

  -- A director's post survives withdrawal of the spending mandate.
  IF NOT (public.v4_direct_roles(p_school_id,auth.uid()) && ARRAY['owner','finance']) THEN
    SELECT d.max_amount_cents INTO v_cap FROM public.delegations d
    WHERE d.school_id=p_school_id AND d.delegate_user_id=auth.uid()
      AND d.delegator_user_id<>auth.uid()
      AND public.v4_direct_roles(p_school_id,d.delegator_user_id) && ARRAY['owner','finance']
      AND d.status='active' AND d.starts_at<=clock_timestamp() AND d.ends_at>clock_timestamp()
      AND 'finance.approve'=ANY(d.granted_permissions)
    ORDER BY d.max_amount_cents ASC NULLS LAST LIMIT 1 FOR SHARE;
    IF NOT FOUND OR v_exp.amount_cents >= v_cap THEN
      RAISE EXCEPTION 'Visa du titulaire requis' USING ERRCODE='42501';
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

  IF NOT public.sms_is_worker(p_school_id) OR NOT EXISTS (
    SELECT FROM public.academic_years WHERE school_id=p_school_id AND id=p_academic_year_id
      AND status IN ('active','preparation')
  ) THEN RAISE EXCEPTION 'École ou année non autorisée' USING ERRCODE='42501'; END IF;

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

-- Personal requests expose only the authenticated employee's records.
DROP POLICY IF EXISTS v3_tenant_staff_read ON public.hr_leaves;
DROP POLICY IF EXISTS v3_tenant_manager_write ON public.hr_leaves;
CREATE POLICY hr_processing ON public.hr_leaves FOR ALL TO authenticated
 USING (public.v4_has_role(school_id,ARRAY['owner','director','hr']))
 WITH CHECK (public.v4_has_role(school_id,ARRAY['owner','director','hr']));
REVOKE DELETE,UPDATE ON public.hr_leaves FROM authenticated;
GRANT UPDATE(status,approved_by) ON public.hr_leaves TO authenticated;

CREATE FUNCTION public.sms_my_leaves(p_school uuid) RETURNS SETOF public.hr_leaves
LANGUAGE sql STABLE SECURITY DEFINER SET search_path='' AS $$
 SELECT l.* FROM public.hr_leaves l JOIN public.hr_employees e
 ON e.id=l.employee_id AND e.school_id=l.school_id
 WHERE e.user_id=auth.uid() AND l.school_id=p_school AND public.sms_is_worker(p_school)
 AND public.v4_module_enabled(p_school,'M12') ORDER BY l.starts_on DESC
$$;

CREATE FUNCTION public.sms_request_leave(p_school uuid,p_start date,p_end date,p_reason text)
RETURNS uuid LANGUAGE plpgsql SECURITY DEFINER SET search_path='' AS $$
DECLARE employee uuid; request_id uuid;
BEGIN
 IF NOT public.sms_is_worker(p_school) OR NOT public.v4_module_enabled(p_school,'M12')
 THEN RAISE EXCEPTION 'Accès refusé' USING ERRCODE='42501'; END IF;
 SELECT id INTO STRICT employee FROM public.hr_employees WHERE school_id=p_school AND user_id=auth.uid();
 INSERT INTO public.hr_leaves(school_id,employee_id,starts_on,ends_on,reason,status)
 VALUES(p_school,employee,p_start,p_end,btrim(p_reason),'pending') RETURNING id INTO request_id;
 RETURN request_id;
END $$;
REVOKE ALL ON FUNCTION public.sms_request_leave(uuid,date,date,text),public.sms_my_leaves(uuid) FROM PUBLIC,anon;
GRANT EXECUTE ON FUNCTION public.sms_request_leave(uuid,date,date,text),public.sms_my_leaves(uuid) TO authenticated;

CREATE FUNCTION public.sms_leave_guard() RETURNS trigger LANGUAGE plpgsql SECURITY DEFINER SET search_path='' AS $$
DECLARE employee_user uuid;
BEGIN
 SELECT user_id INTO STRICT employee_user FROM public.hr_employees
 WHERE school_id=NEW.school_id AND id=NEW.employee_id FOR UPDATE;
 IF TG_OP='INSERT' THEN
   IF NEW.status<>'pending' OR NEW.approved_by IS NOT NULL OR length(btrim(NEW.reason)) NOT BETWEEN 2 AND 500
   THEN RAISE EXCEPTION 'Demande invalide' USING ERRCODE='22023'; END IF;
   IF EXISTS(SELECT FROM public.hr_leaves WHERE employee_id=NEW.employee_id AND school_id=NEW.school_id
     AND status IN ('pending','approved') AND starts_on<=NEW.ends_on AND ends_on>=NEW.starts_on)
   THEN RAISE EXCEPTION 'Chevauchement de congés' USING ERRCODE='23P01'; END IF;
 ELSE
   IF OLD.status<>'pending' OR NEW.status NOT IN ('approved','rejected')
     OR auth.uid() IS NULL OR NEW.approved_by IS DISTINCT FROM auth.uid() OR employee_user=auth.uid()
   THEN RAISE EXCEPTION 'Décision interdite' USING ERRCODE='42501'; END IF;
 END IF;
 INSERT INTO public.audit_logs(domain,school_id,actor_user_id,action_code,entity_type,entity_id,metadata)
 VALUES('school',NEW.school_id,auth.uid(),'LEAVE_'||upper(NEW.status),'hr_leave',NEW.id::text,'{}');
 RETURN NEW;
END $$;
CREATE TRIGGER sms_check_leave BEFORE INSERT OR UPDATE ON public.hr_leaves
 FOR EACH ROW EXECUTE FUNCTION public.sms_leave_guard();
REVOKE INSERT,UPDATE,DELETE,TRUNCATE ON public.report_card_snapshots FROM PUBLIC,anon,authenticated;
