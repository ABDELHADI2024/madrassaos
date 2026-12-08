\set ON_ERROR_STOP on
-- Table-level privilege baseline for PostgREST roles.
-- Business RLS still gates row visibility; this catches grant regressions.

DO $$
DECLARE
  t text;
BEGIN
  FOREACH t IN ARRAY ARRAY[
    'students','classes','enrollments','homework_assignments',
    'homework_submissions','student_requests','attendance_records',
    'evaluations','grade_entries','integration_webhooks'
  ] LOOP
    IF to_regclass('public.' || t) IS NULL THEN
      RAISE EXCEPTION 'Required table public.% missing for RBAC matrix', t;
    END IF;

    -- Anonymous must never hold DML on school business tables.
    PERFORM pg_temp.rbac_expect_no_privilege('anon', ('public.' || t)::regclass, 'INSERT');
    PERFORM pg_temp.rbac_expect_no_privilege('anon', ('public.' || t)::regclass, 'UPDATE');
    PERFORM pg_temp.rbac_expect_no_privilege('anon', ('public.' || t)::regclass, 'DELETE');

    -- Truncate is never acceptable for client roles.
    PERFORM pg_temp.rbac_expect_no_privilege('authenticated', ('public.' || t)::regclass, 'TRUNCATE');
    PERFORM pg_temp.rbac_expect_no_privilege('anon', ('public.' || t)::regclass, 'TRUNCATE');
  END LOOP;

  -- Webhook secret column contract (aligned with LOT D).
  IF has_column_privilege('anon', 'public.integration_webhooks', 'secret', 'SELECT')
     OR has_column_privilege('authenticated', 'public.integration_webhooks', 'secret', 'SELECT')
  THEN
    RAISE EXCEPTION 'RBAC matrix: webhook secret still readable by client roles';
  END IF;

  RAISE NOTICE 'RBAC catalog privilege baseline PASS';
END $$;
