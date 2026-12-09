-- Candidate SEC-B: isolated Factory validation required.
BEGIN;
CREATE POLICY sec_b_integration_logs_management_read ON public.integration_call_logs AS RESTRICTIVE FOR SELECT TO authenticated USING (public.is_platform_admin() OR public.is_strict_school_owner(school_id) OR public.has_school_role(school_id, ARRAY['director','pedagogic_director','school_admin','secretary']::text[]));
CREATE POLICY sec_b_webhooks_management_read ON public.integration_webhooks AS RESTRICTIVE FOR SELECT TO authenticated USING (public.is_platform_admin() OR public.is_strict_school_owner(school_id) OR public.has_school_role(school_id, ARRAY['director','pedagogic_director','school_admin','secretary']::text[]));
COMMIT;
