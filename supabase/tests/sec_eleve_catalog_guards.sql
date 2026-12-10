-- Isolated database only. Catalog checks, not functional RBAC tests.
DO $$
DECLARE n text;
BEGIN
 IF current_setting('madrassaos.isolated_test',true) IS DISTINCT FROM 'on' THEN
   RAISE EXCEPTION 'Isolated test opt-in required';
 END IF;
 FOREACH n IN ARRAY ARRAY['sec_eleve_submission_insert','sec_eleve_submission_update','sec_eleve_request_insert_guard','sec_eleve_request_no_self_review'] LOOP
   IF NOT EXISTS (SELECT 1 FROM pg_catalog.pg_policies WHERE schemaname='public' AND policyname=n AND permissive='RESTRICTIVE' AND 'authenticated'=ANY(roles)) THEN
     RAISE EXCEPTION 'Missing restrictive guard %',n;
   END IF;
 END LOOP;
 IF NOT EXISTS (SELECT 1 FROM pg_catalog.pg_policies WHERE schemaname='public' AND tablename='homework_submissions' AND policyname='v4_module_guard' AND permissive='RESTRICTIVE') THEN
   RAISE EXCEPTION 'M03 guard missing';
 END IF;
 IF NOT EXISTS (SELECT 1 FROM pg_catalog.pg_trigger WHERE tgrelid='public.homework_submissions'::regclass AND tgfoid='public.sms_guard_homework_submission_fields()'::regprocedure AND tgenabled IN ('O','A') AND NOT tgisinternal) THEN
   RAISE EXCEPTION 'Submission trigger missing or disabled';
 END IF;
END;
$$;
