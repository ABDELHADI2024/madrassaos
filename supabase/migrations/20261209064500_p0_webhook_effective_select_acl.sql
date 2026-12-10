-- Phase 1 P0: follow-up to 20261208120000. Candidate; validate isolated before DEV.
BEGIN;
REVOKE SELECT ON TABLE public.integration_webhooks FROM PUBLIC, anon, authenticated;
REVOKE SELECT (secret) ON TABLE public.integration_webhooks FROM PUBLIC, anon, authenticated;
GRANT SELECT (id, school_id, name, url, events, is_active,
  last_triggered_at, failure_count, created_by, created_at, updated_at)
  ON TABLE public.integration_webhooks TO authenticated;
GRANT SELECT (secret) ON TABLE public.integration_webhooks TO service_role;
DO $$
BEGIN
  IF pg_catalog.has_column_privilege('anon', 'public.integration_webhooks', 'secret', 'SELECT')
     OR pg_catalog.has_column_privilege('authenticated', 'public.integration_webhooks', 'secret', 'SELECT') THEN
    RAISE EXCEPTION 'Webhook secret remains readable through effective grants';
  END IF;
  IF NOT pg_catalog.has_column_privilege('service_role', 'public.integration_webhooks', 'secret', 'SELECT')
     OR NOT pg_catalog.has_column_privilege('authenticated', 'public.integration_webhooks', 'id', 'SELECT') THEN
    RAISE EXCEPTION 'Required webhook read privileges missing';
  END IF;
END $$;
COMMIT;
