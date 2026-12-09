-- PH1 CTO: effective webhook ACL, no client access to secret.
BEGIN;
REVOKE ALL PRIVILEGES ON TABLE public.integration_webhooks FROM PUBLIC, anon, authenticated;
REVOKE ALL PRIVILEGES (secret) ON TABLE public.integration_webhooks FROM PUBLIC, anon, authenticated;
GRANT SELECT (id, school_id, name, url, events, is_active, last_triggered_at, failure_count, created_by, created_at, updated_at)
 ON public.integration_webhooks TO authenticated;
GRANT UPDATE (name, url, events, is_active)
 ON public.integration_webhooks TO authenticated;
GRANT SELECT (secret) ON public.integration_webhooks TO service_role;
-- Creation requires a server-side secret; no direct client INSERT or DELETE.
DO $$
DECLARE r text; p text; c text;
BEGIN
 FOR r IN SELECT unnest(ARRAY['anon','authenticated']) LOOP
  FOR p IN SELECT unnest(ARRAY['SELECT','INSERT','UPDATE','REFERENCES']) LOOP
   IF has_column_privilege(r,'public.integration_webhooks','secret',p) THEN
    RAISE EXCEPTION 'Residual secret privilege: % %', r,p;
   END IF;
  END LOOP;
  FOR p IN SELECT unnest(ARRAY['SELECT','INSERT','UPDATE','DELETE','TRUNCATE','REFERENCES','TRIGGER']) LOOP
   IF has_table_privilege(r,'public.integration_webhooks',p) THEN
    RAISE EXCEPTION 'Residual table privilege: % %',r,p;
   END IF;
  END LOOP;
 END LOOP;
 IF NOT has_column_privilege('service_role','public.integration_webhooks','secret','SELECT') THEN
  RAISE EXCEPTION 'service_role secret SELECT missing';
 END IF;
END $$;
COMMIT;
