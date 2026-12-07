-- Live RLS definitions; review before exposing DEV API.
ALTER TABLE public.academic_years ENABLE ROW LEVEL SECURITY;

ALTER TABLE public.admissions ENABLE ROW LEVEL SECURITY;

ALTER TABLE public.announcement_targets ENABLE ROW LEVEL SECURITY;

ALTER TABLE public.announcements ENABLE ROW LEVEL SECURITY;

ALTER TABLE public.approval_requests ENABLE ROW LEVEL SECURITY;

ALTER TABLE public.attendance ENABLE ROW LEVEL SECURITY;

ALTER TABLE public.attendance_justifications ENABLE ROW LEVEL SECURITY;

ALTER TABLE public.attendance_records ENABLE ROW LEVEL SECURITY;

ALTER TABLE public.audit_logs ENABLE ROW LEVEL SECURITY;

ALTER TABLE public.bus_assignments ENABLE ROW LEVEL SECURITY;

ALTER TABLE public.bus_lines ENABLE ROW LEVEL SECURITY;

ALTER TABLE public.bus_stops ENABLE ROW LEVEL SECURITY;

ALTER TABLE public.canteen_attendance ENABLE ROW LEVEL SECURITY;

ALTER TABLE public.canteen_menus ENABLE ROW LEVEL SECURITY;

ALTER TABLE public.canteen_plans ENABLE ROW LEVEL SECURITY;

ALTER TABLE public.canteen_reservations ENABLE ROW LEVEL SECURITY;

ALTER TABLE public.class_subject_coefficients ENABLE ROW LEVEL SECURITY;

ALTER TABLE public.class_subjects ENABLE ROW LEVEL SECURITY;

ALTER TABLE public.classes ENABLE ROW LEVEL SECURITY;

ALTER TABLE public.competency_assessments ENABLE ROW LEVEL SECURITY;

ALTER TABLE public.delegations ENABLE ROW LEVEL SECURITY;

ALTER TABLE public.discipline_events ENABLE ROW LEVEL SECURITY;

ALTER TABLE public.enrollments ENABLE ROW LEVEL SECURITY;

ALTER TABLE public.evaluations ENABLE ROW LEVEL SECURITY;

ALTER TABLE public.fee_class_prices ENABLE ROW LEVEL SECURITY;

ALTER TABLE public.fee_types ENABLE ROW LEVEL SECURITY;

ALTER TABLE public.grade_entries ENABLE ROW LEVEL SECURITY;

ALTER TABLE public.grades ENABLE ROW LEVEL SECURITY;

ALTER TABLE public.guardian_relationships ENABLE ROW LEVEL SECURITY;

ALTER TABLE public.guardians ENABLE ROW LEVEL SECURITY;

ALTER TABLE public.homework_assignments ENABLE ROW LEVEL SECURITY;

ALTER TABLE public.homework_submissions ENABLE ROW LEVEL SECURITY;

ALTER TABLE public.hr_employees ENABLE ROW LEVEL SECURITY;

ALTER TABLE public.hr_leaves ENABLE ROW LEVEL SECURITY;

ALTER TABLE public.invoices ENABLE ROW LEVEL SECURITY;

ALTER TABLE public.legal_articles ENABLE ROW LEVEL SECURITY;

ALTER TABLE public.library_books ENABLE ROW LEVEL SECURITY;

ALTER TABLE public.library_loans ENABLE ROW LEVEL SECURITY;

ALTER TABLE public.massar_import_batches ENABLE ROW LEVEL SECURITY;

ALTER TABLE public.memberships ENABLE ROW LEVEL SECURITY;

ALTER TABLE public.messages ENABLE ROW LEVEL SECURITY;

ALTER TABLE public.modules ENABLE ROW LEVEL SECURITY;

ALTER TABLE public.notifications_log ENABLE ROW LEVEL SECURITY;

ALTER TABLE public.payments ENABLE ROW LEVEL SECURITY;

ALTER TABLE public.platform_admins ENABLE ROW LEVEL SECURITY;

ALTER TABLE public.platform_billing_documents ENABLE ROW LEVEL SECURITY;

ALTER TABLE public.platform_plans ENABLE ROW LEVEL SECURITY;

ALTER TABLE public.platform_subscriptions ENABLE ROW LEVEL SECURITY;

ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;

ALTER TABLE public.report_card_snapshots ENABLE ROW LEVEL SECURITY;

ALTER TABLE public.role_permissions ENABLE ROW LEVEL SECURITY;

ALTER TABLE public.rooms ENABLE ROW LEVEL SECURITY;

ALTER TABLE public.saas_invoices ENABLE ROW LEVEL SECURITY;

ALTER TABLE public.saas_payments ENABLE ROW LEVEL SECURITY;

ALTER TABLE public.saas_plans ENABLE ROW LEVEL SECURITY;

ALTER TABLE public.saas_prospects ENABLE ROW LEVEL SECURITY;

ALTER TABLE public.saas_subscriptions ENABLE ROW LEVEL SECURITY;

ALTER TABLE public.saas_support_tickets ENABLE ROW LEVEL SECURITY;

ALTER TABLE public.school_branding ENABLE ROW LEVEL SECURITY;

ALTER TABLE public.school_cash_registers ENABLE ROW LEVEL SECURITY;

ALTER TABLE public.school_documents ENABLE ROW LEVEL SECURITY;

ALTER TABLE public.school_expenses ENABLE ROW LEVEL SECURITY;

ALTER TABLE public.school_fee_schedules ENABLE ROW LEVEL SECURITY;

ALTER TABLE public.school_groups ENABLE ROW LEVEL SECURITY;

ALTER TABLE public.school_invoices ENABLE ROW LEVEL SECURITY;

ALTER TABLE public.school_membership_audit ENABLE ROW LEVEL SECURITY;

ALTER TABLE public.school_memberships ENABLE ROW LEVEL SECURITY;

ALTER TABLE public.school_modules ENABLE ROW LEVEL SECURITY;

ALTER TABLE public.school_payments ENABLE ROW LEVEL SECURITY;

ALTER TABLE public.school_roles ENABLE ROW LEVEL SECURITY;

ALTER TABLE public.school_scholarships ENABLE ROW LEVEL SECURITY;

ALTER TABLE public.school_tasks ENABLE ROW LEVEL SECURITY;

ALTER TABLE public.schools ENABLE ROW LEVEL SECURITY;

ALTER TABLE public.student_canteen_subscriptions ENABLE ROW LEVEL SECURITY;

ALTER TABLE public.student_enrollments ENABLE ROW LEVEL SECURITY;

ALTER TABLE public.student_guardians ENABLE ROW LEVEL SECURITY;

ALTER TABLE public.students ENABLE ROW LEVEL SECURITY;

ALTER TABLE public.subjects ENABLE ROW LEVEL SECURITY;

ALTER TABLE public.teachers ENABLE ROW LEVEL SECURITY;

ALTER TABLE public.timetable_slots ENABLE ROW LEVEL SECURITY;

ALTER TABLE public.transport_enrollments ENABLE ROW LEVEL SECURITY;

ALTER TABLE public.transport_routes ENABLE ROW LEVEL SECURITY;

ALTER TABLE public.user_modules ENABLE ROW LEVEL SECURITY;

ALTER TABLE public.user_profiles ENABLE ROW LEVEL SECURITY;

ALTER TABLE public.v1_grade_revisions ENABLE ROW LEVEL SECURITY;

ALTER TABLE public.v1_platform_school_audit ENABLE ROW LEVEL SECURITY;

ALTER TABLE public.v2_platform_audit ENABLE ROW LEVEL SECURITY;

CREATE POLICY v1_membership_read ON public.academic_years AS PERMISSIVE FOR SELECT TO authenticated USING ((EXISTS ( SELECT 1
   FROM school_memberships m
  WHERE ((m.school_id = academic_years.school_id) AND (m.user_id = ( SELECT auth.uid() AS uid)) AND (m.status = 'active'::text) AND (m.effective_from <= now()) AND ((m.effective_to IS NULL) OR (m.effective_to > now())) AND (m.role = ANY (ARRAY['school_admin'::text, 'director'::text, 'staff'::text, 'finance'::text]))))));

CREATE POLICY v3_academic_years_manage ON public.academic_years AS PERMISSIVE FOR ALL TO authenticated USING ((is_platform_admin() OR has_school_membership(school_id))) WITH CHECK ((is_platform_admin() OR is_school_owner(school_id) OR has_school_role(school_id, ARRAY['owner'::text, 'director'::text, 'pedagogic_director'::text, 'school_admin'::text])));

CREATE POLICY v3_admissions_access ON public.admissions AS PERMISSIVE FOR ALL TO authenticated USING ((is_platform_admin() OR has_school_role(school_id, ARRAY['owner'::text, 'director'::text, 'pedagogic_director'::text, 'school_admin'::text, 'staff'::text]))) WITH CHECK ((is_platform_admin() OR has_school_role(school_id, ARRAY['owner'::text, 'director'::text, 'pedagogic_director'::text, 'school_admin'::text, 'staff'::text])));

CREATE POLICY "P0 managers delete announcement_targets" ON public.announcement_targets AS PERMISSIVE FOR DELETE TO PUBLIC USING (is_school_manager(school_id));

CREATE POLICY "P0 managers insert announcement_targets" ON public.announcement_targets AS PERMISSIVE FOR INSERT TO PUBLIC WITH CHECK (is_school_manager(school_id));

CREATE POLICY "P0 managers update announcement_targets" ON public.announcement_targets AS PERMISSIVE FOR UPDATE TO PUBLIC USING (is_school_manager(school_id)) WITH CHECK (is_school_manager(school_id));

CREATE POLICY "P0 staff read announcement_targets" ON public.announcement_targets AS PERMISSIVE FOR SELECT TO PUBLIC USING ((is_super_admin() OR is_school_staff(school_id)));

CREATE POLICY v1_active_tenant_boundary ON public.announcement_targets AS RESTRICTIVE FOR ALL TO authenticated USING ((EXISTS ( SELECT 1
   FROM school_memberships m
  WHERE ((m.school_id = announcement_targets.school_id) AND (m.user_id = ( SELECT auth.uid() AS uid)) AND (m.status = 'active'::text) AND (m.effective_from <= now()) AND ((m.effective_to IS NULL) OR (m.effective_to > now())))))) WITH CHECK ((EXISTS ( SELECT 1
   FROM school_memberships m
  WHERE ((m.school_id = announcement_targets.school_id) AND (m.user_id = ( SELECT auth.uid() AS uid)) AND (m.status = 'active'::text) AND (m.effective_from <= now()) AND ((m.effective_to IS NULL) OR (m.effective_to > now()))))));

CREATE POLICY "P0 managers delete announcements" ON public.announcements AS PERMISSIVE FOR DELETE TO PUBLIC USING (is_school_manager(school_id));

CREATE POLICY "P0 managers insert announcements" ON public.announcements AS PERMISSIVE FOR INSERT TO PUBLIC WITH CHECK (is_school_manager(school_id));

CREATE POLICY "P0 managers update announcements" ON public.announcements AS PERMISSIVE FOR UPDATE TO PUBLIC USING (is_school_manager(school_id)) WITH CHECK (is_school_manager(school_id));

CREATE POLICY "P0 staff read announcements" ON public.announcements AS PERMISSIVE FOR SELECT TO PUBLIC USING ((is_super_admin() OR is_school_staff(school_id)));

CREATE POLICY v1_active_tenant_boundary ON public.announcements AS RESTRICTIVE FOR ALL TO authenticated USING ((EXISTS ( SELECT 1
   FROM school_memberships m
  WHERE ((m.school_id = announcements.school_id) AND (m.user_id = ( SELECT auth.uid() AS uid)) AND (m.status = 'active'::text) AND (m.effective_from <= now()) AND ((m.effective_to IS NULL) OR (m.effective_to > now())))))) WITH CHECK ((EXISTS ( SELECT 1
   FROM school_memberships m
  WHERE ((m.school_id = announcements.school_id) AND (m.user_id = ( SELECT auth.uid() AS uid)) AND (m.status = 'active'::text) AND (m.effective_from <= now()) AND ((m.effective_to IS NULL) OR (m.effective_to > now()))))));

CREATE POLICY v3_approval_requests_access ON public.approval_requests AS PERMISSIVE FOR ALL TO authenticated USING ((((domain = 'saas'::approval_domain) AND is_platform_admin()) OR ((domain = 'school'::approval_domain) AND (is_platform_admin() OR is_school_owner(school_id) OR has_school_membership(school_id))))) WITH CHECK ((((domain = 'saas'::approval_domain) AND is_platform_admin()) OR ((domain = 'school'::approval_domain) AND (is_platform_admin() OR is_school_owner(school_id) OR has_school_membership(school_id)))));

CREATE POLICY "School members can delete attendance" ON public.attendance AS PERMISSIVE FOR DELETE TO PUBLIC USING ((EXISTS ( SELECT 1
   FROM user_profiles up
  WHERE ((up.user_id = auth.uid()) AND (up.school_id = attendance.school_id)))));

CREATE POLICY "School members can insert attendance" ON public.attendance AS PERMISSIVE FOR INSERT TO PUBLIC WITH CHECK ((EXISTS ( SELECT 1
   FROM user_profiles up
  WHERE ((up.user_id = auth.uid()) AND (up.school_id = attendance.school_id)))));

CREATE POLICY "School members can read attendance" ON public.attendance AS PERMISSIVE FOR SELECT TO PUBLIC USING ((is_super_admin() OR (EXISTS ( SELECT 1
   FROM user_profiles up
  WHERE ((up.user_id = auth.uid()) AND (up.school_id = attendance.school_id))))));

CREATE POLICY "School members can update attendance" ON public.attendance AS PERMISSIVE FOR UPDATE TO PUBLIC USING ((EXISTS ( SELECT 1
   FROM user_profiles up
  WHERE ((up.user_id = auth.uid()) AND (up.school_id = attendance.school_id)))));

CREATE POLICY v1_active_tenant_boundary ON public.attendance AS RESTRICTIVE FOR ALL TO authenticated USING ((EXISTS ( SELECT 1
   FROM school_memberships m
  WHERE ((m.school_id = attendance.school_id) AND (m.user_id = ( SELECT auth.uid() AS uid)) AND (m.status = 'active'::text) AND (m.effective_from <= now()) AND ((m.effective_to IS NULL) OR (m.effective_to > now())))))) WITH CHECK ((EXISTS ( SELECT 1
   FROM school_memberships m
  WHERE ((m.school_id = attendance.school_id) AND (m.user_id = ( SELECT auth.uid() AS uid)) AND (m.status = 'active'::text) AND (m.effective_from <= now()) AND ((m.effective_to IS NULL) OR (m.effective_to > now()))))));

CREATE POLICY v3_attendance_staff_delete_guard ON public.attendance AS RESTRICTIVE FOR DELETE TO authenticated USING ((is_platform_admin() OR is_school_owner(school_id)));

CREATE POLICY v3_attendance_staff_insert_guard ON public.attendance AS RESTRICTIVE FOR INSERT TO authenticated WITH CHECK ((is_platform_admin() OR is_school_owner(school_id) OR has_school_role(school_id, ARRAY['owner'::text, 'director'::text, 'pedagogic_director'::text, 'school_admin'::text, 'teacher'::text, 'staff'::text])));

CREATE POLICY v3_attendance_staff_update_guard ON public.attendance AS RESTRICTIVE FOR UPDATE TO authenticated USING ((is_platform_admin() OR is_school_owner(school_id) OR has_school_role(school_id, ARRAY['owner'::text, 'director'::text, 'pedagogic_director'::text, 'school_admin'::text, 'teacher'::text, 'staff'::text]))) WITH CHECK ((is_platform_admin() OR is_school_owner(school_id) OR has_school_role(school_id, ARRAY['owner'::text, 'director'::text, 'pedagogic_director'::text, 'school_admin'::text, 'teacher'::text, 'staff'::text])));

CREATE POLICY v3_attendance_justifications_access ON public.attendance_justifications AS PERMISSIVE FOR ALL TO authenticated USING ((is_platform_admin() OR (submitted_by = auth.uid()) OR has_school_role(school_id, ARRAY['owner'::text, 'director'::text, 'pedagogic_director'::text, 'school_admin'::text, 'teacher'::text, 'staff'::text]))) WITH CHECK ((is_platform_admin() OR (submitted_by = auth.uid()) OR has_school_role(school_id, ARRAY['owner'::text, 'director'::text, 'pedagogic_director'::text, 'school_admin'::text, 'teacher'::text, 'staff'::text])));

CREATE POLICY v3_attendance_records_read ON public.attendance_records AS PERMISSIVE FOR SELECT TO authenticated USING ((is_platform_admin() OR is_parent_of_student(student_id) OR is_student_self(student_id) OR has_school_role(school_id, ARRAY['owner'::text, 'director'::text, 'pedagogic_director'::text, 'school_admin'::text, 'teacher'::text, 'staff'::text])));

CREATE POLICY v3_attendance_records_write ON public.attendance_records AS PERMISSIVE FOR ALL TO authenticated USING ((is_platform_admin() OR has_school_role(school_id, ARRAY['owner'::text, 'director'::text, 'pedagogic_director'::text, 'school_admin'::text, 'teacher'::text, 'staff'::text]))) WITH CHECK ((is_platform_admin() OR has_school_role(school_id, ARRAY['owner'::text, 'director'::text, 'pedagogic_director'::text, 'school_admin'::text, 'teacher'::text, 'staff'::text])));

CREATE POLICY v3_audit_logs_insert ON public.audit_logs AS PERMISSIVE FOR INSERT TO authenticated WITH CHECK (((actor_user_id = auth.uid()) AND (is_platform_admin() OR ((school_id IS NOT NULL) AND has_school_membership(school_id)))));

CREATE POLICY v3_audit_logs_read ON public.audit_logs AS PERMISSIVE FOR SELECT TO authenticated USING ((((domain = 'saas'::approval_domain) AND is_platform_admin()) OR ((domain = 'school'::approval_domain) AND (school_id IS NOT NULL) AND (is_platform_admin() OR is_school_owner(school_id)))));

CREATE POLICY "P0 managers delete bus_assignments" ON public.bus_assignments AS PERMISSIVE FOR DELETE TO PUBLIC USING (is_school_manager(school_id));

CREATE POLICY "P0 managers insert bus_assignments" ON public.bus_assignments AS PERMISSIVE FOR INSERT TO PUBLIC WITH CHECK (is_school_manager(school_id));

CREATE POLICY "P0 managers update bus_assignments" ON public.bus_assignments AS PERMISSIVE FOR UPDATE TO PUBLIC USING (is_school_manager(school_id)) WITH CHECK (is_school_manager(school_id));

CREATE POLICY "P0 staff read bus_assignments" ON public.bus_assignments AS PERMISSIVE FOR SELECT TO PUBLIC USING ((is_super_admin() OR is_school_staff(school_id)));

CREATE POLICY v1_active_tenant_boundary ON public.bus_assignments AS RESTRICTIVE FOR ALL TO authenticated USING ((EXISTS ( SELECT 1
   FROM school_memberships m
  WHERE ((m.school_id = bus_assignments.school_id) AND (m.user_id = ( SELECT auth.uid() AS uid)) AND (m.status = 'active'::text) AND (m.effective_from <= now()) AND ((m.effective_to IS NULL) OR (m.effective_to > now())))))) WITH CHECK ((EXISTS ( SELECT 1
   FROM school_memberships m
  WHERE ((m.school_id = bus_assignments.school_id) AND (m.user_id = ( SELECT auth.uid() AS uid)) AND (m.status = 'active'::text) AND (m.effective_from <= now()) AND ((m.effective_to IS NULL) OR (m.effective_to > now()))))));

CREATE POLICY "P0 managers delete bus_lines" ON public.bus_lines AS PERMISSIVE FOR DELETE TO PUBLIC USING (is_school_manager(school_id));

CREATE POLICY "P0 managers insert bus_lines" ON public.bus_lines AS PERMISSIVE FOR INSERT TO PUBLIC WITH CHECK (is_school_manager(school_id));

CREATE POLICY "P0 managers update bus_lines" ON public.bus_lines AS PERMISSIVE FOR UPDATE TO PUBLIC USING (is_school_manager(school_id)) WITH CHECK (is_school_manager(school_id));

CREATE POLICY "P0 staff read bus_lines" ON public.bus_lines AS PERMISSIVE FOR SELECT TO PUBLIC USING ((is_super_admin() OR is_school_staff(school_id)));

CREATE POLICY v1_active_tenant_boundary ON public.bus_lines AS RESTRICTIVE FOR ALL TO authenticated USING ((EXISTS ( SELECT 1
   FROM school_memberships m
  WHERE ((m.school_id = bus_lines.school_id) AND (m.user_id = ( SELECT auth.uid() AS uid)) AND (m.status = 'active'::text) AND (m.effective_from <= now()) AND ((m.effective_to IS NULL) OR (m.effective_to > now())))))) WITH CHECK ((EXISTS ( SELECT 1
   FROM school_memberships m
  WHERE ((m.school_id = bus_lines.school_id) AND (m.user_id = ( SELECT auth.uid() AS uid)) AND (m.status = 'active'::text) AND (m.effective_from <= now()) AND ((m.effective_to IS NULL) OR (m.effective_to > now()))))));

CREATE POLICY "P0 managers delete bus_stops" ON public.bus_stops AS PERMISSIVE FOR DELETE TO PUBLIC USING (is_school_manager(school_id));

CREATE POLICY "P0 managers insert bus_stops" ON public.bus_stops AS PERMISSIVE FOR INSERT TO PUBLIC WITH CHECK (is_school_manager(school_id));

CREATE POLICY "P0 managers update bus_stops" ON public.bus_stops AS PERMISSIVE FOR UPDATE TO PUBLIC USING (is_school_manager(school_id)) WITH CHECK (is_school_manager(school_id));

CREATE POLICY "P0 staff read bus_stops" ON public.bus_stops AS PERMISSIVE FOR SELECT TO PUBLIC USING ((is_super_admin() OR is_school_staff(school_id)));

CREATE POLICY v1_active_tenant_boundary ON public.bus_stops AS RESTRICTIVE FOR ALL TO authenticated USING ((EXISTS ( SELECT 1
   FROM school_memberships m
  WHERE ((m.school_id = bus_stops.school_id) AND (m.user_id = ( SELECT auth.uid() AS uid)) AND (m.status = 'active'::text) AND (m.effective_from <= now()) AND ((m.effective_to IS NULL) OR (m.effective_to > now())))))) WITH CHECK ((EXISTS ( SELECT 1
   FROM school_memberships m
  WHERE ((m.school_id = bus_stops.school_id) AND (m.user_id = ( SELECT auth.uid() AS uid)) AND (m.status = 'active'::text) AND (m.effective_from <= now()) AND ((m.effective_to IS NULL) OR (m.effective_to > now()))))));

CREATE POLICY "P0 managers delete canteen_attendance" ON public.canteen_attendance AS PERMISSIVE FOR DELETE TO PUBLIC USING (is_school_manager(school_id));

CREATE POLICY "P0 managers insert canteen_attendance" ON public.canteen_attendance AS PERMISSIVE FOR INSERT TO PUBLIC WITH CHECK (is_school_manager(school_id));

CREATE POLICY "P0 managers update canteen_attendance" ON public.canteen_attendance AS PERMISSIVE FOR UPDATE TO PUBLIC USING (is_school_manager(school_id)) WITH CHECK (is_school_manager(school_id));

CREATE POLICY "P0 staff read canteen_attendance" ON public.canteen_attendance AS PERMISSIVE FOR SELECT TO PUBLIC USING ((is_super_admin() OR is_school_staff(school_id)));

CREATE POLICY v1_active_tenant_boundary ON public.canteen_attendance AS RESTRICTIVE FOR ALL TO authenticated USING ((EXISTS ( SELECT 1
   FROM school_memberships m
  WHERE ((m.school_id = canteen_attendance.school_id) AND (m.user_id = ( SELECT auth.uid() AS uid)) AND (m.status = 'active'::text) AND (m.effective_from <= now()) AND ((m.effective_to IS NULL) OR (m.effective_to > now())))))) WITH CHECK ((EXISTS ( SELECT 1
   FROM school_memberships m
  WHERE ((m.school_id = canteen_attendance.school_id) AND (m.user_id = ( SELECT auth.uid() AS uid)) AND (m.status = 'active'::text) AND (m.effective_from <= now()) AND ((m.effective_to IS NULL) OR (m.effective_to > now()))))));

CREATE POLICY v3_tenant_manager_write ON public.canteen_menus AS PERMISSIVE FOR ALL TO authenticated USING ((is_platform_admin() OR has_school_role(school_id, ARRAY['owner'::text, 'director'::text, 'pedagogic_director'::text, 'school_admin'::text, 'staff'::text]))) WITH CHECK ((is_platform_admin() OR has_school_role(school_id, ARRAY['owner'::text, 'director'::text, 'pedagogic_director'::text, 'school_admin'::text, 'staff'::text])));

CREATE POLICY v3_tenant_staff_read ON public.canteen_menus AS PERMISSIVE FOR SELECT TO authenticated USING ((is_platform_admin() OR has_school_membership(school_id)));

CREATE POLICY "P0 managers delete canteen_plans" ON public.canteen_plans AS PERMISSIVE FOR DELETE TO PUBLIC USING (is_school_manager(school_id));

CREATE POLICY "P0 managers insert canteen_plans" ON public.canteen_plans AS PERMISSIVE FOR INSERT TO PUBLIC WITH CHECK (is_school_manager(school_id));

CREATE POLICY "P0 managers update canteen_plans" ON public.canteen_plans AS PERMISSIVE FOR UPDATE TO PUBLIC USING (is_school_manager(school_id)) WITH CHECK (is_school_manager(school_id));

CREATE POLICY "P0 staff read canteen_plans" ON public.canteen_plans AS PERMISSIVE FOR SELECT TO PUBLIC USING ((is_super_admin() OR is_school_staff(school_id)));

CREATE POLICY v1_active_tenant_boundary ON public.canteen_plans AS RESTRICTIVE FOR ALL TO authenticated USING ((EXISTS ( SELECT 1
   FROM school_memberships m
  WHERE ((m.school_id = canteen_plans.school_id) AND (m.user_id = ( SELECT auth.uid() AS uid)) AND (m.status = 'active'::text) AND (m.effective_from <= now()) AND ((m.effective_to IS NULL) OR (m.effective_to > now())))))) WITH CHECK ((EXISTS ( SELECT 1
   FROM school_memberships m
  WHERE ((m.school_id = canteen_plans.school_id) AND (m.user_id = ( SELECT auth.uid() AS uid)) AND (m.status = 'active'::text) AND (m.effective_from <= now()) AND ((m.effective_to IS NULL) OR (m.effective_to > now()))))));

CREATE POLICY v3_tenant_manager_write ON public.canteen_reservations AS PERMISSIVE FOR ALL TO authenticated USING ((is_platform_admin() OR has_school_role(school_id, ARRAY['owner'::text, 'director'::text, 'pedagogic_director'::text, 'school_admin'::text, 'staff'::text]))) WITH CHECK ((is_platform_admin() OR has_school_role(school_id, ARRAY['owner'::text, 'director'::text, 'pedagogic_director'::text, 'school_admin'::text, 'staff'::text])));

CREATE POLICY v3_tenant_staff_read ON public.canteen_reservations AS PERMISSIVE FOR SELECT TO authenticated USING ((is_platform_admin() OR has_school_membership(school_id)));

CREATE POLICY v3_csc_tenant ON public.class_subject_coefficients AS PERMISSIVE FOR ALL TO authenticated USING ((is_platform_admin() OR has_school_membership(school_id))) WITH CHECK ((is_platform_admin() OR is_school_owner(school_id) OR has_school_role(school_id, ARRAY['owner'::text, 'director'::text, 'pedagogic_director'::text, 'school_admin'::text])));

CREATE POLICY "P0 managers delete class_subjects" ON public.class_subjects AS PERMISSIVE FOR DELETE TO PUBLIC USING (is_school_manager(school_id));

CREATE POLICY "P0 managers insert class_subjects" ON public.class_subjects AS PERMISSIVE FOR INSERT TO PUBLIC WITH CHECK (is_school_manager(school_id));

CREATE POLICY "P0 managers update class_subjects" ON public.class_subjects AS PERMISSIVE FOR UPDATE TO PUBLIC USING (is_school_manager(school_id)) WITH CHECK (is_school_manager(school_id));

CREATE POLICY "P0 staff read class_subjects" ON public.class_subjects AS PERMISSIVE FOR SELECT TO PUBLIC USING ((is_super_admin() OR is_school_staff(school_id)));

CREATE POLICY v1_active_tenant_boundary ON public.class_subjects AS RESTRICTIVE FOR ALL TO authenticated USING ((EXISTS ( SELECT 1
   FROM school_memberships m
  WHERE ((m.school_id = class_subjects.school_id) AND (m.user_id = ( SELECT auth.uid() AS uid)) AND (m.status = 'active'::text) AND (m.effective_from <= now()) AND ((m.effective_to IS NULL) OR (m.effective_to > now())))))) WITH CHECK ((EXISTS ( SELECT 1
   FROM school_memberships m
  WHERE ((m.school_id = class_subjects.school_id) AND (m.user_id = ( SELECT auth.uid() AS uid)) AND (m.status = 'active'::text) AND (m.effective_from <= now()) AND ((m.effective_to IS NULL) OR (m.effective_to > now()))))));

CREATE POLICY "School members can delete classes" ON public.classes AS PERMISSIVE FOR DELETE TO PUBLIC USING (is_school_member(school_id));

CREATE POLICY "School members can insert classes" ON public.classes AS PERMISSIVE FOR INSERT TO PUBLIC WITH CHECK (is_school_member(school_id));

CREATE POLICY "School members can read classes" ON public.classes AS PERMISSIVE FOR SELECT TO PUBLIC USING ((is_super_admin() OR is_school_member(school_id)));

CREATE POLICY "School members can update classes" ON public.classes AS PERMISSIVE FOR UPDATE TO PUBLIC USING (is_school_member(school_id)) WITH CHECK (is_school_member(school_id));

CREATE POLICY v1_active_tenant_boundary ON public.classes AS RESTRICTIVE FOR ALL TO authenticated USING ((EXISTS ( SELECT 1
   FROM school_memberships m
  WHERE ((m.school_id = classes.school_id) AND (m.user_id = ( SELECT auth.uid() AS uid)) AND (m.status = 'active'::text) AND (m.effective_from <= now()) AND ((m.effective_to IS NULL) OR (m.effective_to > now())))))) WITH CHECK ((EXISTS ( SELECT 1
   FROM school_memberships m
  WHERE ((m.school_id = classes.school_id) AND (m.user_id = ( SELECT auth.uid() AS uid)) AND (m.status = 'active'::text) AND (m.effective_from <= now()) AND ((m.effective_to IS NULL) OR (m.effective_to > now()))))));

CREATE POLICY v3_competency_access ON public.competency_assessments AS PERMISSIVE FOR ALL TO authenticated USING ((is_platform_admin() OR is_student_self(student_id) OR is_parent_of_student(student_id) OR has_school_role(school_id, ARRAY['owner'::text, 'director'::text, 'pedagogic_director'::text, 'school_admin'::text, 'teacher'::text]))) WITH CHECK ((is_platform_admin() OR has_school_role(school_id, ARRAY['owner'::text, 'director'::text, 'pedagogic_director'::text, 'school_admin'::text, 'teacher'::text])));

CREATE POLICY v3_delegations_access ON public.delegations AS PERMISSIVE FOR ALL TO authenticated USING ((is_platform_admin() OR is_school_owner(school_id) OR (delegator_user_id = auth.uid()) OR (delegate_user_id = auth.uid()))) WITH CHECK ((is_platform_admin() OR is_school_owner(school_id) OR (delegator_user_id = auth.uid())));

CREATE POLICY v3_discipline_access ON public.discipline_events AS PERMISSIVE FOR ALL TO authenticated USING ((is_platform_admin() OR is_student_self(student_id) OR is_parent_of_student(student_id) OR has_school_role(school_id, ARRAY['owner'::text, 'director'::text, 'pedagogic_director'::text, 'school_admin'::text, 'teacher'::text, 'staff'::text]))) WITH CHECK ((is_platform_admin() OR has_school_role(school_id, ARRAY['owner'::text, 'director'::text, 'pedagogic_director'::text, 'school_admin'::text, 'teacher'::text, 'staff'::text])));

CREATE POLICY v3_enrollments_access ON public.enrollments AS PERMISSIVE FOR ALL TO authenticated USING ((is_platform_admin() OR is_parent_of_student(student_id) OR is_student_self(student_id) OR has_school_role(school_id, ARRAY['owner'::text, 'director'::text, 'pedagogic_director'::text, 'school_admin'::text, 'teacher'::text, 'finance'::text, 'staff'::text]))) WITH CHECK ((is_platform_admin() OR has_school_role(school_id, ARRAY['owner'::text, 'director'::text, 'pedagogic_director'::text, 'school_admin'::text, 'staff'::text])));

CREATE POLICY "P0 managers delete evaluations" ON public.evaluations AS PERMISSIVE FOR DELETE TO PUBLIC USING (is_school_manager(school_id));

CREATE POLICY "P0 managers insert evaluations" ON public.evaluations AS PERMISSIVE FOR INSERT TO PUBLIC WITH CHECK (is_school_manager(school_id));

CREATE POLICY "P0 managers update evaluations" ON public.evaluations AS PERMISSIVE FOR UPDATE TO PUBLIC USING (is_school_manager(school_id)) WITH CHECK (is_school_manager(school_id));

CREATE POLICY "P0 staff read evaluations" ON public.evaluations AS PERMISSIVE FOR SELECT TO PUBLIC USING ((is_super_admin() OR is_school_staff(school_id)));

CREATE POLICY v1_active_tenant_boundary ON public.evaluations AS RESTRICTIVE FOR ALL TO authenticated USING ((EXISTS ( SELECT 1
   FROM school_memberships m
  WHERE ((m.school_id = evaluations.school_id) AND (m.user_id = ( SELECT auth.uid() AS uid)) AND (m.status = 'active'::text) AND (m.effective_from <= now()) AND ((m.effective_to IS NULL) OR (m.effective_to > now())))))) WITH CHECK ((EXISTS ( SELECT 1
   FROM school_memberships m
  WHERE ((m.school_id = evaluations.school_id) AND (m.user_id = ( SELECT auth.uid() AS uid)) AND (m.status = 'active'::text) AND (m.effective_from <= now()) AND ((m.effective_to IS NULL) OR (m.effective_to > now()))))));

CREATE POLICY "P0 managers delete fee_class_prices" ON public.fee_class_prices AS PERMISSIVE FOR DELETE TO PUBLIC USING (is_school_manager(school_id));

CREATE POLICY "P0 managers insert fee_class_prices" ON public.fee_class_prices AS PERMISSIVE FOR INSERT TO PUBLIC WITH CHECK (is_school_manager(school_id));

CREATE POLICY "P0 managers update fee_class_prices" ON public.fee_class_prices AS PERMISSIVE FOR UPDATE TO PUBLIC USING (is_school_manager(school_id)) WITH CHECK (is_school_manager(school_id));

CREATE POLICY "P0 staff read fee_class_prices" ON public.fee_class_prices AS PERMISSIVE FOR SELECT TO PUBLIC USING ((is_super_admin() OR is_school_staff(school_id)));

CREATE POLICY v1_active_tenant_boundary ON public.fee_class_prices AS RESTRICTIVE FOR ALL TO authenticated USING ((EXISTS ( SELECT 1
   FROM school_memberships m
  WHERE ((m.school_id = fee_class_prices.school_id) AND (m.user_id = ( SELECT auth.uid() AS uid)) AND (m.status = 'active'::text) AND (m.effective_from <= now()) AND ((m.effective_to IS NULL) OR (m.effective_to > now())))))) WITH CHECK ((EXISTS ( SELECT 1
   FROM school_memberships m
  WHERE ((m.school_id = fee_class_prices.school_id) AND (m.user_id = ( SELECT auth.uid() AS uid)) AND (m.status = 'active'::text) AND (m.effective_from <= now()) AND ((m.effective_to IS NULL) OR (m.effective_to > now()))))));

CREATE POLICY v1_finance_role_boundary ON public.fee_class_prices AS RESTRICTIVE FOR ALL TO authenticated USING ((EXISTS ( SELECT 1
   FROM school_memberships m
  WHERE ((m.school_id = fee_class_prices.school_id) AND (m.user_id = ( SELECT auth.uid() AS uid)) AND (m.role = ANY (ARRAY['finance'::text, 'school_admin'::text, 'director'::text])) AND (m.status = 'active'::text) AND (m.effective_from <= now()) AND ((m.effective_to IS NULL) OR (m.effective_to > now())))))) WITH CHECK ((EXISTS ( SELECT 1
   FROM school_memberships m
  WHERE ((m.school_id = fee_class_prices.school_id) AND (m.user_id = ( SELECT auth.uid() AS uid)) AND (m.role = ANY (ARRAY['finance'::text, 'school_admin'::text, 'director'::text])) AND (m.status = 'active'::text) AND (m.effective_from <= now()) AND ((m.effective_to IS NULL) OR (m.effective_to > now()))))));

CREATE POLICY v1_finance_staff_select ON public.fee_class_prices AS PERMISSIVE FOR SELECT TO authenticated USING ((EXISTS ( SELECT 1
   FROM school_memberships m
  WHERE ((m.school_id = fee_class_prices.school_id) AND (m.user_id = ( SELECT auth.uid() AS uid)) AND (m.role = ANY (ARRAY['finance'::text, 'school_admin'::text, 'director'::text])) AND (m.status = 'active'::text) AND (m.effective_from <= now()) AND ((m.effective_to IS NULL) OR (m.effective_to > now()))))));

CREATE POLICY "School members can delete fee_types" ON public.fee_types AS PERMISSIVE FOR DELETE TO PUBLIC USING ((EXISTS ( SELECT 1
   FROM user_profiles up
  WHERE ((up.user_id = auth.uid()) AND (up.school_id = fee_types.school_id)))));

CREATE POLICY "School members can insert fee_types" ON public.fee_types AS PERMISSIVE FOR INSERT TO PUBLIC WITH CHECK ((EXISTS ( SELECT 1
   FROM user_profiles up
  WHERE ((up.user_id = auth.uid()) AND (up.school_id = fee_types.school_id)))));

CREATE POLICY "School members can read fee_types" ON public.fee_types AS PERMISSIVE FOR SELECT TO PUBLIC USING ((is_super_admin() OR (EXISTS ( SELECT 1
   FROM user_profiles up
  WHERE ((up.user_id = auth.uid()) AND (up.school_id = fee_types.school_id))))));

CREATE POLICY "School members can update fee_types" ON public.fee_types AS PERMISSIVE FOR UPDATE TO PUBLIC USING ((EXISTS ( SELECT 1
   FROM user_profiles up
  WHERE ((up.user_id = auth.uid()) AND (up.school_id = fee_types.school_id)))));

CREATE POLICY v1_active_tenant_boundary ON public.fee_types AS RESTRICTIVE FOR ALL TO authenticated USING ((EXISTS ( SELECT 1
   FROM school_memberships m
  WHERE ((m.school_id = fee_types.school_id) AND (m.user_id = ( SELECT auth.uid() AS uid)) AND (m.status = 'active'::text) AND (m.effective_from <= now()) AND ((m.effective_to IS NULL) OR (m.effective_to > now())))))) WITH CHECK ((EXISTS ( SELECT 1
   FROM school_memberships m
  WHERE ((m.school_id = fee_types.school_id) AND (m.user_id = ( SELECT auth.uid() AS uid)) AND (m.status = 'active'::text) AND (m.effective_from <= now()) AND ((m.effective_to IS NULL) OR (m.effective_to > now()))))));

CREATE POLICY v1_finance_role_boundary ON public.fee_types AS RESTRICTIVE FOR ALL TO authenticated USING ((EXISTS ( SELECT 1
   FROM school_memberships m
  WHERE ((m.school_id = fee_types.school_id) AND (m.user_id = ( SELECT auth.uid() AS uid)) AND (m.role = ANY (ARRAY['finance'::text, 'school_admin'::text, 'director'::text])) AND (m.status = 'active'::text) AND (m.effective_from <= now()) AND ((m.effective_to IS NULL) OR (m.effective_to > now())))))) WITH CHECK ((EXISTS ( SELECT 1
   FROM school_memberships m
  WHERE ((m.school_id = fee_types.school_id) AND (m.user_id = ( SELECT auth.uid() AS uid)) AND (m.role = ANY (ARRAY['finance'::text, 'school_admin'::text, 'director'::text])) AND (m.status = 'active'::text) AND (m.effective_from <= now()) AND ((m.effective_to IS NULL) OR (m.effective_to > now()))))));

CREATE POLICY v1_finance_staff_select ON public.fee_types AS PERMISSIVE FOR SELECT TO authenticated USING ((EXISTS ( SELECT 1
   FROM school_memberships m
  WHERE ((m.school_id = fee_types.school_id) AND (m.user_id = ( SELECT auth.uid() AS uid)) AND (m.role = ANY (ARRAY['finance'::text, 'school_admin'::text, 'director'::text])) AND (m.status = 'active'::text) AND (m.effective_from <= now()) AND ((m.effective_to IS NULL) OR (m.effective_to > now()))))));

CREATE POLICY v3_grade_entries_read ON public.grade_entries AS PERMISSIVE FOR SELECT TO authenticated USING ((is_platform_admin() OR is_parent_of_student(student_id) OR is_student_self(student_id) OR has_school_role(school_id, ARRAY['owner'::text, 'director'::text, 'pedagogic_director'::text, 'school_admin'::text, 'teacher'::text, 'staff'::text])));

CREATE POLICY v3_grade_entries_write ON public.grade_entries AS PERMISSIVE FOR ALL TO authenticated USING ((is_platform_admin() OR has_school_role(school_id, ARRAY['owner'::text, 'director'::text, 'pedagogic_director'::text, 'school_admin'::text, 'teacher'::text]))) WITH CHECK ((is_platform_admin() OR has_school_role(school_id, ARRAY['owner'::text, 'director'::text, 'pedagogic_director'::text, 'school_admin'::text, 'teacher'::text])));

CREATE POLICY "P0 managers delete grades" ON public.grades AS PERMISSIVE FOR DELETE TO PUBLIC USING (is_school_manager(school_id));

CREATE POLICY "P0 managers insert grades" ON public.grades AS PERMISSIVE FOR INSERT TO PUBLIC WITH CHECK (is_school_manager(school_id));

CREATE POLICY "P0 managers update grades" ON public.grades AS PERMISSIVE FOR UPDATE TO PUBLIC USING (is_school_manager(school_id)) WITH CHECK (is_school_manager(school_id));

CREATE POLICY "P0 staff read grades" ON public.grades AS PERMISSIVE FOR SELECT TO PUBLIC USING ((is_super_admin() OR is_school_staff(school_id)));

CREATE POLICY v1_active_tenant_boundary ON public.grades AS RESTRICTIVE FOR ALL TO authenticated USING ((EXISTS ( SELECT 1
   FROM school_memberships m
  WHERE ((m.school_id = grades.school_id) AND (m.user_id = ( SELECT auth.uid() AS uid)) AND (m.status = 'active'::text) AND (m.effective_from <= now()) AND ((m.effective_to IS NULL) OR (m.effective_to > now())))))) WITH CHECK ((EXISTS ( SELECT 1
   FROM school_memberships m
  WHERE ((m.school_id = grades.school_id) AND (m.user_id = ( SELECT auth.uid() AS uid)) AND (m.status = 'active'::text) AND (m.effective_from <= now()) AND ((m.effective_to IS NULL) OR (m.effective_to > now()))))));

CREATE POLICY v1_guardians_own_relationships ON public.guardian_relationships AS PERMISSIVE FOR SELECT TO authenticated USING (((guardian_user_id = ( SELECT auth.uid() AS uid)) AND is_active AND (EXISTS ( SELECT 1
   FROM school_memberships m
  WHERE ((m.school_id = guardian_relationships.school_id) AND (m.user_id = ( SELECT auth.uid() AS uid)) AND (m.status = 'active'::text) AND (m.effective_from <= now()) AND ((m.effective_to IS NULL) OR (m.effective_to > now())))))));

CREATE POLICY v1_membership_read ON public.guardian_relationships AS PERMISSIVE FOR SELECT TO authenticated USING ((EXISTS ( SELECT 1
   FROM school_memberships m
  WHERE ((m.school_id = guardian_relationships.school_id) AND (m.user_id = ( SELECT auth.uid() AS uid)) AND (m.status = 'active'::text) AND (m.effective_from <= now()) AND ((m.effective_to IS NULL) OR (m.effective_to > now())) AND (m.role = ANY (ARRAY['school_admin'::text, 'director'::text, 'staff'::text, 'finance'::text]))))));

CREATE POLICY v3_guardians_access ON public.guardians AS PERMISSIVE FOR ALL TO authenticated USING (((user_id = auth.uid()) OR is_platform_admin() OR has_school_role(school_id, ARRAY['owner'::text, 'director'::text, 'pedagogic_director'::text, 'school_admin'::text, 'finance'::text, 'staff'::text]))) WITH CHECK ((is_platform_admin() OR has_school_role(school_id, ARRAY['owner'::text, 'director'::text, 'pedagogic_director'::text, 'school_admin'::text, 'staff'::text])));

CREATE POLICY v3_homework_assignments_access ON public.homework_assignments AS PERMISSIVE FOR ALL TO authenticated USING ((is_platform_admin() OR has_school_membership(school_id))) WITH CHECK ((is_platform_admin() OR has_school_role(school_id, ARRAY['owner'::text, 'director'::text, 'pedagogic_director'::text, 'school_admin'::text, 'teacher'::text])));

CREATE POLICY v3_homework_submissions_access ON public.homework_submissions AS PERMISSIVE FOR ALL TO authenticated USING ((is_platform_admin() OR is_student_self(student_id) OR is_parent_of_student(student_id) OR has_school_role(school_id, ARRAY['owner'::text, 'director'::text, 'pedagogic_director'::text, 'school_admin'::text, 'teacher'::text]))) WITH CHECK ((is_platform_admin() OR is_student_self(student_id) OR has_school_role(school_id, ARRAY['owner'::text, 'director'::text, 'pedagogic_director'::text, 'school_admin'::text, 'teacher'::text])));

CREATE POLICY v3_tenant_manager_write ON public.hr_employees AS PERMISSIVE FOR ALL TO authenticated USING ((is_platform_admin() OR has_school_role(school_id, ARRAY['owner'::text, 'director'::text, 'pedagogic_director'::text, 'school_admin'::text, 'staff'::text]))) WITH CHECK ((is_platform_admin() OR has_school_role(school_id, ARRAY['owner'::text, 'director'::text, 'pedagogic_director'::text, 'school_admin'::text, 'staff'::text])));

CREATE POLICY v3_tenant_staff_read ON public.hr_employees AS PERMISSIVE FOR SELECT TO authenticated USING ((is_platform_admin() OR has_school_membership(school_id)));

CREATE POLICY v3_tenant_manager_write ON public.hr_leaves AS PERMISSIVE FOR ALL TO authenticated USING ((is_platform_admin() OR has_school_role(school_id, ARRAY['owner'::text, 'director'::text, 'pedagogic_director'::text, 'school_admin'::text, 'staff'::text]))) WITH CHECK ((is_platform_admin() OR has_school_role(school_id, ARRAY['owner'::text, 'director'::text, 'pedagogic_director'::text, 'school_admin'::text, 'staff'::text])));

CREATE POLICY v3_tenant_staff_read ON public.hr_leaves AS PERMISSIVE FOR SELECT TO authenticated USING ((is_platform_admin() OR has_school_membership(school_id)));

CREATE POLICY "School members can delete invoices" ON public.invoices AS PERMISSIVE FOR DELETE TO PUBLIC USING ((EXISTS ( SELECT 1
   FROM user_profiles up
  WHERE ((up.user_id = auth.uid()) AND (up.school_id = invoices.school_id)))));

CREATE POLICY "School members can insert invoices" ON public.invoices AS PERMISSIVE FOR INSERT TO PUBLIC WITH CHECK ((EXISTS ( SELECT 1
   FROM user_profiles up
  WHERE ((up.user_id = auth.uid()) AND (up.school_id = invoices.school_id)))));

CREATE POLICY "School members can read invoices" ON public.invoices AS PERMISSIVE FOR SELECT TO PUBLIC USING ((is_super_admin() OR (EXISTS ( SELECT 1
   FROM user_profiles up
  WHERE ((up.user_id = auth.uid()) AND (up.school_id = invoices.school_id))))));

CREATE POLICY "School members can update invoices" ON public.invoices AS PERMISSIVE FOR UPDATE TO PUBLIC USING ((EXISTS ( SELECT 1
   FROM user_profiles up
  WHERE ((up.user_id = auth.uid()) AND (up.school_id = invoices.school_id)))));

CREATE POLICY v1_active_tenant_boundary ON public.invoices AS RESTRICTIVE FOR ALL TO authenticated USING ((EXISTS ( SELECT 1
   FROM school_memberships m
  WHERE ((m.school_id = invoices.school_id) AND (m.user_id = ( SELECT auth.uid() AS uid)) AND (m.status = 'active'::text) AND (m.effective_from <= now()) AND ((m.effective_to IS NULL) OR (m.effective_to > now())))))) WITH CHECK ((EXISTS ( SELECT 1
   FROM school_memberships m
  WHERE ((m.school_id = invoices.school_id) AND (m.user_id = ( SELECT auth.uid() AS uid)) AND (m.status = 'active'::text) AND (m.effective_from <= now()) AND ((m.effective_to IS NULL) OR (m.effective_to > now()))))));

CREATE POLICY v1_finance_role_boundary ON public.invoices AS RESTRICTIVE FOR ALL TO authenticated USING ((EXISTS ( SELECT 1
   FROM school_memberships m
  WHERE ((m.school_id = invoices.school_id) AND (m.user_id = ( SELECT auth.uid() AS uid)) AND (m.role = ANY (ARRAY['finance'::text, 'school_admin'::text, 'director'::text])) AND (m.status = 'active'::text) AND (m.effective_from <= now()) AND ((m.effective_to IS NULL) OR (m.effective_to > now())))))) WITH CHECK ((EXISTS ( SELECT 1
   FROM school_memberships m
  WHERE ((m.school_id = invoices.school_id) AND (m.user_id = ( SELECT auth.uid() AS uid)) AND (m.role = ANY (ARRAY['finance'::text, 'school_admin'::text, 'director'::text])) AND (m.status = 'active'::text) AND (m.effective_from <= now()) AND ((m.effective_to IS NULL) OR (m.effective_to > now()))))));

CREATE POLICY v1_finance_staff_select ON public.invoices AS PERMISSIVE FOR SELECT TO authenticated USING ((EXISTS ( SELECT 1
   FROM school_memberships m
  WHERE ((m.school_id = invoices.school_id) AND (m.user_id = ( SELECT auth.uid() AS uid)) AND (m.role = ANY (ARRAY['finance'::text, 'school_admin'::text, 'director'::text])) AND (m.status = 'active'::text) AND (m.effective_from <= now()) AND ((m.effective_to IS NULL) OR (m.effective_to > now()))))));

CREATE POLICY v3_legal_articles_auth_read ON public.legal_articles AS PERMISSIVE FOR SELECT TO authenticated USING (true);

CREATE POLICY v3_tenant_manager_write ON public.library_books AS PERMISSIVE FOR ALL TO authenticated USING ((is_platform_admin() OR has_school_role(school_id, ARRAY['owner'::text, 'director'::text, 'pedagogic_director'::text, 'school_admin'::text, 'staff'::text]))) WITH CHECK ((is_platform_admin() OR has_school_role(school_id, ARRAY['owner'::text, 'director'::text, 'pedagogic_director'::text, 'school_admin'::text, 'staff'::text])));

CREATE POLICY v3_tenant_staff_read ON public.library_books AS PERMISSIVE FOR SELECT TO authenticated USING ((is_platform_admin() OR has_school_membership(school_id)));

CREATE POLICY v3_tenant_manager_write ON public.library_loans AS PERMISSIVE FOR ALL TO authenticated USING ((is_platform_admin() OR has_school_role(school_id, ARRAY['owner'::text, 'director'::text, 'pedagogic_director'::text, 'school_admin'::text, 'staff'::text]))) WITH CHECK ((is_platform_admin() OR has_school_role(school_id, ARRAY['owner'::text, 'director'::text, 'pedagogic_director'::text, 'school_admin'::text, 'staff'::text])));

CREATE POLICY v3_tenant_staff_read ON public.library_loans AS PERMISSIVE FOR SELECT TO authenticated USING ((is_platform_admin() OR has_school_membership(school_id)));

CREATE POLICY v3_tenant_manager_write ON public.massar_import_batches AS PERMISSIVE FOR ALL TO authenticated USING ((is_platform_admin() OR has_school_role(school_id, ARRAY['owner'::text, 'director'::text, 'pedagogic_director'::text, 'school_admin'::text, 'staff'::text]))) WITH CHECK ((is_platform_admin() OR has_school_role(school_id, ARRAY['owner'::text, 'director'::text, 'pedagogic_director'::text, 'school_admin'::text, 'staff'::text])));

CREATE POLICY v3_tenant_staff_read ON public.massar_import_batches AS PERMISSIVE FOR SELECT TO authenticated USING ((is_platform_admin() OR has_school_membership(school_id)));

CREATE POLICY v3_memberships_read ON public.memberships AS PERMISSIVE FOR SELECT TO authenticated USING (((user_id = auth.uid()) OR is_platform_admin() OR is_school_owner(school_id) OR has_school_membership(school_id)));

CREATE POLICY v3_memberships_write ON public.memberships AS PERMISSIVE FOR ALL TO authenticated USING ((is_platform_admin() OR is_school_owner(school_id))) WITH CHECK ((is_platform_admin() OR is_school_owner(school_id)));

CREATE POLICY v3_messages_access ON public.messages AS PERMISSIVE FOR ALL TO authenticated USING ((is_platform_admin() OR (has_school_membership(school_id) AND ((is_announcement = true) OR (sender_user_id = auth.uid()) OR (recipient_user_id = auth.uid()) OR is_school_owner(school_id))))) WITH CHECK ((is_platform_admin() OR (has_school_membership(school_id) AND (sender_user_id = auth.uid()))));

CREATE POLICY "Authenticated users can read modules" ON public.modules AS PERMISSIVE FOR SELECT TO PUBLIC USING ((auth.uid() IS NOT NULL));

CREATE POLICY "Lecture modules pour tous" ON public.modules AS PERMISSIVE FOR SELECT TO authenticated USING (true);

CREATE POLICY "Super admins can delete modules" ON public.modules AS PERMISSIVE FOR DELETE TO PUBLIC USING (is_super_admin());

CREATE POLICY "Super admins can insert modules" ON public.modules AS PERMISSIVE FOR INSERT TO PUBLIC WITH CHECK (is_super_admin());

CREATE POLICY "Super admins can update modules" ON public.modules AS PERMISSIVE FOR UPDATE TO PUBLIC USING (is_super_admin()) WITH CHECK (is_super_admin());

CREATE POLICY "P0 managers delete notifications_log" ON public.notifications_log AS PERMISSIVE FOR DELETE TO PUBLIC USING (is_school_manager(school_id));

CREATE POLICY "P0 managers insert notifications_log" ON public.notifications_log AS PERMISSIVE FOR INSERT TO PUBLIC WITH CHECK (is_school_manager(school_id));

CREATE POLICY "P0 managers update notifications_log" ON public.notifications_log AS PERMISSIVE FOR UPDATE TO PUBLIC USING (is_school_manager(school_id)) WITH CHECK (is_school_manager(school_id));

CREATE POLICY "P0 staff read notifications_log" ON public.notifications_log AS PERMISSIVE FOR SELECT TO PUBLIC USING ((is_super_admin() OR is_school_staff(school_id)));

CREATE POLICY v1_active_tenant_boundary ON public.notifications_log AS RESTRICTIVE FOR ALL TO authenticated USING ((EXISTS ( SELECT 1
   FROM school_memberships m
  WHERE ((m.school_id = notifications_log.school_id) AND (m.user_id = ( SELECT auth.uid() AS uid)) AND (m.status = 'active'::text) AND (m.effective_from <= now()) AND ((m.effective_to IS NULL) OR (m.effective_to > now())))))) WITH CHECK ((EXISTS ( SELECT 1
   FROM school_memberships m
  WHERE ((m.school_id = notifications_log.school_id) AND (m.user_id = ( SELECT auth.uid() AS uid)) AND (m.status = 'active'::text) AND (m.effective_from <= now()) AND ((m.effective_to IS NULL) OR (m.effective_to > now()))))));

CREATE POLICY "School members can delete payments" ON public.payments AS PERMISSIVE FOR DELETE TO PUBLIC USING ((EXISTS ( SELECT 1
   FROM user_profiles up
  WHERE ((up.user_id = auth.uid()) AND (up.school_id = payments.school_id)))));

CREATE POLICY "School members can insert payments" ON public.payments AS PERMISSIVE FOR INSERT TO PUBLIC WITH CHECK ((EXISTS ( SELECT 1
   FROM user_profiles up
  WHERE ((up.user_id = auth.uid()) AND (up.school_id = payments.school_id)))));

CREATE POLICY "School members can read payments" ON public.payments AS PERMISSIVE FOR SELECT TO PUBLIC USING ((is_super_admin() OR (EXISTS ( SELECT 1
   FROM user_profiles up
  WHERE ((up.user_id = auth.uid()) AND (up.school_id = payments.school_id))))));

CREATE POLICY "School members can update payments" ON public.payments AS PERMISSIVE FOR UPDATE TO PUBLIC USING ((EXISTS ( SELECT 1
   FROM user_profiles up
  WHERE ((up.user_id = auth.uid()) AND (up.school_id = payments.school_id)))));

CREATE POLICY v1_active_tenant_boundary ON public.payments AS RESTRICTIVE FOR ALL TO authenticated USING ((EXISTS ( SELECT 1
   FROM school_memberships m
  WHERE ((m.school_id = payments.school_id) AND (m.user_id = ( SELECT auth.uid() AS uid)) AND (m.status = 'active'::text) AND (m.effective_from <= now()) AND ((m.effective_to IS NULL) OR (m.effective_to > now())))))) WITH CHECK ((EXISTS ( SELECT 1
   FROM school_memberships m
  WHERE ((m.school_id = payments.school_id) AND (m.user_id = ( SELECT auth.uid() AS uid)) AND (m.status = 'active'::text) AND (m.effective_from <= now()) AND ((m.effective_to IS NULL) OR (m.effective_to > now()))))));

CREATE POLICY v1_finance_role_boundary ON public.payments AS RESTRICTIVE FOR ALL TO authenticated USING ((EXISTS ( SELECT 1
   FROM school_memberships m
  WHERE ((m.school_id = payments.school_id) AND (m.user_id = ( SELECT auth.uid() AS uid)) AND (m.role = ANY (ARRAY['finance'::text, 'school_admin'::text, 'director'::text])) AND (m.status = 'active'::text) AND (m.effective_from <= now()) AND ((m.effective_to IS NULL) OR (m.effective_to > now())))))) WITH CHECK ((EXISTS ( SELECT 1
   FROM school_memberships m
  WHERE ((m.school_id = payments.school_id) AND (m.user_id = ( SELECT auth.uid() AS uid)) AND (m.role = ANY (ARRAY['finance'::text, 'school_admin'::text, 'director'::text])) AND (m.status = 'active'::text) AND (m.effective_from <= now()) AND ((m.effective_to IS NULL) OR (m.effective_to > now()))))));

CREATE POLICY v1_finance_staff_select ON public.payments AS PERMISSIVE FOR SELECT TO authenticated USING ((EXISTS ( SELECT 1
   FROM school_memberships m
  WHERE ((m.school_id = payments.school_id) AND (m.user_id = ( SELECT auth.uid() AS uid)) AND (m.role = ANY (ARRAY['finance'::text, 'school_admin'::text, 'director'::text])) AND (m.status = 'active'::text) AND (m.effective_from <= now()) AND ((m.effective_to IS NULL) OR (m.effective_to > now()))))));

CREATE POLICY v3_platform_admins_access ON public.platform_admins AS PERMISSIVE FOR ALL TO authenticated USING (((user_id = auth.uid()) OR is_platform_admin())) WITH CHECK (is_platform_admin());

CREATE POLICY v3_platform_billing_docs_admin ON public.platform_billing_documents AS PERMISSIVE FOR ALL TO authenticated USING ((is_platform_admin() OR is_school_owner(school_id))) WITH CHECK (is_platform_admin());

CREATE POLICY v1_plans_authenticated_read ON public.platform_plans AS PERMISSIVE FOR SELECT TO authenticated USING (true);

CREATE POLICY v1_platform_superadmin_plans_read ON public.platform_plans AS PERMISSIVE FOR SELECT TO authenticated USING (( SELECT is_super_admin() AS is_super_admin));

CREATE POLICY v1_platform_superadmin_read ON public.platform_subscriptions AS PERMISSIVE FOR SELECT TO authenticated USING (( SELECT is_super_admin() AS is_super_admin));

CREATE POLICY v1_subscription_school_read ON public.platform_subscriptions AS PERMISSIVE FOR SELECT TO authenticated USING ((EXISTS ( SELECT 1
   FROM school_memberships m
  WHERE ((m.school_id = platform_subscriptions.school_id) AND (m.user_id = ( SELECT auth.uid() AS uid)) AND (m.status = 'active'::text) AND (m.effective_from <= now()) AND ((m.effective_to IS NULL) OR (m.effective_to > now())) AND (m.role = ANY (ARRAY['school_admin'::text, 'director'::text]))))));

CREATE POLICY v1_profiles_authorized_select ON public.profiles AS PERMISSIVE FOR SELECT TO authenticated USING (((id = ( SELECT auth.uid() AS uid)) OR ( SELECT is_super_admin() AS is_super_admin) OR (EXISTS ( SELECT 1
   FROM school_memberships m
  WHERE ((m.school_id = profiles.school_id) AND (m.user_id = ( SELECT auth.uid() AS uid)) AND (m.role = ANY (ARRAY['school_admin'::text, 'director'::text])) AND (m.status = 'active'::text) AND (m.effective_from <= now()) AND ((m.effective_to IS NULL) OR (m.effective_to > now())))))));

CREATE POLICY v3_report_cards_read ON public.report_card_snapshots AS PERMISSIVE FOR SELECT TO authenticated USING ((is_platform_admin() OR has_school_role(school_id, ARRAY['owner'::text, 'director'::text, 'pedagogic_director'::text, 'school_admin'::text, 'teacher'::text, 'staff'::text]) OR ((is_published_to_family = true) AND (is_parent_of_student(student_id) OR is_student_self(student_id)))));

CREATE POLICY v3_report_cards_write ON public.report_card_snapshots AS PERMISSIVE FOR ALL TO authenticated USING ((is_platform_admin() OR has_school_role(school_id, ARRAY['owner'::text, 'director'::text, 'pedagogic_director'::text, 'school_admin'::text]))) WITH CHECK ((is_platform_admin() OR has_school_role(school_id, ARRAY['owner'::text, 'director'::text, 'pedagogic_director'::text, 'school_admin'::text])));

CREATE POLICY v3_role_permissions_access ON public.role_permissions AS PERMISSIVE FOR ALL TO authenticated USING ((EXISTS ( SELECT 1
   FROM school_roles sr
  WHERE ((sr.id = role_permissions.role_id) AND (is_platform_admin() OR has_school_membership(sr.school_id) OR is_school_owner(sr.school_id)))))) WITH CHECK ((EXISTS ( SELECT 1
   FROM school_roles sr
  WHERE ((sr.id = role_permissions.role_id) AND (is_platform_admin() OR is_school_owner(sr.school_id))))));

CREATE POLICY "School members can delete rooms" ON public.rooms AS PERMISSIVE FOR DELETE TO PUBLIC USING ((EXISTS ( SELECT 1
   FROM user_profiles up
  WHERE ((up.user_id = auth.uid()) AND (up.school_id = rooms.school_id)))));

CREATE POLICY "School members can insert rooms" ON public.rooms AS PERMISSIVE FOR INSERT TO PUBLIC WITH CHECK ((EXISTS ( SELECT 1
   FROM user_profiles up
  WHERE ((up.user_id = auth.uid()) AND (up.school_id = rooms.school_id)))));

CREATE POLICY "School members can read rooms" ON public.rooms AS PERMISSIVE FOR SELECT TO PUBLIC USING ((is_super_admin() OR (EXISTS ( SELECT 1
   FROM user_profiles up
  WHERE ((up.user_id = auth.uid()) AND (up.school_id = rooms.school_id))))));

CREATE POLICY "School members can update rooms" ON public.rooms AS PERMISSIVE FOR UPDATE TO PUBLIC USING ((EXISTS ( SELECT 1
   FROM user_profiles up
  WHERE ((up.user_id = auth.uid()) AND (up.school_id = rooms.school_id)))));

CREATE POLICY v1_active_tenant_boundary ON public.rooms AS RESTRICTIVE FOR ALL TO authenticated USING ((EXISTS ( SELECT 1
   FROM school_memberships m
  WHERE ((m.school_id = rooms.school_id) AND (m.user_id = ( SELECT auth.uid() AS uid)) AND (m.status = 'active'::text) AND (m.effective_from <= now()) AND ((m.effective_to IS NULL) OR (m.effective_to > now())))))) WITH CHECK ((EXISTS ( SELECT 1
   FROM school_memberships m
  WHERE ((m.school_id = rooms.school_id) AND (m.user_id = ( SELECT auth.uid() AS uid)) AND (m.status = 'active'::text) AND (m.effective_from <= now()) AND ((m.effective_to IS NULL) OR (m.effective_to > now()))))));

CREATE POLICY v3_saas_invoices_access ON public.saas_invoices AS PERMISSIVE FOR ALL TO authenticated USING ((is_platform_admin() OR is_school_owner(school_id))) WITH CHECK (is_platform_admin());

CREATE POLICY v3_saas_payments_admin ON public.saas_payments AS PERMISSIVE FOR ALL TO authenticated USING (is_platform_admin()) WITH CHECK (is_platform_admin());

CREATE POLICY v3_saas_plans_anon_read ON public.saas_plans AS PERMISSIVE FOR SELECT TO anon USING ((is_active = true));

CREATE POLICY v3_saas_plans_read ON public.saas_plans AS PERMISSIVE FOR SELECT TO authenticated USING (((is_active = true) OR is_platform_admin()));

CREATE POLICY v3_saas_plans_write ON public.saas_plans AS PERMISSIVE FOR ALL TO authenticated USING (is_platform_admin()) WITH CHECK (is_platform_admin());

CREATE POLICY v3_saas_prospects_admin ON public.saas_prospects AS PERMISSIVE FOR ALL TO authenticated USING (is_platform_admin()) WITH CHECK (is_platform_admin());

CREATE POLICY v3_saas_subscriptions_access ON public.saas_subscriptions AS PERMISSIVE FOR ALL TO authenticated USING ((is_platform_admin() OR is_school_owner(school_id))) WITH CHECK (is_platform_admin());

CREATE POLICY v3_saas_tickets_access ON public.saas_support_tickets AS PERMISSIVE FOR ALL TO authenticated USING ((is_platform_admin() OR (created_by = auth.uid()) OR ((school_id IS NOT NULL) AND is_school_owner(school_id)))) WITH CHECK ((is_platform_admin() OR (created_by = auth.uid()) OR ((school_id IS NOT NULL) AND is_school_owner(school_id))));

CREATE POLICY v3_school_branding_manage ON public.school_branding AS PERMISSIVE FOR ALL TO authenticated USING ((is_platform_admin() OR v3_branding_can_manage(school_id))) WITH CHECK ((is_platform_admin() OR v3_branding_can_manage(school_id)));

CREATE POLICY v3_school_branding_read ON public.school_branding AS PERMISSIVE FOR SELECT TO authenticated USING ((is_platform_admin() OR has_school_membership(school_id)));

CREATE POLICY v3_cash_registers_access ON public.school_cash_registers AS PERMISSIVE FOR ALL TO authenticated USING ((is_platform_admin() OR has_school_role(school_id, ARRAY['owner'::text, 'director'::text, 'finance'::text]))) WITH CHECK ((is_platform_admin() OR has_school_role(school_id, ARRAY['owner'::text, 'director'::text, 'finance'::text])));

CREATE POLICY v3_tenant_manager_write ON public.school_documents AS PERMISSIVE FOR ALL TO authenticated USING ((is_platform_admin() OR has_school_role(school_id, ARRAY['owner'::text, 'director'::text, 'pedagogic_director'::text, 'school_admin'::text, 'staff'::text]))) WITH CHECK ((is_platform_admin() OR has_school_role(school_id, ARRAY['owner'::text, 'director'::text, 'pedagogic_director'::text, 'school_admin'::text, 'staff'::text])));

CREATE POLICY v3_tenant_staff_read ON public.school_documents AS PERMISSIVE FOR SELECT TO authenticated USING ((is_platform_admin() OR has_school_membership(school_id)));

CREATE POLICY v3_school_expenses_access ON public.school_expenses AS PERMISSIVE FOR ALL TO authenticated USING ((is_platform_admin() OR has_school_role(school_id, ARRAY['owner'::text, 'director'::text, 'finance'::text, 'school_admin'::text]))) WITH CHECK ((is_platform_admin() OR has_school_role(school_id, ARRAY['owner'::text, 'director'::text, 'finance'::text, 'school_admin'::text])));

CREATE POLICY v3_fee_schedules_access ON public.school_fee_schedules AS PERMISSIVE FOR ALL TO authenticated USING ((is_platform_admin() OR has_school_membership(school_id))) WITH CHECK ((is_platform_admin() OR has_school_role(school_id, ARRAY['owner'::text, 'director'::text, 'finance'::text, 'school_admin'::text])));

CREATE POLICY v3_school_groups_access ON public.school_groups AS PERMISSIVE FOR ALL TO authenticated USING (((owner_user_id = auth.uid()) OR is_platform_admin())) WITH CHECK (((owner_user_id = auth.uid()) OR is_platform_admin()));

CREATE POLICY v3_school_invoices_access ON public.school_invoices AS PERMISSIVE FOR ALL TO authenticated USING ((is_platform_admin() OR is_parent_of_student(student_id) OR has_school_role(school_id, ARRAY['owner'::text, 'director'::text, 'finance'::text, 'school_admin'::text]))) WITH CHECK ((is_platform_admin() OR has_school_role(school_id, ARRAY['owner'::text, 'director'::text, 'finance'::text, 'school_admin'::text])));

CREATE POLICY v3_membership_audit_read ON public.school_membership_audit AS PERMISSIVE FOR SELECT TO authenticated USING ((is_platform_admin() OR is_school_owner(school_id)));

CREATE POLICY membership_select_self ON public.school_memberships AS PERMISSIVE FOR SELECT TO authenticated USING ((user_id = ( SELECT auth.uid() AS uid)));

CREATE POLICY "School members can read school_modules" ON public.school_modules AS PERMISSIVE FOR SELECT TO PUBLIC USING ((is_super_admin() OR is_school_member(school_id)));

CREATE POLICY "Super admins or school admins can delete school_modules" ON public.school_modules AS PERMISSIVE FOR DELETE TO PUBLIC USING ((is_super_admin() OR (EXISTS ( SELECT 1
   FROM user_profiles up
  WHERE ((up.user_id = auth.uid()) AND (up.role = 'school_admin'::text) AND (up.school_id = school_modules.school_id))))));

CREATE POLICY "Super admins or school admins can insert school_modules" ON public.school_modules AS PERMISSIVE FOR INSERT TO PUBLIC WITH CHECK ((is_super_admin() OR (EXISTS ( SELECT 1
   FROM user_profiles up
  WHERE ((up.user_id = auth.uid()) AND (up.role = 'school_admin'::text) AND (up.school_id = school_modules.school_id))))));

CREATE POLICY "Super admins or school admins can update school_modules" ON public.school_modules AS PERMISSIVE FOR UPDATE TO PUBLIC USING ((is_super_admin() OR (EXISTS ( SELECT 1
   FROM user_profiles up
  WHERE ((up.user_id = auth.uid()) AND (up.role = 'school_admin'::text) AND (up.school_id = school_modules.school_id)))))) WITH CHECK ((is_super_admin() OR (EXISTS ( SELECT 1
   FROM user_profiles up
  WHERE ((up.user_id = auth.uid()) AND (up.role = 'school_admin'::text) AND (up.school_id = school_modules.school_id))))));

CREATE POLICY v1_active_tenant_boundary ON public.school_modules AS RESTRICTIVE FOR ALL TO authenticated USING ((( SELECT is_super_admin() AS is_super_admin) OR (EXISTS ( SELECT 1
   FROM school_memberships m
  WHERE ((m.school_id = school_modules.school_id) AND (m.user_id = ( SELECT auth.uid() AS uid)) AND (m.status = 'active'::text) AND (m.effective_from <= now()) AND ((m.effective_to IS NULL) OR (m.effective_to > now()))))))) WITH CHECK ((( SELECT is_super_admin() AS is_super_admin) OR (EXISTS ( SELECT 1
   FROM school_memberships m
  WHERE ((m.school_id = school_modules.school_id) AND (m.user_id = ( SELECT auth.uid() AS uid)) AND (m.status = 'active'::text) AND (m.effective_from <= now()) AND ((m.effective_to IS NULL) OR (m.effective_to > now())))))));

CREATE POLICY v3_school_payments_access ON public.school_payments AS PERMISSIVE FOR ALL TO authenticated USING ((is_platform_admin() OR has_school_role(school_id, ARRAY['owner'::text, 'director'::text, 'finance'::text, 'school_admin'::text]) OR (EXISTS ( SELECT 1
   FROM school_invoices si
  WHERE ((si.id = school_payments.invoice_id) AND is_parent_of_student(si.student_id)))))) WITH CHECK ((is_platform_admin() OR has_school_role(school_id, ARRAY['owner'::text, 'director'::text, 'finance'::text, 'school_admin'::text])));

CREATE POLICY v3_school_roles_read ON public.school_roles AS PERMISSIVE FOR SELECT TO authenticated USING ((is_platform_admin() OR has_school_membership(school_id) OR is_school_owner(school_id)));

CREATE POLICY v3_school_roles_write ON public.school_roles AS PERMISSIVE FOR ALL TO authenticated USING ((is_platform_admin() OR is_school_owner(school_id))) WITH CHECK ((is_platform_admin() OR is_school_owner(school_id)));

CREATE POLICY v3_scholarships_access ON public.school_scholarships AS PERMISSIVE FOR ALL TO authenticated USING ((is_platform_admin() OR is_parent_of_student(student_id) OR has_school_role(school_id, ARRAY['owner'::text, 'director'::text, 'finance'::text, 'school_admin'::text]))) WITH CHECK ((is_platform_admin() OR has_school_role(school_id, ARRAY['owner'::text, 'director'::text, 'finance'::text])));

CREATE POLICY v3_tenant_manager_write ON public.school_tasks AS PERMISSIVE FOR ALL TO authenticated USING ((is_platform_admin() OR has_school_role(school_id, ARRAY['owner'::text, 'director'::text, 'pedagogic_director'::text, 'school_admin'::text, 'staff'::text]))) WITH CHECK ((is_platform_admin() OR has_school_role(school_id, ARRAY['owner'::text, 'director'::text, 'pedagogic_director'::text, 'school_admin'::text, 'staff'::text])));

CREATE POLICY v3_tenant_staff_read ON public.school_tasks AS PERMISSIVE FOR SELECT TO authenticated USING ((is_platform_admin() OR has_school_membership(school_id)));

CREATE POLICY "Super admins can delete schools" ON public.schools AS PERMISSIVE FOR DELETE TO PUBLIC USING (is_super_admin());

CREATE POLICY "Super admins can insert schools" ON public.schools AS PERMISSIVE FOR INSERT TO PUBLIC WITH CHECK (is_super_admin());

CREATE POLICY "Super admins or school admins can update schools" ON public.schools AS PERMISSIVE FOR UPDATE TO PUBLIC USING ((is_super_admin() OR (EXISTS ( SELECT 1
   FROM user_profiles up
  WHERE ((up.user_id = auth.uid()) AND (up.role = 'school_admin'::text) AND (up.school_id = schools.id)))))) WITH CHECK ((is_super_admin() OR (EXISTS ( SELECT 1
   FROM user_profiles up
  WHERE ((up.user_id = auth.uid()) AND (up.role = 'school_admin'::text) AND (up.school_id = schools.id))))));

CREATE POLICY v1_schools_authorized_select ON public.schools AS PERMISSIVE FOR SELECT TO authenticated USING ((( SELECT is_super_admin() AS is_super_admin) OR (EXISTS ( SELECT 1
   FROM school_memberships m
  WHERE ((m.school_id = schools.id) AND (m.user_id = ( SELECT auth.uid() AS uid)) AND (m.status = 'active'::text) AND (m.effective_from <= now()) AND ((m.effective_to IS NULL) OR (m.effective_to > now())))))));

CREATE POLICY v3_schools_owner_or_member_select ON public.schools AS PERMISSIVE FOR SELECT TO authenticated USING ((is_platform_admin() OR (owner_user_id = auth.uid()) OR has_school_membership(id)));

CREATE POLICY v3_schools_owner_update ON public.schools AS PERMISSIVE FOR UPDATE TO authenticated USING ((is_platform_admin() OR (owner_user_id = auth.uid()))) WITH CHECK ((is_platform_admin() OR (owner_user_id = auth.uid())));

CREATE POLICY "P0 managers delete student_canteen_subscriptions" ON public.student_canteen_subscriptions AS PERMISSIVE FOR DELETE TO PUBLIC USING (is_school_manager(school_id));

CREATE POLICY "P0 managers insert student_canteen_subscriptions" ON public.student_canteen_subscriptions AS PERMISSIVE FOR INSERT TO PUBLIC WITH CHECK (is_school_manager(school_id));

CREATE POLICY "P0 managers update student_canteen_subscriptions" ON public.student_canteen_subscriptions AS PERMISSIVE FOR UPDATE TO PUBLIC USING (is_school_manager(school_id)) WITH CHECK (is_school_manager(school_id));

CREATE POLICY "P0 staff read student_canteen_subscriptions" ON public.student_canteen_subscriptions AS PERMISSIVE FOR SELECT TO PUBLIC USING ((is_super_admin() OR is_school_staff(school_id)));

CREATE POLICY v1_active_tenant_boundary ON public.student_canteen_subscriptions AS RESTRICTIVE FOR ALL TO authenticated USING ((EXISTS ( SELECT 1
   FROM school_memberships m
  WHERE ((m.school_id = student_canteen_subscriptions.school_id) AND (m.user_id = ( SELECT auth.uid() AS uid)) AND (m.status = 'active'::text) AND (m.effective_from <= now()) AND ((m.effective_to IS NULL) OR (m.effective_to > now())))))) WITH CHECK ((EXISTS ( SELECT 1
   FROM school_memberships m
  WHERE ((m.school_id = student_canteen_subscriptions.school_id) AND (m.user_id = ( SELECT auth.uid() AS uid)) AND (m.status = 'active'::text) AND (m.effective_from <= now()) AND ((m.effective_to IS NULL) OR (m.effective_to > now()))))));

CREATE POLICY v1_membership_read ON public.student_enrollments AS PERMISSIVE FOR SELECT TO authenticated USING ((EXISTS ( SELECT 1
   FROM school_memberships m
  WHERE ((m.school_id = student_enrollments.school_id) AND (m.user_id = ( SELECT auth.uid() AS uid)) AND (m.status = 'active'::text) AND (m.effective_from <= now()) AND ((m.effective_to IS NULL) OR (m.effective_to > now())) AND (m.role = ANY (ARRAY['school_admin'::text, 'director'::text, 'staff'::text, 'finance'::text]))))));

CREATE POLICY v3_student_guardians_access ON public.student_guardians AS PERMISSIVE FOR ALL TO authenticated USING ((is_platform_admin() OR is_parent_of_student(student_id) OR has_school_role(school_id, ARRAY['owner'::text, 'director'::text, 'pedagogic_director'::text, 'school_admin'::text, 'teacher'::text, 'staff'::text]))) WITH CHECK ((is_platform_admin() OR has_school_role(school_id, ARRAY['owner'::text, 'director'::text, 'pedagogic_director'::text, 'school_admin'::text, 'staff'::text])));

CREATE POLICY students_parent_select ON public.students AS PERMISSIVE FOR SELECT TO authenticated USING ((parent_user_id = auth.uid()));

CREATE POLICY students_staff_delete ON public.students AS PERMISSIVE FOR DELETE TO authenticated USING ((is_super_admin() OR (is_staff_or_admin() AND (school_id = get_user_school_id()))));

CREATE POLICY students_staff_insert ON public.students AS PERMISSIVE FOR INSERT TO authenticated WITH CHECK ((is_super_admin() OR (is_staff_or_admin() AND (school_id = get_user_school_id()))));

CREATE POLICY students_staff_select ON public.students AS PERMISSIVE FOR SELECT TO authenticated USING ((is_super_admin() OR (is_staff_or_admin() AND (school_id = get_user_school_id()))));

CREATE POLICY students_staff_update ON public.students AS PERMISSIVE FOR UPDATE TO authenticated USING ((is_super_admin() OR (is_staff_or_admin() AND (school_id = get_user_school_id())))) WITH CHECK ((is_super_admin() OR (is_staff_or_admin() AND (school_id = get_user_school_id()))));

CREATE POLICY v1_active_tenant_boundary ON public.students AS RESTRICTIVE FOR ALL TO authenticated USING ((EXISTS ( SELECT 1
   FROM school_memberships m
  WHERE ((m.school_id = students.school_id) AND (m.user_id = ( SELECT auth.uid() AS uid)) AND (m.status = 'active'::text) AND (m.effective_from <= now()) AND ((m.effective_to IS NULL) OR (m.effective_to > now())))))) WITH CHECK ((EXISTS ( SELECT 1
   FROM school_memberships m
  WHERE ((m.school_id = students.school_id) AND (m.user_id = ( SELECT auth.uid() AS uid)) AND (m.status = 'active'::text) AND (m.effective_from <= now()) AND ((m.effective_to IS NULL) OR (m.effective_to > now()))))));

CREATE POLICY "School members can delete subjects" ON public.subjects AS PERMISSIVE FOR DELETE TO PUBLIC USING (is_school_member(school_id));

CREATE POLICY "School members can insert subjects" ON public.subjects AS PERMISSIVE FOR INSERT TO PUBLIC WITH CHECK (is_school_member(school_id));

CREATE POLICY "School members can read subjects" ON public.subjects AS PERMISSIVE FOR SELECT TO PUBLIC USING ((is_super_admin() OR is_school_member(school_id)));

CREATE POLICY "School members can update subjects" ON public.subjects AS PERMISSIVE FOR UPDATE TO PUBLIC USING (is_school_member(school_id)) WITH CHECK (is_school_member(school_id));

CREATE POLICY v1_active_tenant_boundary ON public.subjects AS RESTRICTIVE FOR ALL TO authenticated USING ((EXISTS ( SELECT 1
   FROM school_memberships m
  WHERE ((m.school_id = subjects.school_id) AND (m.user_id = ( SELECT auth.uid() AS uid)) AND (m.status = 'active'::text) AND (m.effective_from <= now()) AND ((m.effective_to IS NULL) OR (m.effective_to > now())))))) WITH CHECK ((EXISTS ( SELECT 1
   FROM school_memberships m
  WHERE ((m.school_id = subjects.school_id) AND (m.user_id = ( SELECT auth.uid() AS uid)) AND (m.status = 'active'::text) AND (m.effective_from <= now()) AND ((m.effective_to IS NULL) OR (m.effective_to > now()))))));

CREATE POLICY "School members can delete teachers" ON public.teachers AS PERMISSIVE FOR DELETE TO PUBLIC USING ((EXISTS ( SELECT 1
   FROM user_profiles up
  WHERE ((up.user_id = auth.uid()) AND (up.school_id = teachers.school_id)))));

CREATE POLICY "School members can insert teachers" ON public.teachers AS PERMISSIVE FOR INSERT TO PUBLIC WITH CHECK ((EXISTS ( SELECT 1
   FROM user_profiles up
  WHERE ((up.user_id = auth.uid()) AND (up.school_id = teachers.school_id)))));

CREATE POLICY "School members can read teachers" ON public.teachers AS PERMISSIVE FOR SELECT TO PUBLIC USING ((is_super_admin() OR (EXISTS ( SELECT 1
   FROM user_profiles up
  WHERE ((up.user_id = auth.uid()) AND (up.school_id = teachers.school_id))))));

CREATE POLICY "School members can update teachers" ON public.teachers AS PERMISSIVE FOR UPDATE TO PUBLIC USING ((EXISTS ( SELECT 1
   FROM user_profiles up
  WHERE ((up.user_id = auth.uid()) AND (up.school_id = teachers.school_id)))));

CREATE POLICY v1_active_tenant_boundary ON public.teachers AS RESTRICTIVE FOR ALL TO authenticated USING ((EXISTS ( SELECT 1
   FROM school_memberships m
  WHERE ((m.school_id = teachers.school_id) AND (m.user_id = ( SELECT auth.uid() AS uid)) AND (m.status = 'active'::text) AND (m.effective_from <= now()) AND ((m.effective_to IS NULL) OR (m.effective_to > now())))))) WITH CHECK ((EXISTS ( SELECT 1
   FROM school_memberships m
  WHERE ((m.school_id = teachers.school_id) AND (m.user_id = ( SELECT auth.uid() AS uid)) AND (m.status = 'active'::text) AND (m.effective_from <= now()) AND ((m.effective_to IS NULL) OR (m.effective_to > now()))))));

CREATE POLICY "School members can delete timetable_slots" ON public.timetable_slots AS PERMISSIVE FOR DELETE TO PUBLIC USING ((EXISTS ( SELECT 1
   FROM user_profiles up
  WHERE ((up.user_id = auth.uid()) AND (up.school_id = timetable_slots.school_id)))));

CREATE POLICY "School members can insert timetable_slots" ON public.timetable_slots AS PERMISSIVE FOR INSERT TO PUBLIC WITH CHECK ((EXISTS ( SELECT 1
   FROM user_profiles up
  WHERE ((up.user_id = auth.uid()) AND (up.school_id = timetable_slots.school_id)))));

CREATE POLICY "School members can read timetable_slots" ON public.timetable_slots AS PERMISSIVE FOR SELECT TO PUBLIC USING ((is_super_admin() OR (EXISTS ( SELECT 1
   FROM user_profiles up
  WHERE ((up.user_id = auth.uid()) AND (up.school_id = timetable_slots.school_id))))));

CREATE POLICY "School members can update timetable_slots" ON public.timetable_slots AS PERMISSIVE FOR UPDATE TO PUBLIC USING ((EXISTS ( SELECT 1
   FROM user_profiles up
  WHERE ((up.user_id = auth.uid()) AND (up.school_id = timetable_slots.school_id)))));

CREATE POLICY v1_active_tenant_boundary ON public.timetable_slots AS RESTRICTIVE FOR ALL TO authenticated USING ((EXISTS ( SELECT 1
   FROM school_memberships m
  WHERE ((m.school_id = timetable_slots.school_id) AND (m.user_id = ( SELECT auth.uid() AS uid)) AND (m.status = 'active'::text) AND (m.effective_from <= now()) AND ((m.effective_to IS NULL) OR (m.effective_to > now())))))) WITH CHECK ((EXISTS ( SELECT 1
   FROM school_memberships m
  WHERE ((m.school_id = timetable_slots.school_id) AND (m.user_id = ( SELECT auth.uid() AS uid)) AND (m.status = 'active'::text) AND (m.effective_from <= now()) AND ((m.effective_to IS NULL) OR (m.effective_to > now()))))));

CREATE POLICY v3_tenant_manager_write ON public.transport_enrollments AS PERMISSIVE FOR ALL TO authenticated USING ((is_platform_admin() OR has_school_role(school_id, ARRAY['owner'::text, 'director'::text, 'pedagogic_director'::text, 'school_admin'::text, 'staff'::text]))) WITH CHECK ((is_platform_admin() OR has_school_role(school_id, ARRAY['owner'::text, 'director'::text, 'pedagogic_director'::text, 'school_admin'::text, 'staff'::text])));

CREATE POLICY v3_tenant_staff_read ON public.transport_enrollments AS PERMISSIVE FOR SELECT TO authenticated USING ((is_platform_admin() OR has_school_membership(school_id)));

CREATE POLICY v3_tenant_manager_write ON public.transport_routes AS PERMISSIVE FOR ALL TO authenticated USING ((is_platform_admin() OR has_school_role(school_id, ARRAY['owner'::text, 'director'::text, 'pedagogic_director'::text, 'school_admin'::text, 'staff'::text]))) WITH CHECK ((is_platform_admin() OR has_school_role(school_id, ARRAY['owner'::text, 'director'::text, 'pedagogic_director'::text, 'school_admin'::text, 'staff'::text])));

CREATE POLICY v3_tenant_staff_read ON public.transport_routes AS PERMISSIVE FOR SELECT TO authenticated USING ((is_platform_admin() OR has_school_membership(school_id)));

CREATE POLICY "Directors can read user modules" ON public.user_modules AS PERMISSIVE FOR SELECT TO PUBLIC USING ((EXISTS ( SELECT 1
   FROM user_profiles
  WHERE ((user_profiles.user_id = auth.uid()) AND (user_profiles.role = 'director'::text) AND (user_profiles.school_id = user_modules.school_id)))));

CREATE POLICY "School admins can manage user modules" ON public.user_modules AS PERMISSIVE FOR ALL TO PUBLIC USING ((EXISTS ( SELECT 1
   FROM user_profiles
  WHERE ((user_profiles.user_id = auth.uid()) AND (user_profiles.role = 'school_admin'::text) AND (user_profiles.school_id = user_modules.school_id)))));

CREATE POLICY "Super admins can read all user modules" ON public.user_modules AS PERMISSIVE FOR SELECT TO PUBLIC USING ((EXISTS ( SELECT 1
   FROM user_profiles
  WHERE ((user_profiles.user_id = auth.uid()) AND (user_profiles.role = 'super_admin'::text)))));

CREATE POLICY "Users can read own modules" ON public.user_modules AS PERMISSIVE FOR SELECT TO PUBLIC USING ((auth.uid() = user_id));

CREATE POLICY v1_active_tenant_boundary ON public.user_modules AS RESTRICTIVE FOR ALL TO authenticated USING ((EXISTS ( SELECT 1
   FROM school_memberships m
  WHERE ((m.school_id = user_modules.school_id) AND (m.user_id = ( SELECT auth.uid() AS uid)) AND (m.status = 'active'::text) AND (m.effective_from <= now()) AND ((m.effective_to IS NULL) OR (m.effective_to > now())))))) WITH CHECK ((EXISTS ( SELECT 1
   FROM school_memberships m
  WHERE ((m.school_id = user_modules.school_id) AND (m.user_id = ( SELECT auth.uid() AS uid)) AND (m.status = 'active'::text) AND (m.effective_from <= now()) AND ((m.effective_to IS NULL) OR (m.effective_to > now()))))));

CREATE POLICY "School admins can create profiles for their school" ON public.user_profiles AS PERMISSIVE FOR INSERT TO PUBLIC WITH CHECK (is_school_admin(school_id));

CREATE POLICY "School admins can read profiles of their school" ON public.user_profiles AS PERMISSIVE FOR SELECT TO PUBLIC USING (is_school_admin(school_id));

CREATE POLICY "Super admins can create profiles" ON public.user_profiles AS PERMISSIVE FOR INSERT TO PUBLIC WITH CHECK (is_super_admin());

CREATE POLICY "Super admins can read all profiles" ON public.user_profiles AS PERMISSIVE FOR SELECT TO PUBLIC USING (is_super_admin());

CREATE POLICY "Users can read own profile" ON public.user_profiles AS PERMISSIVE FOR SELECT TO PUBLIC USING ((auth.uid() = user_id));

CREATE POLICY v1_revision_school_management_read ON public.v1_grade_revisions AS PERMISSIVE FOR SELECT TO authenticated USING ((EXISTS ( SELECT 1
   FROM school_memberships m
  WHERE ((m.user_id = ( SELECT auth.uid() AS uid)) AND (m.school_id = v1_grade_revisions.school_id) AND (m.role = ANY (ARRAY['director'::text, 'school_admin'::text])) AND (m.status = 'active'::text) AND (m.effective_from <= now()) AND ((m.effective_to IS NULL) OR (m.effective_to > now()))))));

CREATE POLICY v3_platform_school_audit_read ON public.v1_platform_school_audit AS PERMISSIVE FOR SELECT TO authenticated USING (is_platform_admin());

CREATE POLICY v3_platform_audit_read ON public.v2_platform_audit AS PERMISSIVE FOR SELECT TO authenticated USING (is_platform_admin());
