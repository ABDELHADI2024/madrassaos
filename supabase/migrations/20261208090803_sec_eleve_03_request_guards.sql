-- SEC-ELEVE-03: independent safeguards; finance processing rights unchanged.
-- Nullable academic year preserved; supplied year must belong to the school.
DROP POLICY IF EXISTS sec_eleve_request_insert_guard ON public.student_requests;
CREATE POLICY sec_eleve_request_insert_guard ON public.student_requests
AS RESTRICTIVE FOR INSERT TO authenticated
WITH CHECK (
  auth.uid() IS NOT NULL
  AND public.is_student_self(student_id)
  AND status = 'pending'
  AND reviewed_by IS NULL AND reviewed_at IS NULL
  AND EXISTS (SELECT 1 FROM public.students s
    WHERE s.id = student_requests.student_id AND s.school_id = student_requests.school_id)
  AND (academic_year_id IS NULL OR EXISTS (
    SELECT 1 FROM public.academic_years y
    WHERE y.id = student_requests.academic_year_id AND y.school_id = student_requests.school_id))
);
-- Both old and new rows must not be the actor's own request.
-- Existing permissive staff policy remains necessary.
DROP POLICY IF EXISTS sec_eleve_request_no_self_review ON public.student_requests;
CREATE POLICY sec_eleve_request_no_self_review ON public.student_requests
AS RESTRICTIVE FOR UPDATE TO authenticated
USING (auth.uid() IS NOT NULL AND NOT public.is_student_self(student_id))
WITH CHECK (
  auth.uid() IS NOT NULL AND NOT public.is_student_self(student_id)
  AND EXISTS (SELECT 1 FROM public.students s
    WHERE s.id = student_requests.student_id AND s.school_id = student_requests.school_id)
  AND (academic_year_id IS NULL OR EXISTS (
    SELECT 1 FROM public.academic_years y
    WHERE y.id = student_requests.academic_year_id AND y.school_id = student_requests.school_id))
);
-- Deferred: immutable request identity and staff review workflow pending isolated tests.
