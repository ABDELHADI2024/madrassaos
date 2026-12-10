-- SEC-ELEVE-01. Existing permissive access and restrictive M03 remain intact.
-- No DELETE or SELECT policy changes. NULL-year student writes fail closed pending reconciliation.
-- Subqueries deliberately respect caller RLS; isolated role tests required.
DROP POLICY IF EXISTS sec_eleve_submission_insert ON public.homework_submissions;
CREATE POLICY sec_eleve_submission_insert ON public.homework_submissions
AS RESTRICTIVE FOR INSERT TO authenticated WITH CHECK (auth.uid() IS NOT NULL AND EXISTS (
 SELECT 1 FROM public.homework_assignments a
 JOIN public.students s ON s.id = homework_submissions.student_id AND s.school_id = a.school_id
 WHERE a.id = homework_submissions.assignment_id AND a.school_id = homework_submissions.school_id
 AND (
   (public.is_student_self(s.id) AND a.is_published IS TRUE AND EXISTS (
     SELECT 1 FROM public.enrollments e WHERE e.student_id=s.id AND e.school_id=a.school_id
       AND e.class_id=a.class_id AND e.academic_year_id=a.academic_year_id
       AND e.status IN ('enrolled','active')))
   OR (NOT public.is_student_self(s.id) AND (
     public.is_platform_admin() OR public.v4_is_management(a.school_id)
     OR (a.subject_id IS NOT NULL AND public.v4_teacher_can(a.school_id,a.class_id,a.subject_id))))
 )));
DROP POLICY IF EXISTS sec_eleve_submission_update ON public.homework_submissions;
CREATE POLICY sec_eleve_submission_update ON public.homework_submissions
AS RESTRICTIVE FOR UPDATE TO authenticated USING (auth.uid() IS NOT NULL AND EXISTS (
 SELECT 1 FROM public.homework_assignments a
 JOIN public.students s ON s.id = homework_submissions.student_id AND s.school_id = a.school_id
 WHERE a.id = homework_submissions.assignment_id AND a.school_id = homework_submissions.school_id
 AND (
   (public.is_student_self(s.id) AND a.is_published IS TRUE AND EXISTS (
     SELECT 1 FROM public.enrollments e WHERE e.student_id=s.id AND e.school_id=a.school_id
       AND e.class_id=a.class_id AND e.academic_year_id=a.academic_year_id
       AND e.status IN ('enrolled','active')))
   OR (NOT public.is_student_self(s.id) AND (
     public.is_platform_admin() OR public.v4_is_management(a.school_id)
     OR (a.subject_id IS NOT NULL AND public.v4_teacher_can(a.school_id,a.class_id,a.subject_id))))
 ))) WITH CHECK (auth.uid() IS NOT NULL AND EXISTS (
 SELECT 1 FROM public.homework_assignments a
 JOIN public.students s ON s.id = homework_submissions.student_id AND s.school_id = a.school_id
 WHERE a.id = homework_submissions.assignment_id AND a.school_id = homework_submissions.school_id
 AND (
   (public.is_student_self(s.id) AND a.is_published IS TRUE AND EXISTS (
     SELECT 1 FROM public.enrollments e WHERE e.student_id=s.id AND e.school_id=a.school_id
       AND e.class_id=a.class_id AND e.academic_year_id=a.academic_year_id
       AND e.status IN ('enrolled','active')))
   OR (NOT public.is_student_self(s.id) AND (
     public.is_platform_admin() OR public.v4_is_management(a.school_id)
     OR (a.subject_id IS NOT NULL AND public.v4_teacher_can(a.school_id,a.class_id,a.subject_id))))
 )));
