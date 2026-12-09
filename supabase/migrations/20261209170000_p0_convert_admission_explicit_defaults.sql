-- PED-R2 residual: make enrollment and guardian link columns explicit on convert.
-- Relies on existing defaults but documents intent and survives schema tightenings.

CREATE OR REPLACE FUNCTION public.sms_convert_admission(
  p_school uuid,
  p_year uuid,
  p_admission uuid,
  p_class uuid,
  p_student uuid DEFAULT NULL
)
RETURNS uuid
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = ''
AS $$
DECLARE
  a public.admissions%ROWTYPE;
  sid uuid;
  gid uuid;
  matric text;
BEGIN
  IF auth.uid() IS NULL
     OR NOT public.v4_has_role(
       p_school,
       ARRAY['owner','director','pedagogic_director','school_admin','secretary','admissions']
     )
     OR NOT public.v4_module_enabled(p_school, 'M02') THEN
    RAISE EXCEPTION 'Admission access denied' USING ERRCODE = '42501';
  END IF;

  SELECT * INTO a
    FROM public.admissions
   WHERE id = p_admission
     AND school_id = p_school
     AND target_academic_year_id = p_year
   FOR UPDATE;
  IF NOT FOUND THEN
    RAISE EXCEPTION 'Admission unavailable' USING ERRCODE = 'P0002';
  END IF;

  IF a.stage = 'converted' THEN
    IF a.converted_student_id IS NULL
       OR (p_student IS NOT NULL AND p_student <> a.converted_student_id)
       OR NOT EXISTS (
         SELECT 1 FROM public.enrollments
          WHERE school_id = p_school
            AND student_id = a.converted_student_id
            AND academic_year_id = p_year
            AND class_id = p_class
       ) THEN
      RAISE EXCEPTION 'Conversion conflict' USING ERRCODE = '23505';
    END IF;
    RETURN a.converted_student_id;
  END IF;

  IF a.stage <> 'accepted' THEN
    RAISE EXCEPTION 'Admission not accepted' USING ERRCODE = '22023';
  END IF;

  IF NOT EXISTS (
    SELECT 1 FROM public.classes
     WHERE id = p_class AND school_id = p_school AND academic_year_id = p_year
  ) THEN
    RAISE EXCEPTION 'Invalid class' USING ERRCODE = '22023';
  END IF;

  IF NOT EXISTS (
    SELECT 1 FROM public.academic_years
     WHERE id = p_year AND school_id = p_school
  ) THEN
    RAISE EXCEPTION 'Invalid year' USING ERRCODE = '22023';
  END IF;

  IF p_student IS NULL THEN
    matric := 'STU-' || replace(pg_catalog.gen_random_uuid()::text, '-', '');
    INSERT INTO public.students(school_id, matricule, student_number, first_name, last_name)
    VALUES (p_school, matric, matric, a.candidate_first_name, a.candidate_last_name)
    RETURNING id INTO sid;
  ELSE
    SELECT id INTO sid
      FROM public.students
     WHERE id = p_student AND school_id = p_school
     FOR UPDATE;
    IF NOT FOUND THEN
      RAISE EXCEPTION 'Student unavailable' USING ERRCODE = 'P0002';
    END IF;
  END IF;

  INSERT INTO public.enrollments(school_id, student_id, academic_year_id, class_id, status, enrolled_at)
  VALUES (p_school, sid, p_year, p_class, 'enrolled', CURRENT_DATE);

  INSERT INTO public.guardians(school_id, full_name, phone, email)
  VALUES (p_school, a.guardian_name, a.guardian_phone, a.guardian_email)
  RETURNING id INTO gid;

  INSERT INTO public.student_guardians(
    school_id, student_id, guardian_id, is_primary, relationship, is_financial_responsible
  )
  VALUES (p_school, sid, gid, true, 'parent', true);

  UPDATE public.admissions
     SET stage = 'converted',
         converted_student_id = sid,
         updated_at = now()
   WHERE id = a.id AND school_id = p_school AND stage = 'accepted';
  IF NOT FOUND THEN
    RAISE EXCEPTION 'Conversion denied' USING ERRCODE = '42501';
  END IF;

  RETURN sid;
END;
$$;

REVOKE ALL ON FUNCTION public.sms_convert_admission(uuid, uuid, uuid, uuid, uuid) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.sms_convert_admission(uuid, uuid, uuid, uuid, uuid) TO authenticated, service_role;
