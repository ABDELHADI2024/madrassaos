-- P0 (PH1-AG-04 reconciliation): client privileges on student_requests.
-- SEC-ELEVE-04 (20261208090604) revoked anon/PUBLIC and TRUNCATE but never
-- (re-)granted the legitimate client privileges the RBAC matrix asserts:
-- authenticated row-level DML and full service_role access. Without these
-- grants the student request workflow is unusable for authenticated users.
-- anon stays revoked (fail closed), matching the matrix contract.

GRANT SELECT, INSERT, UPDATE, DELETE ON TABLE public.student_requests TO authenticated;
GRANT ALL PRIVILEGES ON TABLE public.student_requests TO service_role;

DO $$
DECLARE p text;
BEGIN
  FOREACH p IN ARRAY ARRAY['SELECT','INSERT','UPDATE','DELETE','TRUNCATE','REFERENCES','TRIGGER'] LOOP
    IF pg_catalog.has_table_privilege('anon', 'public.student_requests', p) THEN
      RAISE EXCEPTION 'Unexpected anon privilege: %', p;
    END IF;
  END LOOP;
  IF NOT pg_catalog.has_table_privilege('authenticated', 'public.student_requests', 'SELECT') THEN
    RAISE EXCEPTION 'authenticated SELECT grant missing';
  END IF;
  IF NOT pg_catalog.has_table_privilege('service_role', 'public.student_requests', 'TRUNCATE') THEN
    RAISE EXCEPTION 'service_role grant missing';
  END IF;
END;
$$;
