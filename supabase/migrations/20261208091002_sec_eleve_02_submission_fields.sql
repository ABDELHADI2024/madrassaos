-- SEC-ELEVE-02. Replace existing trigger function, not the trigger.
-- Self identity takes precedence over staff roles. No reopening workflow introduced.
CREATE OR REPLACE FUNCTION public.sms_guard_homework_submission_fields()
RETURNS trigger LANGUAGE plpgsql SECURITY INVOKER SET search_path TO ''
AS $function$
BEGIN
  IF TG_OP = 'UPDATE' THEN
    IF NEW.student_id IS DISTINCT FROM OLD.student_id
       OR NEW.assignment_id IS DISTINCT FROM OLD.assignment_id
       OR NEW.school_id IS DISTINCT FROM OLD.school_id THEN
      RAISE EXCEPTION 'Submission identity is immutable' USING ERRCODE = '42501';
    END IF;
    IF public.is_student_self(OLD.student_id) OR public.is_student_self(NEW.student_id) THEN
      IF NEW.status IS DISTINCT FROM OLD.status
         OR NEW.teacher_feedback IS DISTINCT FROM OLD.teacher_feedback
         OR NEW.graded_by IS DISTINCT FROM OLD.graded_by
         OR NEW.graded_at IS DISTINCT FROM OLD.graded_at THEN
        RAISE EXCEPTION 'Students cannot modify grading fields' USING ERRCODE = '42501';
      END IF;
      -- Fail closed for corrected or non-submitted rows; reopening deferred.
      IF OLD.status IS DISTINCT FROM 'submitted' OR OLD.graded_at IS NOT NULL
         OR OLD.graded_by IS NOT NULL OR OLD.teacher_feedback IS NOT NULL THEN
        RAISE EXCEPTION 'Corrected submission cannot be edited by its student' USING ERRCODE = '42501';
      END IF;
    END IF;
  ELSIF TG_OP = 'INSERT' AND public.is_student_self(NEW.student_id) THEN
    IF NEW.status IS DISTINCT FROM 'submitted' OR NEW.teacher_feedback IS NOT NULL
       OR NEW.graded_by IS NOT NULL OR NEW.graded_at IS NOT NULL THEN
      RAISE EXCEPTION 'Invalid initial student submission fields' USING ERRCODE = '42501';
    END IF;
  END IF;
  RETURN NEW;
END;
$function$;
