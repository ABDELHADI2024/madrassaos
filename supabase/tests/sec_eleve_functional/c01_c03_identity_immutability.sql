-- C01-C03 identity immutability contract after candidate migration.
-- Local disposable database only. Requires fixtures + t07_t12 setup context
-- or an existing request row owned by fixture keys.
\set ON_ERROR_STOP on

DO $$
BEGIN
  IF current_setting('madrassaos.isolated_test', true) IS DISTINCT FROM 'on'
     OR inet_server_addr() IS NULL
     OR inet_server_addr() NOT IN ('127.0.0.1'::inet, '::1'::inet)
  THEN
    RAISE EXCEPTION 'Local isolated database required';
  END IF;

  IF to_regprocedure('public.sms_guard_student_request_identity()') IS NULL THEN
    RAISE EXCEPTION 'Identity guard function missing — apply candidate migration first';
  END IF;

  IF NOT EXISTS (
    SELECT 1 FROM pg_trigger
    WHERE tgrelid = 'public.student_requests'::regclass
      AND tgname = 'trg_sms_guard_student_request_identity'
      AND NOT tgisinternal
  ) THEN
    RAISE EXCEPTION 'Identity immutability trigger missing or internal-only';
  END IF;

  RAISE NOTICE 'C01-C03 identity guard catalog PASS';
END $$;
