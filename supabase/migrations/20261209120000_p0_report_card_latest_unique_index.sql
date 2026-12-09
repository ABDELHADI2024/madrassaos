-- P0 (EC-016 / PED-R9): report-card snapshot persistence must match the real
-- DEV schema (term text, general_average, class_rank, payload_hash,
-- visa_signed_by/visa_signed_at, is_published_to_family; versioning by
-- MAX(version), no is_latest column). Replaces the earlier is_latest-based
-- unique index whose target column does not exist on DEV.
-- Replay-safe: IF NOT EXISTS / CREATE OR REPLACE.

-- 1. Uniqueness of a version per (school, year, student, term): any race that
--    would insert the same version twice fails loudly instead of corrupting
--    the bulletin history.
CREATE UNIQUE INDEX IF NOT EXISTS uq_report_card_snapshots_version
  ON public.report_card_snapshots (school_id, academic_year_id, student_id, term, version);

-- 2. Atomic, concurrency-safe snapshot creation: advisory lock serializes
--    generations per student+term; version is computed inside the same
--    transaction; the previous snapshot is never modified or removed, so a
--    failed generation cannot destroy the last valid bulletin.
CREATE OR REPLACE FUNCTION public.sms_generate_report_card_snapshot(
  p_school_id uuid,
  p_academic_year_id uuid,
  p_student_id uuid,
  p_class_id uuid,
  p_term text,
  p_general_average numeric,
  p_class_rank integer,
  p_total_students integer,
  p_payload jsonb,
  p_payload_hash text,
  p_actor uuid
) RETURNS integer
LANGUAGE plpgsql
SECURITY INVOKER
SET search_path = 'public'
AS $$
DECLARE
  v_next_version integer;
BEGIN
  PERFORM pg_advisory_xact_lock(
    hashtext('report_card:' || p_school_id::text || ':' || p_student_id::text || ':' || p_term)
  );

  SELECT COALESCE(MAX(version), 0) + 1 INTO v_next_version
    FROM public.report_card_snapshots
   WHERE school_id = p_school_id
     AND academic_year_id = p_academic_year_id
     AND student_id = p_student_id
     AND term = p_term;

  INSERT INTO public.report_card_snapshots (
    school_id, academic_year_id, class_id, student_id, term,
    version, general_average, class_rank, total_students,
    payload, payload_hash, visa_signed_by, visa_signed_at,
    is_published_to_family
  ) VALUES (
    p_school_id, p_academic_year_id, p_class_id, p_student_id, p_term,
    v_next_version, p_general_average, p_class_rank, p_total_students,
    p_payload, p_payload_hash, p_actor, now(), false
  );

  RETURN v_next_version;
END;
$$;
