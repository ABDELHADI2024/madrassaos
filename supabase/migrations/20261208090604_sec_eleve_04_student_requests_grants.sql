-- SEC-ELEVE-04: remove unnecessary anonymous privileges and RLS-exempt TRUNCATE.
-- Prepared only; do not apply before isolated validation and deployment approval.
-- Preserve authenticated row-level DML and service_role privileges.
REVOKE ALL PRIVILEGES ON TABLE public.student_requests FROM anon, PUBLIC;
REVOKE TRUNCATE ON TABLE public.student_requests FROM authenticated;
-- Fail closed if inherited grants still expose the table.
DO $$
DECLARE p text;
BEGIN
  FOREACH p IN ARRAY ARRAY['SELECT','INSERT','UPDATE','DELETE','TRUNCATE','REFERENCES','TRIGGER'] LOOP
    IF pg_catalog.has_table_privilege('anon', 'public.student_requests', p) THEN
      RAISE EXCEPTION 'Unexpected inherited anon privilege: %', p;
    END IF;
  END LOOP;
  IF pg_catalog.has_table_privilege('authenticated', 'public.student_requests', 'TRUNCATE') THEN
    RAISE EXCEPTION 'Unexpected inherited authenticated TRUNCATE';
  END IF;
END;
$$;
