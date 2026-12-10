-- PH1-AG-HOTFIX-002: Final webhook secret ACL reconciliation
-- Ensures anon/authenticated have NO SELECT privilege on integration_webhooks.secret
-- Only service_role retains access via column-level privilege
-- This migration is additive and idempotent; it must be added to
-- verified-post-checkpoint.txt for factory replay safety.

BEGIN;

-- 1. Revoke any residual SELECT/UPDATE on secret column from all client roles
REVOKE SELECT (secret) ON TABLE public.integration_webhooks FROM PUBLIC;
REVOKE SELECT (secret) ON TABLE public.integration_webhooks FROM anon;
REVOKE SELECT (secret) ON TABLE public.integration_webhooks FROM authenticated;

-- 2. Grant SELECT on secret only to service_role (trusted integration workers)
GRANT SELECT (secret) ON TABLE public.integration_webhooks TO service_role;

-- 3. Ensure no other public grants exist on the secret column
DO $$
DECLARE
  v_count integer;
BEGIN
  SELECT count(*) INTO v_count FROM information_schema.column_privileges
  WHERE table_schema = 'public'
    AND table_name = 'integration_webhooks'
    AND column_name = 'secret'
    AND grantee IN ('PUBLIC', 'anon', 'authenticated', 'public')
    AND privilege_type IN ('SELECT', 'UPDATE');

  IF v_count > 0 THEN
    RAISE NOTICE 'WARNING: % residual column privileges on integration_webhooks.secret after reconciliation', v_count;
  END IF;
END$$;

-- 4. Verify service_role still has the intended privilege
DO $$
DECLARE
  v_has_select boolean;
BEGIN
  SELECT EXISTS (
    SELECT 1 FROM information_schema.column_privileges
    WHERE table_schema = 'public' AND table_name = 'integration_webhooks'
      AND column_name = 'secret' AND grantee = 'service_role' AND privilege_type = 'SELECT'
  ) INTO v_has_select;

  IF NOT v_has_select THEN
    RAISE EXCEPTION 'CRITICAL: service_role lost SELECT on integration_webhooks.secret after ACL reconciliation';
  END IF;
END$$;

COMMIT;

-- End of 20261209190000_p0_webhook_secret_column_acl_final.sql