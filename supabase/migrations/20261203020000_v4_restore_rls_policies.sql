-- =============================================================================
-- v4_restore_rls_policies
-- Restauration idempotente des politiques RLS (sous-couche canonique v4_01_security_core).
-- Objet : recréer les politiques RLS susceptibles d'avoir été supprimées par une
-- migration intermédiaire (regression "0010" citée dans AGENTS.md : 25+ policies
-- droppées). Idempotente : DROP POLICY IF EXISTS + CREATE POLICY, ALTER TABLE ...
-- ENABLE ROW LEVEL SECURITY (IF NOT EXISTS via DO bloc).
-- Aucune donnée n'est modifiée. Lecture seule sur les métadonnées pg_policies.
-- =============================================================================

-- ---------------------------------------------------------------------------
-- 0. RLS activé (idempotent) sur les tables canoniques
-- ---------------------------------------------------------------------------
DO $$
DECLARE t text;
BEGIN
  FOREACH t IN ARRAY ARRAY[
    'schools','academic_years','classes','subjects','rooms','timetable_slots',
    'teachers','students','guardians','student_guardians','enrollments',
    'student_enrollments','guardian_relationships','admissions',
    'evaluations','grade_entries','report_card_snapshots','attendance_records',
    'attendance_justifications','homework_assignments','homework_submissions',
    'competency_assessments','discipline_events',
    'school_fee_schedules','school_scholarships','school_invoices','school_payments',
    'school_cash_registers','school_expenses','school_credit_counters',
    'school_document_grants','school_documents','school_tasks','school_memberships',
    'school_membership_audit','messages','notifications_log','announcements',
    'announcement_targets','canteen_plans','canteen_menus','canteen_reservations',
    'canteen_attendance','student_canteen_subscriptions',
    'transport_routes','transport_enrollments','bus_lines','bus_stops','bus_assignments',
    'library_books','library_loans','hr_employees','hr_leaves','massar_import_batches',
    'class_subject_coefficients','school_roles','role_permissions','memberships',
    'delegations','approval_requests','audit_logs','v4_school_responsibilities'
  ] LOOP
    EXECUTE format('ALTER TABLE public.%I ENABLE ROW LEVEL SECURITY', t);
  END LOOP;
END $$;

-- ---------------------------------------------------------------------------
-- 1. v4_school_responsibilities
-- ---------------------------------------------------------------------------
DROP POLICY IF EXISTS v4_resp_read ON public.v4_school_responsibilities;
CREATE POLICY v4_resp_read ON public.v4_school_responsibilities FOR SELECT TO authenticated
  USING (public.is_platform_admin() OR public.v4_is_member(school_id));
DROP POLICY IF EXISTS v4_resp_write ON public.v4_school_responsibilities;
CREATE POLICY v4_resp_write ON public.v4_school_responsibilities FOR ALL TO authenticated
  USING (public.v4_has_role(school_id, ARRAY['owner','director']))
  WITH CHECK (public.v4_has_role(school_id, ARRAY['owner','director']));

-- ---------------------------------------------------------------------------
-- 2. v4_tenant_boundary sur toutes les tables (membership-based)
-- ---------------------------------------------------------------------------
DO $$
DECLARE r record;
BEGIN
  FOR r IN SELECT tablename FROM pg_policies
            WHERE schemaname = 'public' AND policyname = 'v4_tenant_boundary'
  LOOP
    EXECUTE format('DROP POLICY IF EXISTS v4_tenant_boundary ON public.%I', r.tablename);
  END LOOP;
END $$;

DO $$
DECLARE t text;
BEGIN
  FOREACH t IN ARRAY ARRAY[
    'classes','subjects','rooms','timetable_slots','teachers','students','enrollments',
    'student_enrollments','guardian_relationships','guardians','student_guardians',
    'admissions','evaluations','grade_entries','attendance_records',
    'attendance_justifications','homework_assignments','homework_submissions',
    'competency_assessments','discipline_events','school_fee_schedules',
    'school_scholarships','school_invoices','school_payments','school_cash_registers',
    'school_expenses','school_credit_counters','school_document_grants','school_documents',
    'school_tasks','messages','announcements','announcement_targets',
    'canteen_plans','canteen_menus','canteen_reservations','canteen_attendance',
    'student_canteen_subscriptions','transport_routes','transport_enrollments',
    'bus_lines','bus_stops','bus_assignments','library_books','library_loans',
    'hr_employees','hr_leaves','massar_import_batches','class_subject_coefficients'
  ] LOOP
    EXECUTE format(
      'DROP POLICY IF EXISTS v4_tenant_boundary ON public.%I;
       CREATE POLICY v4_tenant_boundary ON public.%I AS RESTRICTIVE FOR ALL TO authenticated
       USING ((SELECT public.is_platform_admin()) OR public.v4_is_member(school_id))
       WITH CHECK ((SELECT public.is_platform_admin()) OR public.v4_is_member(school_id))',
      t, t);
  END LOOP;
END $$;

-- ---------------------------------------------------------------------------
-- 3. Classes / sujets / salles / créneaux (lecture membre, écriture gestion)
-- ---------------------------------------------------------------------------
DO $$
DECLARE t text;
BEGIN
  FOREACH t IN ARRAY ARRAY['classes','subjects','rooms','timetable_slots'] LOOP
    EXECUTE format(
      'DROP POLICY IF EXISTS v4_member_read ON public.%I;
       CREATE POLICY v4_member_read ON public.%I FOR SELECT TO authenticated
       USING (public.is_platform_admin() OR public.v4_is_member(school_id));
       DROP POLICY IF EXISTS v4_management_write ON public.%I;
       CREATE POLICY v4_management_write ON public.%I FOR ALL TO authenticated
       USING (public.is_platform_admin() OR public.v4_is_management(school_id))
       WITH CHECK (public.is_platform_admin() OR public.v4_is_management(school_id));
       DROP POLICY IF EXISTS v4_write_guard_ins ON public.%I;
       CREATE POLICY v4_write_guard_ins ON public.%I AS RESTRICTIVE FOR INSERT TO authenticated
       WITH CHECK (public.is_platform_admin() OR public.v4_is_management(school_id));
       DROP POLICY IF EXISTS v4_write_guard_upd ON public.%I;
       CREATE POLICY v4_write_guard_upd ON public.%I AS RESTRICTIVE FOR UPDATE TO authenticated
       USING (public.is_platform_admin() OR public.v4_is_management(school_id))
       WITH CHECK (public.is_platform_admin() OR public.v4_is_management(school_id));
       DROP POLICY IF EXISTS v4_write_guard_del ON public.%I;
       CREATE POLICY v4_write_guard_del ON public.%I AS RESTRICTIVE FOR DELETE TO authenticated
       USING (public.is_platform_admin() OR public.v4_is_management(school_id))',
      t, t, t, t, t, t, t, t, t, t, t, t);
  END LOOP;
END $$;

-- ---------------------------------------------------------------------------
-- 4. Enseignants
-- ---------------------------------------------------------------------------
DROP POLICY IF EXISTS v4_teachers_read ON public.teachers;
CREATE POLICY v4_teachers_read ON public.teachers FOR SELECT TO authenticated
  USING (public.is_platform_admin() OR public.v4_is_office_staff(school_id) OR user_id = auth.uid());
DROP POLICY IF EXISTS v4_teachers_write_guard ON public.teachers;
CREATE POLICY v4_teachers_write_guard ON public.teachers AS RESTRICTIVE FOR INSERT TO authenticated
  WITH CHECK (public.is_platform_admin() OR public.v4_is_management(school_id));

-- ---------------------------------------------------------------------------
-- 5. Évaluations
-- ---------------------------------------------------------------------------
DROP POLICY IF EXISTS v4_eval_read ON public.evaluations;
CREATE POLICY v4_eval_read ON public.evaluations FOR SELECT TO authenticated
  USING (public.is_platform_admin() OR public.v4_is_member(school_id));
DROP POLICY IF EXISTS v4_eval_write ON public.evaluations;
CREATE POLICY v4_eval_write ON public.evaluations FOR ALL TO authenticated
  USING (public.v4_teacher_can(school_id, class_id, subject_id))
  WITH CHECK (public.v4_teacher_can(school_id, class_id, subject_id));
DROP POLICY IF EXISTS v4_eval_guard_ins ON public.evaluations;
CREATE POLICY v4_eval_guard_ins ON public.evaluations AS RESTRICTIVE FOR INSERT TO authenticated
  WITH CHECK (public.v4_teacher_can(school_id, class_id, subject_id));
DROP POLICY IF EXISTS v4_eval_guard_upd ON public.evaluations;
CREATE POLICY v4_eval_guard_upd ON public.evaluations AS RESTRICTIVE FOR UPDATE TO authenticated
  USING (public.v4_teacher_can(school_id, class_id, subject_id))
  WITH CHECK (public.v4_teacher_can(school_id, class_id, subject_id));
DROP POLICY IF EXISTS v4_eval_guard_del ON public.evaluations;
CREATE POLICY v4_eval_guard_del ON public.evaluations AS RESTRICTIVE FOR DELETE TO authenticated
  USING (public.is_platform_admin() OR public.v4_is_management(school_id));

-- ---------------------------------------------------------------------------
-- 6. Élèves & famille
-- ---------------------------------------------------------------------------
DROP POLICY IF EXISTS v4_students_read ON public.students;
CREATE POLICY v4_students_read ON public.students FOR SELECT TO authenticated
  USING (
    public.is_platform_admin()
    OR public.v4_is_office_staff(school_id)
    OR public.v4_teacher_sees_student(school_id, id)
    OR public.is_parent_of_student(id)
    OR public.is_student_self(id)
  );
DROP POLICY IF EXISTS v4_students_scope ON public.students;
CREATE POLICY v4_students_scope ON public.students AS RESTRICTIVE FOR SELECT TO authenticated
  USING (
    public.is_platform_admin()
    OR public.v4_is_office_staff(school_id)
    OR public.v4_teacher_sees_student(school_id, id)
    OR public.is_parent_of_student(id)
    OR public.is_student_self(id)
  );
DROP POLICY IF EXISTS v4_students_write ON public.students;
CREATE POLICY v4_students_write ON public.students FOR ALL TO authenticated
  USING (public.v4_has_role(school_id, ARRAY['owner','director','pedagogic_director','school_admin','secretary','admissions']))
  WITH CHECK (public.v4_has_role(school_id, ARRAY['owner','director','pedagogic_director','school_admin','secretary','admissions']));
DROP POLICY IF EXISTS v4_students_guard_ins ON public.students;
CREATE POLICY v4_students_guard_ins ON public.students AS RESTRICTIVE FOR INSERT TO authenticated
  WITH CHECK (public.is_platform_admin() OR public.v4_has_role(school_id, ARRAY['owner','director','pedagogic_director','school_admin','secretary','admissions']));
DROP POLICY IF EXISTS v4_students_guard_upd ON public.students;
CREATE POLICY v4_students_guard_upd ON public.students AS RESTRICTIVE FOR UPDATE TO authenticated
  USING (public.is_platform_admin() OR public.v4_has_role(school_id, ARRAY['owner','director','pedagogic_director','school_admin','secretary','admissions']));
DROP POLICY IF EXISTS v4_students_guard_del ON public.students;
CREATE POLICY v4_students_guard_del ON public.students AS RESTRICTIVE FOR DELETE TO authenticated
  USING (public.is_platform_admin() OR public.v4_is_management(school_id));

-- enrollments
DROP POLICY IF EXISTS v4_enrollments_scope ON public.enrollments;
CREATE POLICY v4_enrollments_scope ON public.enrollments AS RESTRICTIVE FOR SELECT TO authenticated
  USING (
    public.is_platform_admin() OR public.v4_is_office_staff(school_id)
    OR public.v4_teacher_can(school_id, class_id, NULL)
    OR public.is_parent_of_student(student_id) OR public.is_student_self(student_id)
  );
DROP POLICY IF EXISTS v4_enrollments_write ON public.enrollments;
CREATE POLICY v4_enrollments_write ON public.enrollments FOR ALL TO authenticated
  USING (public.v4_has_role(school_id, ARRAY['owner','director','pedagogic_director','school_admin','secretary','admissions']))
  WITH CHECK (public.v4_has_role(school_id, ARRAY['owner','director','pedagogic_director','school_admin','secretary','admissions']));

-- student_enrollments / guardian_relationships
DROP POLICY IF EXISTS v4_student_enrollments_read ON public.student_enrollments;
CREATE POLICY v4_student_enrollments_read ON public.student_enrollments FOR SELECT TO authenticated
  USING (public.is_platform_admin() OR public.v4_is_office_staff(school_id)
         OR public.v4_teacher_can(school_id, class_id, NULL)
         OR public.is_parent_of_student(student_id) OR public.is_student_self(student_id));
DROP POLICY IF EXISTS v4_guardian_rel_read ON public.guardian_relationships;
CREATE POLICY v4_guardian_rel_read ON public.guardian_relationships FOR SELECT TO authenticated
  USING (public.is_platform_admin() OR public.v4_is_office_staff(school_id) OR guardian_user_id = auth.uid());

-- guardians / student_guardians
DROP POLICY IF EXISTS v4_guardians_write ON public.guardians;
CREATE POLICY v4_guardians_write ON public.guardians FOR ALL TO authenticated
  USING (public.v4_has_role(school_id, ARRAY['secretary','admissions']))
  WITH CHECK (public.v4_has_role(school_id, ARRAY['secretary','admissions']));
DROP POLICY IF EXISTS v4_student_guardians_write ON public.student_guardians;
CREATE POLICY v4_student_guardians_write ON public.student_guardians FOR ALL TO authenticated
  USING (public.v4_has_role(school_id, ARRAY['secretary','admissions']))
  WITH CHECK (public.v4_has_role(school_id, ARRAY['secretary','admissions']));
DROP POLICY IF EXISTS v4_student_guardians_scope ON public.student_guardians;
CREATE POLICY v4_student_guardians_scope ON public.student_guardians AS RESTRICTIVE FOR SELECT TO authenticated
  USING (public.is_platform_admin() OR public.v4_is_office_staff(school_id)
         OR public.v4_teacher_sees_student(school_id, student_id) OR public.is_parent_of_student(student_id));

-- admissions
DROP POLICY IF EXISTS v4_admissions_access ON public.admissions;
CREATE POLICY v4_admissions_access ON public.admissions FOR ALL TO authenticated
  USING (public.v4_has_role(school_id, ARRAY['secretary','admissions']))
  WITH CHECK (public.v4_has_role(school_id, ARRAY['secretary','admissions']));

-- ---------------------------------------------------------------------------
-- 7. Présence & justifications (enseignant, restrictif)
-- ---------------------------------------------------------------------------
DROP POLICY IF EXISTS v4_attendance_records_read_scope ON public.attendance_records;
CREATE POLICY v4_attendance_records_read_scope ON public.attendance_records AS RESTRICTIVE FOR SELECT TO authenticated
  USING (
    public.is_platform_admin()
    OR public.v4_has_role(school_id, ARRAY['owner','director','pedagogic_director','school_admin','secretary','staff'])
    OR public.v4_teacher_can(school_id, class_id, NULL)
    OR public.is_parent_of_student(student_id) OR public.is_student_self(student_id)
  );
DROP POLICY IF EXISTS v4_attendance_records_write_ins ON public.attendance_records;
CREATE POLICY v4_attendance_records_write_ins ON public.attendance_records AS RESTRICTIVE FOR INSERT TO authenticated
  WITH CHECK (
    public.is_platform_admin()
    OR public.v4_has_role(school_id, ARRAY['secretary','staff'])
    OR public.v4_teacher_can(school_id, class_id,
         (SELECT ts.subject_id FROM public.timetable_slots ts WHERE ts.id = timetable_slot_id))
  );
DROP POLICY IF EXISTS v4_attendance_records_write_upd ON public.attendance_records;
CREATE POLICY v4_attendance_records_write_upd ON public.attendance_records AS RESTRICTIVE FOR UPDATE TO authenticated
  USING (
    public.is_platform_admin()
    OR public.v4_has_role(school_id, ARRAY['secretary','staff'])
    OR public.v4_teacher_can(school_id, class_id,
         (SELECT ts.subject_id FROM public.timetable_slots ts WHERE ts.id = timetable_slot_id))
  );
DROP POLICY IF EXISTS v4_attendance_records_write_del ON public.attendance_records;
CREATE POLICY v4_attendance_records_write_del ON public.attendance_records AS RESTRICTIVE FOR DELETE TO authenticated
  USING (public.is_platform_admin() OR public.v4_is_management(school_id));
DROP POLICY IF EXISTS v4_attendance_records_secretary ON public.attendance_records;
CREATE POLICY v4_attendance_records_secretary ON public.attendance_records FOR ALL TO authenticated
  USING (public.v4_has_role(school_id, ARRAY['secretary']))
  WITH CHECK (public.v4_has_role(school_id, ARRAY['secretary']));

-- justifications
DROP POLICY IF EXISTS v4_justif_family_insert ON public.attendance_justifications;
CREATE POLICY v4_justif_family_insert ON public.attendance_justifications FOR INSERT TO authenticated
  WITH CHECK (
    submitted_by = auth.uid() AND EXISTS (
      SELECT 1 FROM public.attendance_records ar
       WHERE ar.id = attendance_record_id AND ar.school_id = attendance_justifications.school_id
         AND (public.is_parent_of_student(ar.student_id) OR public.is_student_self(ar.student_id))
    )
  );
DROP POLICY IF EXISTS v4_justif_read ON public.attendance_justifications;
CREATE POLICY v4_justif_read ON public.attendance_justifications FOR SELECT TO authenticated
  USING (
    public.is_platform_admin() OR submitted_by = auth.uid()
    OR public.v4_has_responsibility(school_id, 'attendance.justification.review')
    OR EXISTS (SELECT 1 FROM public.attendance_records ar WHERE ar.id = attendance_record_id
               AND (public.is_parent_of_student(ar.student_id) OR public.v4_teacher_can(ar.school_id, ar.class_id, NULL)))
  );
DROP POLICY IF EXISTS v4_justif_review ON public.attendance_justifications;
CREATE POLICY v4_justif_review ON public.attendance_justifications FOR UPDATE TO authenticated
  USING (public.v4_has_responsibility(school_id, 'attendance.justification.review'))
  WITH CHECK (public.v4_has_responsibility(school_id, 'attendance.justification.review'));
DROP POLICY IF EXISTS v4_justif_insert_guard ON public.attendance_justifications;
CREATE POLICY v4_justif_insert_guard ON public.attendance_justifications AS RESTRICTIVE FOR INSERT TO authenticated
  WITH CHECK (
    public.is_platform_admin()
    OR public.v4_has_responsibility(school_id, 'attendance.justification.review')
    OR EXISTS (SELECT 1 FROM public.attendance_records ar
                WHERE ar.id = attendance_record_id AND ar.school_id = attendance_justifications.school_id
                  AND (public.is_parent_of_student(ar.student_id) OR public.is_student_self(ar.student_id)))
  );
DROP POLICY IF EXISTS v4_justif_update_guard ON public.attendance_justifications;
CREATE POLICY v4_justif_update_guard ON public.attendance_justifications AS RESTRICTIVE FOR UPDATE TO authenticated
  USING (public.is_platform_admin() OR public.v4_has_responsibility(school_id, 'attendance.justification.review'));
DROP POLICY IF EXISTS v4_justif_delete_guard ON public.attendance_justifications;
CREATE POLICY v4_justif_delete_guard ON public.attendance_justifications AS RESTRICTIVE FOR DELETE TO authenticated
  USING (public.is_platform_admin() OR public.v4_is_management(school_id));

-- ---------------------------------------------------------------------------
-- 8. Notes & devoirs
-- ---------------------------------------------------------------------------
DROP POLICY IF EXISTS v4_grade_entries_read_scope ON public.grade_entries;
CREATE POLICY v4_grade_entries_read_scope ON public.grade_entries AS RESTRICTIVE FOR SELECT TO authenticated
  USING (
    public.is_platform_admin()
    OR public.v4_has_role(school_id, ARRAY['owner','director','pedagogic_director','school_admin','secretary'])
    OR EXISTS (SELECT 1 FROM public.evaluations ev WHERE ev.id = evaluation_id
                AND public.v4_teacher_can(ev.school_id, ev.class_id, ev.subject_id))
    OR public.is_parent_of_student(student_id) OR public.is_student_self(student_id)
  );
DROP POLICY IF EXISTS v4_grade_entries_write_ins ON public.grade_entries;
CREATE POLICY v4_grade_entries_write_ins ON public.grade_entries AS RESTRICTIVE FOR INSERT TO authenticated
  WITH CHECK (EXISTS (SELECT 1 FROM public.evaluations ev WHERE ev.id = evaluation_id
                       AND ev.school_id = grade_entries.school_id
                       AND public.v4_teacher_can(ev.school_id, ev.class_id, ev.subject_id)));
DROP POLICY IF EXISTS v4_grade_entries_write_upd ON public.grade_entries;
CREATE POLICY v4_grade_entries_write_upd ON public.grade_entries AS RESTRICTIVE FOR UPDATE TO authenticated
  USING (EXISTS (SELECT 1 FROM public.evaluations ev WHERE ev.id = evaluation_id
                  AND public.v4_teacher_can(ev.school_id, ev.class_id, ev.subject_id)));
DROP POLICY IF EXISTS v4_grade_entries_write_del ON public.grade_entries;
CREATE POLICY v4_grade_entries_write_del ON public.grade_entries AS RESTRICTIVE FOR DELETE TO authenticated
  USING (public.is_platform_admin() OR public.v4_is_management(school_id));

DROP POLICY IF EXISTS v4_homework_write_guard ON public.homework_assignments;
CREATE POLICY v4_homework_write_guard ON public.homework_assignments AS RESTRICTIVE FOR INSERT TO authenticated
  WITH CHECK (public.v4_teacher_can(school_id, class_id, subject_id));
DROP POLICY IF EXISTS v4_homework_update_guard ON public.homework_assignments;
CREATE POLICY v4_homework_update_guard ON public.homework_assignments AS RESTRICTIVE FOR UPDATE TO authenticated
  USING (public.v4_teacher_can(school_id, class_id, subject_id));
DROP POLICY IF EXISTS v4_homework_read_scope ON public.homework_assignments;
CREATE POLICY v4_homework_read_scope ON public.homework_assignments AS RESTRICTIVE FOR SELECT TO authenticated
  USING (
    public.is_platform_admin() OR public.v4_is_office_staff(school_id)
    OR public.v4_teacher_can(school_id, class_id, NULL)
    OR EXISTS (SELECT 1 FROM public.enrollments e WHERE e.class_id = homework_assignments.class_id
                AND (public.is_parent_of_student(e.student_id) OR public.is_student_self(e.student_id)))
  );

-- ---------------------------------------------------------------------------
-- 9. Finance scolaire (séparation stricte SaaS vs école)
-- ---------------------------------------------------------------------------
DO $$
DECLARE t text;
BEGIN
  FOREACH t IN ARRAY ARRAY['school_invoices','school_payments','school_fee_schedules',
                           'school_scholarships','school_cash_registers','school_expenses']
  LOOP
    EXECUTE format(
      'DROP POLICY IF EXISTS v4_school_finance_ins ON public.%I;
       CREATE POLICY v4_school_finance_ins ON public.%I AS RESTRICTIVE FOR INSERT TO authenticated
       WITH CHECK (public.v4_has_role(school_id, ARRAY[''owner'',''director'',''finance'',''school_admin'']));
       DROP POLICY IF EXISTS v4_school_finance_upd ON public.%I;
       CREATE POLICY v4_school_finance_upd ON public.%I AS RESTRICTIVE FOR UPDATE TO authenticated
       USING (public.v4_has_role(school_id, ARRAY[''owner'',''director'',''finance'',''school_admin'']));
       DROP POLICY IF EXISTS v4_school_finance_del ON public.%I;
       CREATE POLICY v4_school_finance_del ON public.%I AS RESTRICTIVE FOR DELETE TO authenticated
       USING (public.v4_has_role(school_id, ARRAY[''owner'',''director'']));',
      t, t, t, t, t, t);
  END LOOP;
END $$;

DROP POLICY IF EXISTS v4_school_invoices_read_scope ON public.school_invoices;
CREATE POLICY v4_school_invoices_read_scope ON public.school_invoices AS RESTRICTIVE FOR SELECT TO authenticated
  USING (public.is_platform_admin()
         OR public.v4_has_role(school_id, ARRAY['owner','director','finance','school_admin'])
         OR public.is_parent_of_student(student_id) OR public.is_student_self(student_id));

-- SaaS ledgers : platform only
DROP POLICY IF EXISTS v4_saas_invoices_scope ON public.saas_invoices;
CREATE POLICY v4_saas_invoices_scope ON public.saas_invoices AS RESTRICTIVE FOR ALL TO authenticated
  USING (public.is_platform_admin() OR public.v4_has_role(school_id, ARRAY['owner']))
  WITH CHECK (public.is_platform_admin());
DROP POLICY IF EXISTS v4_saas_subscriptions_scope ON public.saas_subscriptions;
CREATE POLICY v4_saas_subscriptions_scope ON public.saas_subscriptions AS RESTRICTIVE FOR ALL TO authenticated
  USING (public.is_platform_admin() OR public.v4_has_role(school_id, ARRAY['owner']))
  WITH CHECK (public.is_platform_admin());

-- ---------------------------------------------------------------------------
-- 10. Documents & notifications
-- ---------------------------------------------------------------------------
DROP POLICY IF EXISTS v4_documents_read ON public.school_documents;
CREATE POLICY v4_documents_read ON public.school_documents FOR SELECT TO authenticated
  USING (
    public.is_platform_admin()
    OR public.v4_is_office_staff(school_id)
    OR uploaded_by = auth.uid()
    OR (owner_entity_type = 'student' AND (public.is_parent_of_student(owner_entity_id) OR public.is_student_self(owner_entity_id)))
  );
DROP POLICY IF EXISTS v4_notif_read ON public.notifications_log;
CREATE POLICY v4_notif_read ON public.notifications_log FOR SELECT TO authenticated
  USING (public.is_platform_admin() OR public.v4_is_member(school_id));

-- ---------------------------------------------------------------------------
-- 11. Module guards commerciaux M01-M14 (restrictif, toutes commandes)
-- ---------------------------------------------------------------------------
DO $$
DECLARE m record;
BEGIN
  FOR m IN SELECT * FROM (VALUES
      ('admissions','M02'),
      ('evaluations','M03'), ('grade_entries','M03'), ('report_card_snapshots','M03'),
      ('homework_assignments','M03'), ('homework_submissions','M03'), ('competency_assessments','M03'),
      ('attendance_records','M04'), ('attendance_justifications','M04'), ('discipline_events','M04'),
      ('school_invoices','M05'), ('school_payments','M05'), ('school_fee_schedules','M05'),
      ('school_scholarships','M05'), ('school_cash_registers','M05'), ('school_expenses','M05'),
      ('messages','M06'),
      ('transport_routes','M07'), ('transport_enrollments','M07'),
      ('canteen_menus','M08'), ('canteen_reservations','M08'),
      ('library_books','M09'), ('library_loans','M09'),
      ('massar_import_batches','M11'),
      ('hr_employees','M12'), ('hr_leaves','M12'),
      ('school_documents','M13')
    ) AS v(tbl, code)
  LOOP
    EXECUTE format('DROP POLICY IF EXISTS v4_module_guard ON public.%I', m.tbl);
    EXECUTE format(
      'CREATE POLICY v4_module_guard ON public.%I AS RESTRICTIVE FOR ALL TO authenticated
       USING ((SELECT public.is_platform_admin()) OR public.v4_module_enabled(school_id, %L))
       WITH CHECK ((SELECT public.is_platform_admin()) OR public.v4_module_enabled(school_id, %L))',
      m.tbl, m.code, m.code);
  END LOOP;
END $$;

-- ---------------------------------------------------------------------------
-- 12. Privilèges d'exécution des fonctions V4 (authenticated uniquement)
-- ---------------------------------------------------------------------------
REVOKE ALL ON FUNCTION public.v4_direct_roles(uuid, uuid) FROM PUBLIC, anon, authenticated;
DO $$
DECLARE f text;
BEGIN
  FOREACH f IN ARRAY ARRAY[
    'public.v4_user_roles(uuid)', 'public.v4_has_role(uuid, text[])', 'public.v4_is_member(uuid)',
    'public.v4_is_management(uuid)', 'public.v4_is_office_staff(uuid)',
    'public.v4_teacher_can(uuid, uuid, uuid)', 'public.v4_teacher_sees_student(uuid, uuid)',
    'public.v4_module_enabled(uuid, text)', 'public.v4_has_responsibility(uuid, text)',
    'public.has_school_role(uuid, text[])', 'public.has_school_membership(uuid)'
  ] LOOP
    EXECUTE format('REVOKE ALL ON FUNCTION %s FROM PUBLIC, anon', f);
    EXECUTE format('GRANT EXECUTE ON FUNCTION %s TO authenticated', f);
  END LOOP;
END $$;

-- Fin de la migration v4_restore_rls_policies
