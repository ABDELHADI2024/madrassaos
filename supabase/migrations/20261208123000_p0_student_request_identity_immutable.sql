-- P0-10C / LOT B — Student request identity immutability (candidate only)
-- Blocks reassignment of student_id, school_id, academic_year_id after insert.
-- Isolated/local validation only. Never auto-applied to DEV or production.

BEGIN;

CREATE OR REPLACE FUNCTION public.sms_guard_student_request_identity()
RETURNS trigger
LANGUAGE plpgsql
SECURITY INVOKER
SET search_path = public
AS $$
BEGIN
  IF TG_OP = 'UPDATE' THEN
    IF NEW.student_id IS DISTINCT FROM OLD.student_id THEN
      RAISE EXCEPTION 'student_requests.student_id is immutable'
        USING ERRCODE = '42501';
    END IF;
    IF NEW.school_id IS DISTINCT FROM OLD.school_id THEN
      RAISE EXCEPTION 'student_requests.school_id is immutable'
        USING ERRCODE = '42501';
    END IF;
    IF NEW.academic_year_id IS DISTINCT FROM OLD.academic_year_id THEN
      RAISE EXCEPTION 'student_requests.academic_year_id is immutable'
        USING ERRCODE = '42501';
    END IF;
  END IF;
  RETURN NEW;
END;
$$;

DROP TRIGGER IF EXISTS trg_sms_guard_student_request_identity ON public.student_requests;

CREATE TRIGGER trg_sms_guard_student_request_identity
  BEFORE UPDATE ON public.student_requests
  FOR EACH ROW
  EXECUTE FUNCTION public.sms_guard_student_request_identity();

COMMENT ON FUNCTION public.sms_guard_student_request_identity() IS
  'P0 candidate: staff may review status but must not reassign request identity fields.';

COMMIT;
