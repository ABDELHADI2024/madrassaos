-- Remote migration 20261129171204 (v3_04_security_rls_and_functions)
-- Source: supabase_migrations.schema_migrations, project zgdjnaycsydohikejskk
-- Extracted verbatim for versioning (V4). Do not edit: already applied remotely.

-- ==============================================================================
-- v3_04_security_rls_and_functions.sql
-- 1. Lock search_path on all 9 legacy functions flagged by Security Advisor
-- 2. Create V3 SECURITY DEFINER RLS helper functions (search_path = public)
-- 3. Add granular RLS policies on the 6 existing tables with 0 policies
-- 4. Tighten legacy attendance writes via RESTRICTIVE role guard
-- 5. Enable RLS & create granular role-scoped policies on all V2/V3 tables
-- ==============================================================================

-- 1. Fix mutable search_path on existing functions
ALTER FUNCTION public.mark_overdue_invoices() SET search_path = public;
ALTER FUNCTION public.update_invoice_status() SET search_path = public;
ALTER FUNCTION public.update_invoice_status_on_invoice() SET search_path = public;
ALTER FUNCTION public.invoice_status(numeric, numeric, date) SET search_path = public;
ALTER FUNCTION public.search_articles(vector, double precision, integer) SET search_path = public;
ALTER FUNCTION public.sync_student_active_status() SET search_path = public;
ALTER FUNCTION public.is_school_admin(uuid) SET search_path = public;
ALTER FUNCTION public.is_school_member(uuid) SET search_path = public;
ALTER FUNCTION public.is_staff_member() SET search_path = public;

-- 2. V3 RLS Helper Functions
CREATE OR REPLACE FUNCTION public.is_platform_admin()
RETURNS BOOLEAN
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT EXISTS (
    SELECT 1 FROM public.platform_admins
    WHERE user_id = auth.uid() AND is_active = TRUE
  ) OR public.is_super_admin();
$$;

CREATE OR REPLACE FUNCTION public.is_aal2_verified()
RETURNS BOOLEAN
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT COALESCE((auth.jwt() ->> 'aal') = 'aal2', FALSE);
$$;

CREATE OR REPLACE FUNCTION public.has_school_membership(p_school_id UUID)
RETURNS BOOLEAN
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT EXISTS (
    SELECT 1 FROM public.memberships
    WHERE school_id = p_school_id AND user_id = auth.uid() AND status = 'active'
  ) OR EXISTS (
    SELECT 1 FROM public.school_memberships
    WHERE school_id = p_school_id
      AND user_id = auth.uid()
      AND status = 'active'
      AND effective_from <= NOW()
      AND (effective_to IS NULL OR effective_to > NOW())
  );
$$;

CREATE OR REPLACE FUNCTION public.is_school_owner(p_school_id UUID)
RETURNS BOOLEAN
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT EXISTS (
    SELECT 1 FROM public.schools
    WHERE id = p_school_id AND owner_user_id = auth.uid()
  ) OR EXISTS (
    SELECT 1 FROM public.memberships m
    JOIN public.school_roles sr ON sr.id = m.role_id
    WHERE m.school_id = p_school_id
      AND m.user_id = auth.uid()
      AND m.status = 'active'
      AND sr.code IN ('owner', 'director', 'school_admin')
  ) OR EXISTS (
    SELECT 1 FROM public.school_memberships sm
    WHERE sm.school_id = p_school_id
      AND sm.user_id = auth.uid()
      AND sm.status = 'active'
      AND sm.role IN ('owner', 'director', 'school_admin')
      AND sm.effective_from <= NOW()
      AND (sm.effective_to IS NULL OR sm.effective_to > NOW())
  );
$$;

CREATE OR REPLACE FUNCTION public.has_school_role(p_school_id UUID, p_roles TEXT[])
RETURNS BOOLEAN
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT EXISTS (
    SELECT 1 FROM public.memberships m
    JOIN public.school_roles sr ON sr.id = m.role_id
    WHERE m.school_id = p_school_id
      AND m.user_id = auth.uid()
      AND m.status = 'active'
      AND sr.code = ANY(p_roles)
  ) OR EXISTS (
    SELECT 1 FROM public.school_memberships sm
    WHERE sm.school_id = p_school_id
      AND sm.user_id = auth.uid()
      AND sm.status = 'active'
      AND sm.role = ANY(p_roles)
      AND sm.effective_from <= NOW()
      AND (sm.effective_to IS NULL OR sm.effective_to > NOW())
  );
$$;

CREATE OR REPLACE FUNCTION public.is_parent_of_student(p_student_id UUID)
RETURNS BOOLEAN
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT EXISTS (
    SELECT 1 FROM public.student_guardians sg
    JOIN public.guardians g ON g.id = sg.guardian_id
    WHERE sg.student_id = p_student_id AND g.user_id = auth.uid()
  ) OR EXISTS (
    SELECT 1 FROM public.guardian_relationships gr
    WHERE gr.student_id = p_student_id AND gr.guardian_user_id = auth.uid() AND gr.is_active = TRUE
  ) OR EXISTS (
    SELECT 1 FROM public.students s
    WHERE s.id = p_student_id AND s.parent_user_id = auth.uid()
  );
$$;

CREATE OR REPLACE FUNCTION public.is_student_self(p_student_id UUID)
RETURNS BOOLEAN
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT EXISTS (
    SELECT 1 FROM public.students s
    WHERE s.id = p_student_id AND s.user_id = auth.uid()
  );
$$;

-- 3. Enable RLS on all new V2/V3 tables
DO $$
DECLARE t TEXT;
BEGIN
  FOREACH t IN ARRAY ARRAY[
    'platform_admins', 'school_groups',
    'saas_prospects', 'saas_plans', 'saas_subscriptions', 'saas_invoices', 'saas_payments', 'saas_support_tickets',
    'school_roles', 'role_permissions', 'memberships', 'delegations', 'approval_requests', 'audit_logs',
    'class_subject_coefficients', 'guardians', 'student_guardians', 'enrollments', 'admissions',
    'grade_entries', 'report_card_snapshots',
    'attendance_records', 'attendance_justifications', 'homework_assignments', 'homework_submissions',
    'competency_assessments', 'discipline_events',
    'school_fee_schedules', 'school_scholarships', 'school_invoices', 'school_payments', 'school_cash_registers', 'school_expenses',
    'transport_routes', 'transport_enrollments', 'canteen_menus', 'canteen_reservations',
    'library_books', 'library_loans', 'hr_employees', 'hr_leaves',
    'messages', 'school_tasks', 'school_documents', 'massar_import_batches'
  ] LOOP
    EXECUTE format('ALTER TABLE public.%I ENABLE ROW LEVEL SECURITY', t);
  END LOOP;
END $$;

-- 4. Policies for the 6 existing tables that had 0 policies
DO $$ BEGIN
  IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE schemaname='public' AND tablename='legal_articles' AND policyname='v3_legal_articles_auth_read') THEN
    CREATE POLICY v3_legal_articles_auth_read ON public.legal_articles FOR SELECT TO authenticated USING (TRUE);
  END IF;
  IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE schemaname='public' AND tablename='platform_billing_documents' AND policyname='v3_platform_billing_docs_admin') THEN
    CREATE POLICY v3_platform_billing_docs_admin ON public.platform_billing_documents FOR ALL TO authenticated USING (public.is_platform_admin() OR public.is_school_owner(school_id)) WITH CHECK (public.is_platform_admin());
  END IF;
  IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE schemaname='public' AND tablename='school_branding' AND policyname='v3_school_branding_read') THEN
    CREATE POLICY v3_school_branding_read ON public.school_branding FOR SELECT TO authenticated USING (public.is_platform_admin() OR public.has_school_membership(school_id));
  END IF;
  IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE schemaname='public' AND tablename='school_branding' AND policyname='v3_school_branding_manage') THEN
    CREATE POLICY v3_school_branding_manage ON public.school_branding FOR ALL TO authenticated USING (public.is_platform_admin() OR public.v3_branding_can_manage(school_id)) WITH CHECK (public.is_platform_admin() OR public.v3_branding_can_manage(school_id));
  END IF;
  IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE schemaname='public' AND tablename='school_membership_audit' AND policyname='v3_membership_audit_read') THEN
    CREATE POLICY v3_membership_audit_read ON public.school_membership_audit FOR SELECT TO authenticated USING (public.is_platform_admin() OR public.is_school_owner(school_id));
  END IF;
  IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE schemaname='public' AND tablename='v1_platform_school_audit' AND policyname='v3_platform_school_audit_read') THEN
    CREATE POLICY v3_platform_school_audit_read ON public.v1_platform_school_audit FOR SELECT TO authenticated USING (public.is_platform_admin());
  END IF;
  IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE schemaname='public' AND tablename='v2_platform_audit' AND policyname='v3_platform_audit_read') THEN
    CREATE POLICY v3_platform_audit_read ON public.v2_platform_audit FOR SELECT TO authenticated USING (public.is_platform_admin());
  END IF;
END $$;

-- 5. Tighten legacy attendance table writes (RESTRICTIVE role guard)
DO $$ BEGIN
  IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE schemaname='public' AND tablename='attendance' AND policyname='v3_attendance_staff_insert_guard') THEN
    CREATE POLICY v3_attendance_staff_insert_guard ON public.attendance AS RESTRICTIVE FOR INSERT TO authenticated
      WITH CHECK (public.is_platform_admin() OR public.is_school_owner(school_id) OR public.has_school_role(school_id, ARRAY['owner','director','pedagogic_director','school_admin','teacher','staff']));
  END IF;
  IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE schemaname='public' AND tablename='attendance' AND policyname='v3_attendance_staff_update_guard') THEN
    CREATE POLICY v3_attendance_staff_update_guard ON public.attendance AS RESTRICTIVE FOR UPDATE TO authenticated
      USING (public.is_platform_admin() OR public.is_school_owner(school_id) OR public.has_school_role(school_id, ARRAY['owner','director','pedagogic_director','school_admin','teacher','staff']))
      WITH CHECK (public.is_platform_admin() OR public.is_school_owner(school_id) OR public.has_school_role(school_id, ARRAY['owner','director','pedagogic_director','school_admin','teacher','staff']));
  END IF;
  IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE schemaname='public' AND tablename='attendance' AND policyname='v3_attendance_staff_delete_guard') THEN
    CREATE POLICY v3_attendance_staff_delete_guard ON public.attendance AS RESTRICTIVE FOR DELETE TO authenticated
      USING (public.is_platform_admin() OR public.is_school_owner(school_id));
  END IF;
END $$;

-- 6. Platform & SaaS Policies (STRICTLY ISOLATED from school finance)
DO $$ BEGIN
  IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE schemaname='public' AND tablename='platform_admins' AND policyname='v3_platform_admins_access') THEN
    CREATE POLICY v3_platform_admins_access ON public.platform_admins FOR ALL TO authenticated
      USING (user_id = auth.uid() OR public.is_platform_admin())
      WITH CHECK (public.is_platform_admin());
  END IF;
  IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE schemaname='public' AND tablename='school_groups' AND policyname='v3_school_groups_access') THEN
    CREATE POLICY v3_school_groups_access ON public.school_groups FOR ALL TO authenticated
      USING (owner_user_id = auth.uid() OR public.is_platform_admin())
      WITH CHECK (owner_user_id = auth.uid() OR public.is_platform_admin());
  END IF;
  IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE schemaname='public' AND tablename='saas_prospects' AND policyname='v3_saas_prospects_admin') THEN
    CREATE POLICY v3_saas_prospects_admin ON public.saas_prospects FOR ALL TO authenticated
      USING (public.is_platform_admin()) WITH CHECK (public.is_platform_admin());
  END IF;
  IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE schemaname='public' AND tablename='saas_plans' AND policyname='v3_saas_plans_read') THEN
    CREATE POLICY v3_saas_plans_read ON public.saas_plans FOR SELECT TO authenticated USING (is_active = TRUE OR public.is_platform_admin());
  END IF;
  IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE schemaname='public' AND tablename='saas_plans' AND policyname='v3_saas_plans_write') THEN
    CREATE POLICY v3_saas_plans_write ON public.saas_plans FOR ALL TO authenticated USING (public.is_platform_admin()) WITH CHECK (public.is_platform_admin());
  END IF;
  IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE schemaname='public' AND tablename='saas_subscriptions' AND policyname='v3_saas_subscriptions_access') THEN
    CREATE POLICY v3_saas_subscriptions_access ON public.saas_subscriptions FOR ALL TO authenticated
      USING (public.is_platform_admin() OR public.is_school_owner(school_id))
      WITH CHECK (public.is_platform_admin());
  END IF;
  IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE schemaname='public' AND tablename='saas_invoices' AND policyname='v3_saas_invoices_access') THEN
    CREATE POLICY v3_saas_invoices_access ON public.saas_invoices FOR ALL TO authenticated
      USING (public.is_platform_admin() OR public.is_school_owner(school_id))
      WITH CHECK (public.is_platform_admin());
  END IF;
  IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE schemaname='public' AND tablename='saas_payments' AND policyname='v3_saas_payments_admin') THEN
    CREATE POLICY v3_saas_payments_admin ON public.saas_payments FOR ALL TO authenticated
      USING (public.is_platform_admin()) WITH CHECK (public.is_platform_admin());
  END IF;
  IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE schemaname='public' AND tablename='saas_support_tickets' AND policyname='v3_saas_tickets_access') THEN
    CREATE POLICY v3_saas_tickets_access ON public.saas_support_tickets FOR ALL TO authenticated
      USING (public.is_platform_admin() OR created_by = auth.uid() OR (school_id IS NOT NULL AND public.is_school_owner(school_id)))
      WITH CHECK (public.is_platform_admin() OR created_by = auth.uid() OR (school_id IS NOT NULL AND public.is_school_owner(school_id)));
  END IF;
END $$;

-- 7. Governance & RBAC Policies
DO $$ BEGIN
  IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE schemaname='public' AND tablename='school_roles' AND policyname='v3_school_roles_read') THEN
    CREATE POLICY v3_school_roles_read ON public.school_roles FOR SELECT TO authenticated
      USING (public.is_platform_admin() OR public.has_school_membership(school_id) OR public.is_school_owner(school_id));
  END IF;
  IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE schemaname='public' AND tablename='school_roles' AND policyname='v3_school_roles_write') THEN
    CREATE POLICY v3_school_roles_write ON public.school_roles FOR ALL TO authenticated
      USING (public.is_platform_admin() OR public.is_school_owner(school_id))
      WITH CHECK (public.is_platform_admin() OR public.is_school_owner(school_id));
  END IF;
  IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE schemaname='public' AND tablename='role_permissions' AND policyname='v3_role_permissions_access') THEN
    CREATE POLICY v3_role_permissions_access ON public.role_permissions FOR ALL TO authenticated
      USING (EXISTS (SELECT 1 FROM public.school_roles sr WHERE sr.id = role_permissions.role_id AND (public.is_platform_admin() OR public.has_school_membership(sr.school_id) OR public.is_school_owner(sr.school_id))))
      WITH CHECK (EXISTS (SELECT 1 FROM public.school_roles sr WHERE sr.id = role_permissions.role_id AND (public.is_platform_admin() OR public.is_school_owner(sr.school_id))));
  END IF;
  IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE schemaname='public' AND tablename='memberships' AND policyname='v3_memberships_read') THEN
    CREATE POLICY v3_memberships_read ON public.memberships FOR SELECT TO authenticated
      USING (user_id = auth.uid() OR public.is_platform_admin() OR public.is_school_owner(school_id) OR public.has_school_membership(school_id));
  END IF;
  IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE schemaname='public' AND tablename='memberships' AND policyname='v3_memberships_write') THEN
    CREATE POLICY v3_memberships_write ON public.memberships FOR ALL TO authenticated
      USING (public.is_platform_admin() OR public.is_school_owner(school_id))
      WITH CHECK (public.is_platform_admin() OR public.is_school_owner(school_id));
  END IF;
  IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE schemaname='public' AND tablename='delegations' AND policyname='v3_delegations_access') THEN
    CREATE POLICY v3_delegations_access ON public.delegations FOR ALL TO authenticated
      USING (public.is_platform_admin() OR public.is_school_owner(school_id) OR delegator_user_id = auth.uid() OR delegate_user_id = auth.uid())
      WITH CHECK (public.is_platform_admin() OR public.is_school_owner(school_id) OR delegator_user_id = auth.uid());
  END IF;
  IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE schemaname='public' AND tablename='approval_requests' AND policyname='v3_approval_requests_access') THEN
    CREATE POLICY v3_approval_requests_access ON public.approval_requests FOR ALL TO authenticated
      USING ((domain = 'saas' AND public.is_platform_admin()) OR (domain = 'school' AND (public.is_platform_admin() OR public.is_school_owner(school_id) OR public.has_school_membership(school_id))))
      WITH CHECK ((domain = 'saas' AND public.is_platform_admin()) OR (domain = 'school' AND (public.is_platform_admin() OR public.is_school_owner(school_id) OR public.has_school_membership(school_id))));
  END IF;
  IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE schemaname='public' AND tablename='audit_logs' AND policyname='v3_audit_logs_read') THEN
    CREATE POLICY v3_audit_logs_read ON public.audit_logs FOR SELECT TO authenticated
      USING ((domain = 'saas' AND public.is_platform_admin()) OR (domain = 'school' AND school_id IS NOT NULL AND (public.is_platform_admin() OR public.is_school_owner(school_id))));
  END IF;
  IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE schemaname='public' AND tablename='audit_logs' AND policyname='v3_audit_logs_insert') THEN
    CREATE POLICY v3_audit_logs_insert ON public.audit_logs FOR INSERT TO authenticated
      WITH CHECK (actor_user_id = auth.uid() AND (public.is_platform_admin() OR (school_id IS NOT NULL AND public.has_school_membership(school_id))));
  END IF;
END $$;

-- 8. Student, Guardian, Grades, Attendance, Homework & Portal Isolation
DO $$ BEGIN
  -- class_subject_coefficients
  IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE schemaname='public' AND tablename='class_subject_coefficients' AND policyname='v3_csc_tenant') THEN
    CREATE POLICY v3_csc_tenant ON public.class_subject_coefficients FOR ALL TO authenticated
      USING (public.is_platform_admin() OR public.has_school_membership(school_id))
      WITH CHECK (public.is_platform_admin() OR public.is_school_owner(school_id) OR public.has_school_role(school_id, ARRAY['owner','director','pedagogic_director','school_admin']));
  END IF;
  -- guardians
  IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE schemaname='public' AND tablename='guardians' AND policyname='v3_guardians_access') THEN
    CREATE POLICY v3_guardians_access ON public.guardians FOR ALL TO authenticated
      USING (user_id = auth.uid() OR public.is_platform_admin() OR public.has_school_role(school_id, ARRAY['owner','director','pedagogic_director','school_admin','finance','staff']))
      WITH CHECK (public.is_platform_admin() OR public.has_school_role(school_id, ARRAY['owner','director','pedagogic_director','school_admin','staff']));
  END IF;
  -- student_guardians
  IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE schemaname='public' AND tablename='student_guardians' AND policyname='v3_student_guardians_access') THEN
    CREATE POLICY v3_student_guardians_access ON public.student_guardians FOR ALL TO authenticated
      USING (public.is_platform_admin() OR public.is_parent_of_student(student_id) OR public.has_school_role(school_id, ARRAY['owner','director','pedagogic_director','school_admin','teacher','staff']))
      WITH CHECK (public.is_platform_admin() OR public.has_school_role(school_id, ARRAY['owner','director','pedagogic_director','school_admin','staff']));
  END IF;
  -- enrollments
  IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE schemaname='public' AND tablename='enrollments' AND policyname='v3_enrollments_access') THEN
    CREATE POLICY v3_enrollments_access ON public.enrollments FOR ALL TO authenticated
      USING (public.is_platform_admin() OR public.is_parent_of_student(student_id) OR public.is_student_self(student_id) OR public.has_school_role(school_id, ARRAY['owner','director','pedagogic_director','school_admin','teacher','finance','staff']))
      WITH CHECK (public.is_platform_admin() OR public.has_school_role(school_id, ARRAY['owner','director','pedagogic_director','school_admin','staff']));
  END IF;
  -- admissions
  IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE schemaname='public' AND tablename='admissions' AND policyname='v3_admissions_access') THEN
    CREATE POLICY v3_admissions_access ON public.admissions FOR ALL TO authenticated
      USING (public.is_platform_admin() OR public.has_school_role(school_id, ARRAY['owner','director','pedagogic_director','school_admin','staff']))
      WITH CHECK (public.is_platform_admin() OR public.has_school_role(school_id, ARRAY['owner','director','pedagogic_director','school_admin','staff']));
  END IF;
  -- grade_entries
  IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE schemaname='public' AND tablename='grade_entries' AND policyname='v3_grade_entries_read') THEN
    CREATE POLICY v3_grade_entries_read ON public.grade_entries FOR SELECT TO authenticated
      USING (public.is_platform_admin() OR public.is_parent_of_student(student_id) OR public.is_student_self(student_id) OR public.has_school_role(school_id, ARRAY['owner','director','pedagogic_director','school_admin','teacher','staff']));
  END IF;
  IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE schemaname='public' AND tablename='grade_entries' AND policyname='v3_grade_entries_write') THEN
    CREATE POLICY v3_grade_entries_write ON public.grade_entries FOR ALL TO authenticated
      USING (public.is_platform_admin() OR public.has_school_role(school_id, ARRAY['owner','director','pedagogic_director','school_admin','teacher']))
      WITH CHECK (public.is_platform_admin() OR public.has_school_role(school_id, ARRAY['owner','director','pedagogic_director','school_admin','teacher']));
  END IF;
  -- report_card_snapshots
  IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE schemaname='public' AND tablename='report_card_snapshots' AND policyname='v3_report_cards_read') THEN
    CREATE POLICY v3_report_cards_read ON public.report_card_snapshots FOR SELECT TO authenticated
      USING (public.is_platform_admin() OR public.has_school_role(school_id, ARRAY['owner','director','pedagogic_director','school_admin','teacher','staff']) OR (is_published_to_family = TRUE AND (public.is_parent_of_student(student_id) OR public.is_student_self(student_id))));
  END IF;
  IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE schemaname='public' AND tablename='report_card_snapshots' AND policyname='v3_report_cards_write') THEN
    CREATE POLICY v3_report_cards_write ON public.report_card_snapshots FOR ALL TO authenticated
      USING (public.is_platform_admin() OR public.has_school_role(school_id, ARRAY['owner','director','pedagogic_director','school_admin']))
      WITH CHECK (public.is_platform_admin() OR public.has_school_role(school_id, ARRAY['owner','director','pedagogic_director','school_admin']));
  END IF;
  -- attendance_records
  IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE schemaname='public' AND tablename='attendance_records' AND policyname='v3_attendance_records_read') THEN
    CREATE POLICY v3_attendance_records_read ON public.attendance_records FOR SELECT TO authenticated
      USING (public.is_platform_admin() OR public.is_parent_of_student(student_id) OR public.is_student_self(student_id) OR public.has_school_role(school_id, ARRAY['owner','director','pedagogic_director','school_admin','teacher','staff']));
  END IF;
  IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE schemaname='public' AND tablename='attendance_records' AND policyname='v3_attendance_records_write') THEN
    CREATE POLICY v3_attendance_records_write ON public.attendance_records FOR ALL TO authenticated
      USING (public.is_platform_admin() OR public.has_school_role(school_id, ARRAY['owner','director','pedagogic_director','school_admin','teacher','staff']))
      WITH CHECK (public.is_platform_admin() OR public.has_school_role(school_id, ARRAY['owner','director','pedagogic_director','school_admin','teacher','staff']));
  END IF;
  -- attendance_justifications (parents can submit & read for their children; staff can review)
  IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE schemaname='public' AND tablename='attendance_justifications' AND policyname='v3_attendance_justifications_access') THEN
    CREATE POLICY v3_attendance_justifications_access ON public.attendance_justifications FOR ALL TO authenticated
      USING (public.is_platform_admin() OR submitted_by = auth.uid() OR public.has_school_role(school_id, ARRAY['owner','director','pedagogic_director','school_admin','teacher','staff']))
      WITH CHECK (public.is_platform_admin() OR submitted_by = auth.uid() OR public.has_school_role(school_id, ARRAY['owner','director','pedagogic_director','school_admin','teacher','staff']));
  END IF;
  -- homework_assignments & submissions
  IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE schemaname='public' AND tablename='homework_assignments' AND policyname='v3_homework_assignments_access') THEN
    CREATE POLICY v3_homework_assignments_access ON public.homework_assignments FOR ALL TO authenticated
      USING (public.is_platform_admin() OR public.has_school_membership(school_id))
      WITH CHECK (public.is_platform_admin() OR public.has_school_role(school_id, ARRAY['owner','director','pedagogic_director','school_admin','teacher']));
  END IF;
  IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE schemaname='public' AND tablename='homework_submissions' AND policyname='v3_homework_submissions_access') THEN
    CREATE POLICY v3_homework_submissions_access ON public.homework_submissions FOR ALL TO authenticated
      USING (public.is_platform_admin() OR public.is_student_self(student_id) OR public.is_parent_of_student(student_id) OR public.has_school_role(school_id, ARRAY['owner','director','pedagogic_director','school_admin','teacher']))
      WITH CHECK (public.is_platform_admin() OR public.is_student_self(student_id) OR public.has_school_role(school_id, ARRAY['owner','director','pedagogic_director','school_admin','teacher']));
  END IF;
  -- competency_assessments & discipline_events
  IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE schemaname='public' AND tablename='competency_assessments' AND policyname='v3_competency_access') THEN
    CREATE POLICY v3_competency_access ON public.competency_assessments FOR ALL TO authenticated
      USING (public.is_platform_admin() OR public.is_student_self(student_id) OR public.is_parent_of_student(student_id) OR public.has_school_role(school_id, ARRAY['owner','director','pedagogic_director','school_admin','teacher']))
      WITH CHECK (public.is_platform_admin() OR public.has_school_role(school_id, ARRAY['owner','director','pedagogic_director','school_admin','teacher']));
  END IF;
  IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE schemaname='public' AND tablename='discipline_events' AND policyname='v3_discipline_access') THEN
    CREATE POLICY v3_discipline_access ON public.discipline_events FOR ALL TO authenticated
      USING (public.is_platform_admin() OR public.is_student_self(student_id) OR public.is_parent_of_student(student_id) OR public.has_school_role(school_id, ARRAY['owner','director','pedagogic_director','school_admin','teacher','staff']))
      WITH CHECK (public.is_platform_admin() OR public.has_school_role(school_id, ARRAY['owner','director','pedagogic_director','school_admin','teacher','staff']));
  END IF;
END $$;

-- 9. School Finance Policies (strictly role-scoped to finance/owner/director + parents read own invoices)
DO $$ BEGIN
  IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE schemaname='public' AND tablename='school_fee_schedules' AND policyname='v3_fee_schedules_access') THEN
    CREATE POLICY v3_fee_schedules_access ON public.school_fee_schedules FOR ALL TO authenticated
      USING (public.is_platform_admin() OR public.has_school_membership(school_id))
      WITH CHECK (public.is_platform_admin() OR public.has_school_role(school_id, ARRAY['owner','director','finance','school_admin']));
  END IF;
  IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE schemaname='public' AND tablename='school_scholarships' AND policyname='v3_scholarships_access') THEN
    CREATE POLICY v3_scholarships_access ON public.school_scholarships FOR ALL TO authenticated
      USING (public.is_platform_admin() OR public.is_parent_of_student(student_id) OR public.has_school_role(school_id, ARRAY['owner','director','finance','school_admin']))
      WITH CHECK (public.is_platform_admin() OR public.has_school_role(school_id, ARRAY['owner','director','finance']));
  END IF;
  IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE schemaname='public' AND tablename='school_invoices' AND policyname='v3_school_invoices_access') THEN
    CREATE POLICY v3_school_invoices_access ON public.school_invoices FOR ALL TO authenticated
      USING (public.is_platform_admin() OR public.is_parent_of_student(student_id) OR public.has_school_role(school_id, ARRAY['owner','director','finance','school_admin']))
      WITH CHECK (public.is_platform_admin() OR public.has_school_role(school_id, ARRAY['owner','director','finance','school_admin']));
  END IF;
  IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE schemaname='public' AND tablename='school_payments' AND policyname='v3_school_payments_access') THEN
    CREATE POLICY v3_school_payments_access ON public.school_payments FOR ALL TO authenticated
      USING (public.is_platform_admin() OR public.has_school_role(school_id, ARRAY['owner','director','finance','school_admin']) OR EXISTS (SELECT 1 FROM public.school_invoices si WHERE si.id = school_payments.invoice_id AND public.is_parent_of_student(si.student_id)))
      WITH CHECK (public.is_platform_admin() OR public.has_school_role(school_id, ARRAY['owner','director','finance','school_admin']));
  END IF;
  IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE schemaname='public' AND tablename='school_cash_registers' AND policyname='v3_cash_registers_access') THEN
    CREATE POLICY v3_cash_registers_access ON public.school_cash_registers FOR ALL TO authenticated
      USING (public.is_platform_admin() OR public.has_school_role(school_id, ARRAY['owner','director','finance']))
      WITH CHECK (public.is_platform_admin() OR public.has_school_role(school_id, ARRAY['owner','director','finance']));
  END IF;
  IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE schemaname='public' AND tablename='school_expenses' AND policyname='v3_school_expenses_access') THEN
    CREATE POLICY v3_school_expenses_access ON public.school_expenses FOR ALL TO authenticated
      USING (public.is_platform_admin() OR public.has_school_role(school_id, ARRAY['owner','director','finance','school_admin']))
      WITH CHECK (public.is_platform_admin() OR public.has_school_role(school_id, ARRAY['owner','director','finance','school_admin']));
  END IF;
END $$;

-- 10. Logistics, HR, Communication, Tasks, Docs, Massar Policies
DO $$
DECLARE t TEXT;
BEGIN
  FOREACH t IN ARRAY ARRAY[
    'transport_routes', 'transport_enrollments', 'canteen_menus', 'canteen_reservations',
    'library_books', 'library_loans', 'hr_employees', 'hr_leaves',
    'school_tasks', 'school_documents', 'massar_import_batches'
  ] LOOP
    IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE schemaname='public' AND tablename=t AND policyname='v3_tenant_staff_read') THEN
      EXECUTE format(
        'CREATE POLICY v3_tenant_staff_read ON public.%I FOR SELECT TO authenticated USING (public.is_platform_admin() OR public.has_school_membership(school_id))',
        t
      );
    END IF;
    IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE schemaname='public' AND tablename=t AND policyname='v3_tenant_manager_write') THEN
      EXECUTE format(
        'CREATE POLICY v3_tenant_manager_write ON public.%I FOR ALL TO authenticated USING (public.is_platform_admin() OR public.has_school_role(school_id, ARRAY[''owner'',''director'',''pedagogic_director'',''school_admin'',''staff''])) WITH CHECK (public.is_platform_admin() OR public.has_school_role(school_id, ARRAY[''owner'',''director'',''pedagogic_director'',''school_admin'',''staff'']))',
        t
      );
    END IF;
  END LOOP;

  IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE schemaname='public' AND tablename='messages' AND policyname='v3_messages_access') THEN
    CREATE POLICY v3_messages_access ON public.messages FOR ALL TO authenticated
      USING (public.is_platform_admin() OR (public.has_school_membership(school_id) AND (is_announcement = TRUE OR sender_user_id = auth.uid() OR recipient_user_id = auth.uid() OR public.is_school_owner(school_id))))
      WITH CHECK (public.is_platform_admin() OR (public.has_school_membership(school_id) AND sender_user_id = auth.uid()));
  END IF;
END $$;
