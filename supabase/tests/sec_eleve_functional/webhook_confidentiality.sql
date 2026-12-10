-- Candidate confidentiality contract. Local disposable database only.
-- No real webhook values are read, including on failure.
\set ON_ERROR_STOP on
DO $$
BEGIN
  IF current_setting('madrassaos.isolated_test',true) IS DISTINCT FROM 'on'
     OR inet_server_addr() IS NULL
     OR NOT (inet_server_addr() IN ('127.0.0.1'::inet,'::1'::inet)
          OR inet_server_addr() <<= '172.16.0.0/12'::inet
          OR inet_server_addr() <<= '10.0.0.0/8'::inet
          OR inet_server_addr() <<= '192.168.0.0/16'::inet)
  THEN
    RAISE EXCEPTION 'Local isolated database required';
  END IF;

  IF to_regclass('public.integration_webhooks') IS NULL THEN
    RAISE EXCEPTION 'integration_webhooks table missing — apply baseline before this contract';
  END IF;

  -- Direct column ACL: anon and authenticated must not SELECT secret.
  IF has_column_privilege('anon','public.integration_webhooks','secret','SELECT') THEN
    RAISE EXCEPTION 'Webhook secret exposed by anon ACL';
  END IF;
  IF has_column_privilege('authenticated','public.integration_webhooks','secret','SELECT') THEN
    RAISE EXCEPTION 'Webhook secret exposed by authenticated ACL';
  END IF;
  IF NOT has_column_privilege('service_role','public.integration_webhooks','secret','SELECT') THEN
    RAISE EXCEPTION 'Trusted integration service lost secret access';
  END IF;

  -- Non-secret operational columns remain usable by authenticated under RLS.
  IF NOT has_column_privilege('authenticated','public.integration_webhooks','url','SELECT') THEN
    RAISE EXCEPTION 'Authenticated lost non-secret webhook column access';
  END IF;

  RAISE NOTICE 'Webhook direct-column ACL contract PASS';
END $$;

-- Policy inventory: membership-wide SELECT policy must not remain.
DO $$
BEGIN
  IF EXISTS (
    SELECT 1 FROM pg_policies
    WHERE schemaname = 'public'
      AND tablename = 'integration_webhooks'
      AND policyname = 'School members can read integration_webhooks'
  ) THEN
    RAISE EXCEPTION 'Over-broad membership SELECT policy still present on integration_webhooks';
  END IF;

  IF NOT EXISTS (
    SELECT 1 FROM pg_policies
    WHERE schemaname = 'public'
      AND tablename = 'integration_webhooks'
      AND policyname = 'School staff can read integration_webhooks'
  ) THEN
    RAISE EXCEPTION 'Staff-restricted SELECT policy missing on integration_webhooks';
  END IF;

  RAISE NOTICE 'Webhook RLS policy contract PASS';
END $$;

-- This is a proposed direct-access contract, not a full confidentiality proof.
-- RPCs, views, inherited roles, HTTP consumers and synthetic row tests remain required.
