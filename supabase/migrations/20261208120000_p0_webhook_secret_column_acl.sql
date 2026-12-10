-- P0-10C / LOT D — Webhook secret confidentiality (candidate only)
-- Isolated local replay / future CTO-approved application.
-- Never applied automatically against DEV or production from this branch.
-- Goal: prevent authenticated/anon direct SELECT of integration_webhooks.secret
-- while preserving service_role access for trusted integration workers.

BEGIN;

-- Column privilege contract
REVOKE SELECT (secret) ON TABLE public.integration_webhooks FROM anon;
REVOKE SELECT (secret) ON TABLE public.integration_webhooks FROM authenticated;
GRANT SELECT (secret) ON TABLE public.integration_webhooks TO service_role;

-- Other non-secret columns remain readable under RLS for authorized staff.
GRANT SELECT (
  id, school_id, name, url, events, is_active,
  last_triggered_at, failure_count, created_by, created_at, updated_at
) ON TABLE public.integration_webhooks TO authenticated;

-- Tighten row visibility: school membership alone is insufficient to list webhooks.
DROP POLICY IF EXISTS "School members can read integration_webhooks" ON public.integration_webhooks;

DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM pg_policies
    WHERE schemaname = 'public'
      AND tablename = 'integration_webhooks'
      AND policyname = 'School staff can read integration_webhooks'
  ) THEN
    CREATE POLICY "School staff can read integration_webhooks"
      ON public.integration_webhooks
      FOR SELECT TO authenticated
      USING (
        public.is_platform_admin()
        OR public.is_strict_school_owner(school_id)
        OR public.has_school_role(
          school_id,
          ARRAY['director', 'pedagogic_director', 'school_admin', 'secretary']
        )
      );
  END IF;
END $$;

COMMIT;
