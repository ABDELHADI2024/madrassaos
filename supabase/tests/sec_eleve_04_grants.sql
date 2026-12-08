-- Run ONLY on a disposable isolated database after applying SEC-ELEVE-04.
-- Read-only catalog assertions; no fixture writes.
DO $$
DECLARE p text;
BEGIN
  IF current_setting('madrassaos.isolated_test', true) IS DISTINCT FROM 'on' THEN
    RAISE EXCEPTION 'Isolated test opt-in required';
  END IF;
  FOREACH p IN ARRAY ARRAY['SELECT','INSERT','UPDATE','DELETE','TRUNCATE','REFERENCES','TRIGGER'] LOOP
    IF has_table_privilege('anon','public.student_requests',p) THEN
      RAISE EXCEPTION 'T11: anon effective privilege %',p;
    END IF;
    IF NOT has_table_privilege('service_role','public.student_requests',p) THEN
      RAISE EXCEPTION 'Service role regression: %',p;
    END IF;
  END LOOP;
  IF has_table_privilege('authenticated','public.student_requests','TRUNCATE') THEN
    RAISE EXCEPTION 'Authenticated TRUNCATE remains';
  END IF;
  FOREACH p IN ARRAY ARRAY['SELECT','INSERT','UPDATE','DELETE'] LOOP
    IF NOT has_table_privilege('authenticated','public.student_requests',p) THEN
      RAISE EXCEPTION 'Authenticated DML regression: %',p;
    END IF;
  END LOOP;
END;
$$;
