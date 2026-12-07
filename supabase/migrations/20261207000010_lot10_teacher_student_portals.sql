-- LOT-10: Portails Enseignant et Élève (affectations, devoirs, notes publiées, demandes élève, RLS)

-- 0. Ensure required enum values exist
ALTER TYPE public.evaluation_status ADD VALUE IF NOT EXISTS 'published';
ALTER TYPE public.enrollment_status ADD VALUE IF NOT EXISTS 'active';

-- 1. Align homework_assignments & homework_submissions with portal actions
ALTER TABLE public.homework_assignments
  ADD COLUMN IF NOT EXISTS academic_year_id UUID REFERENCES public.academic_years(id) ON DELETE CASCADE,
  ADD COLUMN IF NOT EXISTS is_published BOOLEAN NOT NULL DEFAULT TRUE;

ALTER TABLE public.homework_submissions
  ADD COLUMN IF NOT EXISTS graded_by UUID REFERENCES public.profiles(id),
  ADD COLUMN IF NOT EXISTS graded_at TIMESTAMPTZ;

-- 2. Align messages with optional student context
ALTER TABLE public.messages
  ADD COLUMN IF NOT EXISTS student_id UUID REFERENCES public.students(id) ON DELETE SET NULL;

-- 3. Student authorized requests (COM-SPO-04)
CREATE TABLE IF NOT EXISTS public.student_requests (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  school_id UUID NOT NULL REFERENCES public.schools(id) ON DELETE CASCADE,
  academic_year_id UUID REFERENCES public.academic_years(id) ON DELETE SET NULL,
  student_id UUID NOT NULL REFERENCES public.students(id) ON DELETE CASCADE,
  request_type TEXT NOT NULL CHECK (request_type IN ('certificate', 'absence_justification', 'schedule_inquiry', 'other')),
  subject TEXT NOT NULL,
  details TEXT NOT NULL,
  status TEXT NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'approved', 'rejected')),
  reviewed_by UUID REFERENCES public.profiles(id),
  reviewed_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_student_requests_school_student
  ON public.student_requests (school_id, student_id, created_at DESC);

ALTER TABLE public.student_requests ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS student_requests_select_scoped ON public.student_requests;
CREATE POLICY student_requests_select_scoped
  ON public.student_requests FOR SELECT TO authenticated
  USING (
    public.is_platform_admin()
    OR public.v4_is_office_staff(school_id)
    OR public.is_student_self(student_id)
    OR public.is_parent_of_student(student_id)
  );

DROP POLICY IF EXISTS student_requests_insert_scoped ON public.student_requests;
CREATE POLICY student_requests_insert_scoped
  ON public.student_requests FOR INSERT TO authenticated
  WITH CHECK (
    public.is_student_self(student_id)
    AND EXISTS (
      SELECT 1 FROM public.students s
       WHERE s.id = student_id AND s.school_id = student_requests.school_id
    )
  );

DROP POLICY IF EXISTS student_requests_update_staff ON public.student_requests;
CREATE POLICY student_requests_update_staff
  ON public.student_requests FOR UPDATE TO authenticated
  USING (public.is_platform_admin() OR public.v4_is_office_staff(school_id))
  WITH CHECK (public.is_platform_admin() OR public.v4_is_office_staff(school_id));

-- 4. Restrict student/parent grade_entries read to published or locked evaluations only (COM-SPO-03)
DROP POLICY IF EXISTS v4_grade_entries_read_scope ON public.grade_entries;
CREATE POLICY v4_grade_entries_read_scope ON public.grade_entries AS RESTRICTIVE FOR SELECT TO authenticated
  USING (
    public.is_platform_admin()
    OR public.v4_has_role(school_id, ARRAY['owner','director','pedagogic_director','school_admin','secretary'])
    OR EXISTS (
      SELECT 1 FROM public.evaluations ev
       WHERE ev.id = evaluation_id
         AND public.v4_teacher_can(ev.school_id, ev.class_id, ev.subject_id)
    )
    OR (
      (public.is_parent_of_student(student_id) OR public.is_student_self(student_id))
      AND EXISTS (
        SELECT 1 FROM public.evaluations ev
         WHERE ev.id = evaluation_id
           AND ev.status IN ('published', 'locked')
      )
    )
  );

-- 5. Restrict student/parent homework_assignments read to published assignments in active enrollments
DROP POLICY IF EXISTS v4_homework_read_scope ON public.homework_assignments;
CREATE POLICY v4_homework_read_scope ON public.homework_assignments AS RESTRICTIVE FOR SELECT TO authenticated
  USING (
    public.is_platform_admin()
    OR public.v4_is_office_staff(school_id)
    OR public.v4_teacher_can(school_id, class_id, NULL)
    OR (
      is_published = TRUE
      AND EXISTS (
        SELECT 1 FROM public.enrollments e
         WHERE e.class_id = homework_assignments.class_id
           AND e.school_id = homework_assignments.school_id
           AND e.status IN ('enrolled', 'active')
           AND (public.is_parent_of_student(e.student_id) OR public.is_student_self(e.student_id))
      )
    )
  );

-- 6. Guard homework_submissions: students cannot modify teacher_feedback / grading fields
CREATE OR REPLACE FUNCTION public.sms_guard_homework_submission_fields()
RETURNS TRIGGER
LANGUAGE plpgsql
SECURITY INVOKER
SET search_path = ''
AS $$
BEGIN
  IF public.is_student_self(NEW.student_id)
     AND NOT public.is_platform_admin()
     AND NOT public.v4_is_office_staff(NEW.school_id) THEN
    IF TG_OP = 'INSERT' THEN
      NEW.teacher_feedback := NULL;
      NEW.graded_by := NULL;
      NEW.graded_at := NULL;
      NEW.status := 'submitted';
    ELSIF TG_OP = 'UPDATE' THEN
      IF NEW.teacher_feedback IS DISTINCT FROM OLD.teacher_feedback
         OR NEW.graded_by IS DISTINCT FROM OLD.graded_by
         OR NEW.graded_at IS DISTINCT FROM OLD.graded_at THEN
        RAISE EXCEPTION 'Students cannot modify grading feedback' USING ERRCODE = '42501';
      END IF;
    END IF;
  END IF;
  RETURN NEW;
END;
$$;

DROP TRIGGER IF EXISTS sms_guard_homework_submission_fields ON public.homework_submissions;
CREATE TRIGGER sms_guard_homework_submission_fields
BEFORE INSERT OR UPDATE ON public.homework_submissions
FOR EACH ROW EXECUTE FUNCTION public.sms_guard_homework_submission_fields();
