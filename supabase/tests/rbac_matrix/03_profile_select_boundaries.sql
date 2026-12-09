\set ON_ERROR_STOP on

DO $$
BEGIN
  IF current_setting('madrassaos.isolated_test', true) IS DISTINCT FROM 'on'
     OR inet_server_addr() IS NULL
     OR NOT (inet_server_addr() IN ('127.0.0.1'::inet, '::1'::inet)
          OR inet_server_addr() <<= '172.16.0.0/12'::inet
          OR inet_server_addr() <<= '10.0.0.0/8'::inet
          OR inet_server_addr() <<= '192.168.0.0/16'::inet)
  THEN
    RAISE EXCEPTION 'Local isolated database required for profile select boundaries';
  END IF;
END $$;

RESET ROLE;
SET LOCAL ROLE anon;
SELECT pg_temp.rbac_expect_no_privilege('anon', 'public.students'::regclass, 'SELECT');
SELECT pg_temp.rbac_expect_no_privilege('anon', 'public.school_payments'::regclass, 'SELECT');
SELECT pg_temp.rbac_expect_no_privilege('anon', 'public.student_requests'::regclass, 'SELECT');
RESET ROLE;

SET LOCAL ROLE authenticated;
SELECT pg_temp.rbac_expect_privilege('authenticated', 'public.students'::regclass, 'SELECT');
SELECT pg_temp.rbac_expect_privilege('authenticated', 'public.student_requests'::regclass, 'SELECT');
SELECT pg_temp.rbac_expect_no_privilege('authenticated', 'public.integration_webhooks'::regclass, 'SELECT');
RESET ROLE;
