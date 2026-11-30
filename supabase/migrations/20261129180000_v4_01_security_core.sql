-- =============================================================================
-- v4_01_security_core
-- MadrassaOS V4 — Canonical authorization layer (non destructive, RLS stays ON)
--   * v4_direct_roles / v4_user_roles : unified roles (owner column, V3
--     memberships, V1 school_memberships, ACTIVE + NON-EXPIRED delegations)
--   * has_school_role / has_school_membership now delegate to the V4 resolver
--     (all existing V3 policies automatically honour delegations + expiry)
--   * v4_teacher_can : teacher limited to assigned classes / subjects
--   * v4_module_enabled : commercial switches M01–M14 enforced at API level
--   * v4_has_responsibility : configurable responsibilities (no mandatory
--     "Vie scolaire" service)
--   * Replaces the V1 tenant boundary (school_memberships only) by a V4
--     boundary (memberships OR school_memberships OR delegation OR owner)
-- =============================================================================

-- ---------------------------------------------------------------------------
-- 1. Role resolution
-- ---------------------------------------------------------------------------
CREATE OR REPLACE FUNCTION public.v4_direct_roles(p_school uuid, p_user uuid)
RETURNS text[]
LANGUAGE sql STABLE SECURITY DEFINER SET search_path = ''
AS $$
  SELECT COALESCE(array_agg(DISTINCT r) FILTER (WHERE r IS NOT NULL), '{}'::text[]) FROM (
    SELECT 'owner'::text AS r FROM public.schools s
     WHERE s.id = p_school AND s.owner_user_id = p_user
    UNION ALL
    SELECT sr.code FROM public.memberships m
      JOIN public.school_roles sr ON sr.id = m.role_id
     WHERE m.school_id = p_school AND m.user_id = p_user AND m.status = 'active'
    UNION ALL
    SELECT sm.role FROM public.school_memberships sm
     WHERE sm.school_id = p_school AND sm.user_id = p_user AND sm.status = 'active'
       AND sm.effective_from <= now() AND (sm.effective_to IS NULL OR sm.effective_to > now())
  ) x;
$$;

CREATE OR REPLACE FUNCTION public.v4_user_roles(p_school uuid)
RETURNS text[]
LANGUAGE sql STABLE SECURITY DEFINER SET search_path = ''
AS $$
  SELECT COALESCE(array_agg(DISTINCT r) FILTER (WHERE r IS NOT NULL), '{}'::text[]) FROM (
    SELECT unnest(public.v4_direct_roles(p_school, auth.uid())) AS r
    UNION ALL
    -- Delegated roles: only ACTIVE, started, NOT expired delegations, and only
    -- roles that the delegator still holds directly (no transitive delegation).
    SELECT regexp_replace(g, '^role:', '')
      FROM public.delegations d
      CROSS JOIN LATERAL unnest(d.granted_permissions) AS g
     WHERE d.school_id = p_school
       AND d.delegate_user_id = auth.uid()
       AND d.status = 'active'
       AND d.starts_at <= now()
       AND d.ends_at > now()
       AND regexp_replace(g, '^role:', '') = ANY (public.v4_direct_roles(p_school, d.delegator_user_id))
  ) x;
$$;

CREATE OR REPLACE FUNCTION public.v4_has_role(p_school uuid, p_roles text[])
RETURNS boolean
LANGUAGE sql STABLE SECURITY DEFINER SET search_path = ''
AS $$ SELECT public.v4_user_roles(p_school) && p_roles; $$;

CREATE OR REPLACE FUNCTION public.v4_is_member(p_school uuid)
RETURNS boolean
LANGUAGE sql STABLE SECURITY DEFINER SET search_path = ''
AS $$ SELECT cardinality(public.v4_user_roles(p_school)) > 0; $$;

-- Management = owner, DG (director), DP (pedagogic_director), administration
CREATE OR REPLACE FUNCTION public.v4_is_management(p_school uuid)
RETURNS boolean
LANGUAGE sql STABLE SECURITY DEFINER SET search_path = ''
AS $$ SELECT public.v4_has_role(p_school, ARRAY['owner','director','pedagogic_director','school_admin']); $$;

-- Any school staff that is not restricted to its own classes
CREATE OR REPLACE FUNCTION public.v4_is_office_staff(p_school uuid)
RETURNS boolean
LANGUAGE sql STABLE SECURITY DEFINER SET search_path = ''
AS $$ SELECT public.v4_has_role(p_school, ARRAY['owner','director','pedagogic_director','school_admin','secretary','admissions','finance','services','staff']); $$;

-- Existing V3 helpers now delegate to the V4 resolver (same signatures).
CREATE OR REPLACE FUNCTION public.has_school_role(p_school_id uuid, p_roles text[])
RETURNS boolean
LANGUAGE sql STABLE SECURITY DEFINER SET search_path = public
AS $$ SELECT public.v4_has_role(p_school_id, p_roles); $$;

CREATE OR REPLACE FUNCTION public.has_school_membership(p_school_id uuid)
RETURNS boolean
LANGUAGE sql STABLE SECURITY DEFINER SET search_path = public
AS $$ SELECT public.v4_is_member(p_school_id); $$;

-- ---------------------------------------------------------------------------
-- 2. Teacher scope
-- ---------------------------------------------------------------------------
CREATE OR REPLACE FUNCTION public.v4_teacher_can(p_school uuid, p_class uuid, p_subject uuid DEFAULT NULL)
RETURNS boolean
LANGUAGE sql STABLE SECURITY DEFINER SET search_path = ''
AS $$
  SELECT public.is_platform_admin()
    OR public.v4_is_management(p_school)
    OR (
      public.v4_has_role(p_school, ARRAY['teacher']) AND p_class IS NOT NULL AND (
        EXISTS (
          SELECT 1 FROM public.memberships m JOIN public.school_roles sr ON sr.id = m.role_id
           WHERE m.school_id = p_school AND m.user_id = auth.uid() AND m.status = 'active'
             AND sr.code = 'teacher' AND p_class = ANY (m.assigned_class_ids)
             AND (p_subject IS NULL OR cardinality(m.assigned_subject_ids) = 0 OR p_subject = ANY (m.assigned_subject_ids))
        )
        OR EXISTS (
          SELECT 1 FROM public.class_subject_coefficients c
           WHERE c.school_id = p_school AND c.class_id = p_class AND c.teacher_user_id = auth.uid()
             AND (p_subject IS NULL OR c.subject_id = p_subject)
        )
        OR EXISTS (
          SELECT 1 FROM public.timetable_slots t
           WHERE t.school_id = p_school AND t.class_id = p_class AND t.teacher_user_id = auth.uid()
             AND (p_subject IS NULL OR t.subject_id = p_subject)
        )
        OR (p_subject IS NULL AND EXISTS (
          SELECT 1 FROM public.classes k WHERE k.id = p_class AND k.homeroom_teacher_id = auth.uid()
        ))
      )
    );
$$;

CREATE OR REPLACE FUNCTION public.v4_teacher_sees_student(p_school uuid, p_student uuid)
RETURNS boolean
LANGUAGE sql STABLE SECURITY DEFINER SET search_path = ''
AS $$
  SELECT public.v4_has_role(p_school, ARRAY['teacher']) AND (
    EXISTS (SELECT 1 FROM public.enrollments e
             WHERE e.student_id = p_student AND e.school_id = p_school
               AND public.v4_teacher_can(p_school, e.class_id, NULL))
    OR EXISTS (SELECT 1 FROM public.students s
             WHERE s.id = p_student AND s.class_id IS NOT NULL
               AND public.v4_teacher_can(p_school, s.class_id, NULL))
  );
$$;

-- ---------------------------------------------------------------------------
-- 3. Commercial switches (M01–M14)
-- ---------------------------------------------------------------------------
CREATE OR REPLACE FUNCTION public.v4_module_enabled(p_school uuid, p_code text)
RETURNS boolean
LANGUAGE sql STABLE SECURITY DEFINER SET search_path = ''
AS $$
  SELECT EXISTS (
    SELECT 1 FROM public.schools s
     WHERE s.id = p_school
       AND p_code = ANY (s.enabled_modules)
       AND s.status IN ('active', 'trial')
  );
$$;

-- ---------------------------------------------------------------------------
-- 4. Configurable responsibilities
-- ---------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.v4_school_responsibilities (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  school_id uuid NOT NULL REFERENCES public.schools(id) ON DELETE CASCADE,
  responsibility_code text NOT NULL CHECK (responsibility_code ~ '^[a-z_]+(\.[a-z_]+)*$'),
  role_code text NOT NULL CHECK (role_code ~ '^[a-z_]+$'),
  created_by uuid,
  created_at timestamptz NOT NULL DEFAULT now(),
  UNIQUE (school_id, responsibility_code, role_code)
);
ALTER TABLE public.v4_school_responsibilities ENABLE ROW LEVEL SECURITY;

CREATE OR REPLACE FUNCTION public.v4_has_responsibility(p_school uuid, p_code text)
RETURNS boolean
LANGUAGE sql STABLE SECURITY DEFINER SET search_path = ''
AS $$
  SELECT CASE
    WHEN EXISTS (SELECT 1 FROM public.v4_school_responsibilities r
                  WHERE r.school_id = p_school AND r.responsibility_code = p_code)
    THEN public.v4_has_role(p_school, ARRAY(
           SELECT r.role_code FROM public.v4_school_responsibilities r
            WHERE r.school_id = p_school AND r.responsibility_code = p_code))
         OR public.v4_has_role(p_school, ARRAY['owner'])
    ELSE public.v4_has_role(p_school, ARRAY['owner','director','pedagogic_director','school_admin','secretary'])
  END;
$$;

DROP POLICY IF EXISTS v4_resp_read ON public.v4_school_responsibilities;
CREATE POLICY v4_resp_read ON public.v4_school_responsibilities FOR SELECT TO authenticated
  USING (public.is_platform_admin() OR public.v4_is_member(school_id));
DROP POLICY IF EXISTS v4_resp_write ON public.v4_school_responsibilities;
CREATE POLICY v4_resp_write ON public.v4_school_responsibilities FOR ALL TO authenticated
  USING (public.v4_has_role(school_id, ARRAY['owner','director']))
  WITH CHECK (public.v4_has_role(school_id, ARRAY['owner','director']));

-- ---------------------------------------------------------------------------
-- 5. Replace the V1 tenant boundary (school_memberships only) by the V4 one
-- ---------------------------------------------------------------------------
DO $$
DECLARE r record;
BEGIN
  FOR r IN SELECT tablename FROM pg_policies
            WHERE schemaname = 'public' AND policyname = 'v1_active_tenant_boundary'
  LOOP
    EXECUTE format('DROP POLICY IF EXISTS v1_active_tenant_boundary ON public.%I', r.tablename);
    EXECUTE format('DROP POLICY IF EXISTS v4_tenant_boundary ON public.%I', r.tablename);
    EXECUTE format(
      'CREATE POLICY v4_tenant_boundary ON public.%I AS RESTRICTIVE FOR ALL TO authenticated '
      'USING ((SELECT public.is_platform_admin()) OR public.v4_is_member(school_id)) '
      'WITH CHECK ((SELECT public.is_platform_admin()) OR public.v4_is_member(school_id))', r.tablename);
  END LOOP;
END $$;

-- ---------------------------------------------------------------------------
-- 6. Canonical academic structure tables (legacy policies relied on the
--    obsolete user_profiles table) — V4 read for members, writes for management
-- ---------------------------------------------------------------------------
DO $$
DECLARE t text;
BEGIN
  FOREACH t IN ARRAY ARRAY['classes','subjects','rooms','timetable_slots']
  LOOP
    EXECUTE format('DROP POLICY IF EXISTS v4_member_read ON public.%I', t);
    EXECUTE format('CREATE POLICY v4_member_read ON public.%I FOR SELECT TO authenticated USING (public.is_platform_admin() OR public.v4_is_member(school_id))', t);
    EXECUTE format('DROP POLICY IF EXISTS v4_management_write ON public.%I', t);
    EXECUTE format('CREATE POLICY v4_management_write ON public.%I FOR ALL TO authenticated USING (public.is_platform_admin() OR public.v4_is_management(school_id)) WITH CHECK (public.is_platform_admin() OR public.v4_is_management(school_id))', t);
    -- Restrictive write guards (neutralise legacy permissive user_profiles policies)
    EXECUTE format('DROP POLICY IF EXISTS v4_write_guard_ins ON public.%I', t);
    EXECUTE format('CREATE POLICY v4_write_guard_ins ON public.%I AS RESTRICTIVE FOR INSERT TO authenticated WITH CHECK (public.is_platform_admin() OR public.v4_is_management(school_id))', t);
    EXECUTE format('DROP POLICY IF EXISTS v4_write_guard_upd ON public.%I', t);
    EXECUTE format('CREATE POLICY v4_write_guard_upd ON public.%I AS RESTRICTIVE FOR UPDATE TO authenticated USING (public.is_platform_admin() OR public.v4_is_management(school_id)) WITH CHECK (public.is_platform_admin() OR public.v4_is_management(school_id))', t);
    EXECUTE format('DROP POLICY IF EXISTS v4_write_guard_del ON public.%I', t);
    EXECUTE format('CREATE POLICY v4_write_guard_del ON public.%I AS RESTRICTIVE FOR DELETE TO authenticated USING (public.is_platform_admin() OR public.v4_is_management(school_id))', t);
  END LOOP;
END $$;

-- teachers (directory): office staff read, management write
DROP POLICY IF EXISTS v4_teachers_read ON public.teachers;
CREATE POLICY v4_teachers_read ON public.teachers FOR SELECT TO authenticated
  USING (public.is_platform_admin() OR public.v4_is_office_staff(school_id) OR user_id = auth.uid());
DROP POLICY IF EXISTS v4_teachers_write_guard ON public.teachers;
CREATE POLICY v4_teachers_write_guard ON public.teachers AS RESTRICTIVE FOR INSERT TO authenticated
  WITH CHECK (public.is_platform_admin() OR public.v4_is_management(school_id));

-- evaluations: members read; management or the assigned teacher write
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
-- 7. Students & family data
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

-- enrollments: teacher limited to own classes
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

-- V1 tables that leaked all family links to every member
DROP POLICY IF EXISTS v1_membership_read ON public.student_enrollments;
DROP POLICY IF EXISTS v4_student_enrollments_read ON public.student_enrollments;
CREATE POLICY v4_student_enrollments_read ON public.student_enrollments FOR SELECT TO authenticated
  USING (public.is_platform_admin() OR public.v4_is_office_staff(school_id)
         OR public.v4_teacher_can(school_id, class_id, NULL)
         OR public.is_parent_of_student(student_id) OR public.is_student_self(student_id));
DROP POLICY IF EXISTS v1_membership_read ON public.guardian_relationships;
DROP POLICY IF EXISTS v4_guardian_rel_read ON public.guardian_relationships;
CREATE POLICY v4_guardian_rel_read ON public.guardian_relationships FOR SELECT TO authenticated
  USING (public.is_platform_admin() OR public.v4_is_office_staff(school_id) OR guardian_user_id = auth.uid());

-- guardians / student_guardians: admissions & secretary may write too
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

-- admissions: admissions & secretary roles included
DROP POLICY IF EXISTS v4_admissions_access ON public.admissions;
CREATE POLICY v4_admissions_access ON public.admissions FOR ALL TO authenticated
  USING (public.v4_has_role(school_id, ARRAY['secretary','admissions']))
  WITH CHECK (public.v4_has_role(school_id, ARRAY['secretary','admissions']));

-- ---------------------------------------------------------------------------
-- 8. Attendance & grades — teacher scope (restrictive)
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

-- justifications: parent/student submit for THEIR record; review by the
-- configured responsibility (default: management + secretariat)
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

-- grade entries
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

-- homework: assignments written only by teacher of class/subject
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
-- 9. School finance vs SaaS finance separation
--    School finance writes: only owner / DG / finance / administration of
--    THE school (platform staff cannot write school ledgers).
-- ---------------------------------------------------------------------------
DO $$
DECLARE t text;
BEGIN
  FOREACH t IN ARRAY ARRAY['school_invoices','school_payments','school_fee_schedules','school_scholarships','school_cash_registers','school_expenses']
  LOOP
    EXECUTE format('DROP POLICY IF EXISTS v4_school_finance_ins ON public.%I', t);
    EXECUTE format('CREATE POLICY v4_school_finance_ins ON public.%I AS RESTRICTIVE FOR INSERT TO authenticated WITH CHECK (public.v4_has_role(school_id, ARRAY[''owner'',''director'',''finance'',''school_admin'']))', t);
    EXECUTE format('DROP POLICY IF EXISTS v4_school_finance_upd ON public.%I', t);
    EXECUTE format('CREATE POLICY v4_school_finance_upd ON public.%I AS RESTRICTIVE FOR UPDATE TO authenticated USING (public.v4_has_role(school_id, ARRAY[''owner'',''director'',''finance'',''school_admin'']))', t);
    EXECUTE format('DROP POLICY IF EXISTS v4_school_finance_del ON public.%I', t);
    EXECUTE format('CREATE POLICY v4_school_finance_del ON public.%I AS RESTRICTIVE FOR DELETE TO authenticated USING (public.v4_has_role(school_id, ARRAY[''owner'',''director'']))', t);
  END LOOP;
END $$;

-- Read scope: finance staff of the school, or the family of the invoiced student
DROP POLICY IF EXISTS v4_school_invoices_read_scope ON public.school_invoices;
CREATE POLICY v4_school_invoices_read_scope ON public.school_invoices AS RESTRICTIVE FOR SELECT TO authenticated
  USING (public.is_platform_admin()
         OR public.v4_has_role(school_id, ARRAY['owner','director','finance','school_admin'])
         OR public.is_parent_of_student(student_id) OR public.is_student_self(student_id));

-- SaaS ledgers: platform only (school roles read their own subscription / invoices
-- only as owner; finance role of a school has NO access to SaaS tables)
DROP POLICY IF EXISTS v4_saas_invoices_scope ON public.saas_invoices;
CREATE POLICY v4_saas_invoices_scope ON public.saas_invoices AS RESTRICTIVE FOR ALL TO authenticated
  USING (public.is_platform_admin() OR public.v4_has_role(school_id, ARRAY['owner']))
  WITH CHECK (public.is_platform_admin());
DROP POLICY IF EXISTS v4_saas_subscriptions_scope ON public.saas_subscriptions;
CREATE POLICY v4_saas_subscriptions_scope ON public.saas_subscriptions AS RESTRICTIVE FOR ALL TO authenticated
  USING (public.is_platform_admin() OR public.v4_has_role(school_id, ARRAY['owner']))
  WITH CHECK (public.is_platform_admin());

-- ---------------------------------------------------------------------------
-- 10. Commercial module guards (restrictive, all commands)
-- ---------------------------------------------------------------------------
DO $$
DECLARE
  m record;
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
      'CREATE POLICY v4_module_guard ON public.%I AS RESTRICTIVE FOR ALL TO authenticated '
      'USING ((SELECT public.is_platform_admin()) OR public.v4_module_enabled(school_id, %L)) '
      'WITH CHECK ((SELECT public.is_platform_admin()) OR public.v4_module_enabled(school_id, %L))',
      m.tbl, m.code, m.code);
  END LOOP;
END $$;

-- ---------------------------------------------------------------------------
-- 11. Documents table: family sees only documents of its own children
-- ---------------------------------------------------------------------------
DROP POLICY IF EXISTS v3_tenant_staff_read ON public.school_documents;
DROP POLICY IF EXISTS v4_documents_read ON public.school_documents;
CREATE POLICY v4_documents_read ON public.school_documents FOR SELECT TO authenticated
  USING (
    public.is_platform_admin()
    OR public.v4_is_office_staff(school_id)
    OR uploaded_by = auth.uid()
    OR (owner_entity_type = 'student' AND (public.is_parent_of_student(owner_entity_id) OR public.is_student_self(owner_entity_id)))
  );

-- ---------------------------------------------------------------------------
-- 12. Function privileges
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
