-- 20261202232000_bug013_parent_visibility
-- BUG-013: les politiques RESTRICTIVE bloquaient les parents (v4_is_member).
DROP POLICY IF EXISTS v4_students_scope ON public.students;
CREATE POLICY v4_students_scope
  ON public.students AS RESTRICTIVE FOR SELECT TO authenticated
  USING (
    public.is_platform_admin()
    OR public.v4_is_office_staff(school_id)
    OR public.v4_teacher_sees_student(school_id, id)
    OR public.is_parent_of_student(id)
    OR public.is_student_self(id)
  );

DROP POLICY IF EXISTS v4_tenant_boundary ON public.notifications_log;
CREATE POLICY v4_tenant_boundary
  ON public.notifications_log AS RESTRICTIVE FOR ALL TO authenticated
  USING (
    public.is_platform_admin()
    OR public.v4_is_member(school_id)
    OR (
      type = 'absence_late'
      AND EXISTS (
        SELECT 1 FROM public.students s
        WHERE s.id = notifications_log.student_id
          AND s.school_id = notifications_log.school_id
          AND public.is_parent_of_student(s.id)
      )
    )
  )
  WITH CHECK (public.is_platform_admin() OR public.v4_is_member(school_id));