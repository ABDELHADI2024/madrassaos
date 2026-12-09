REVOKE TRUNCATE ON ALL TABLES IN SCHEMA public FROM PUBLIC, anon, authenticated;
ALTER DEFAULT PRIVILEGES FOR ROLE postgres IN SCHEMA public REVOKE TRUNCATE ON TABLES FROM PUBLIC, anon, authenticated;
REVOKE INSERT, UPDATE, DELETE ON public.integration_webhooks FROM PUBLIC, anon;
REVOKE SELECT ON public.integration_webhooks FROM PUBLIC, anon, authenticated;
REVOKE SELECT(secret) ON public.integration_webhooks FROM PUBLIC, anon, authenticated;
GRANT SELECT(id,school_id,name,url,events,is_active,last_triggered_at,failure_count,created_by,created_at,updated_at) ON public.integration_webhooks TO authenticated;
GRANT SELECT(secret) ON public.integration_webhooks TO service_role;
DO $$ BEGIN
IF EXISTS(select 1 from pg_class c where relnamespace='public'::regnamespace and relkind in ('r','p') and (has_table_privilege('anon',c.oid,'TRUNCATE') or has_table_privilege('authenticated',c.oid,'TRUNCATE'))) THEN RAISE EXCEPTION 'TRUNCATE_REMAINS'; END IF;
IF has_table_privilege('anon','public.integration_webhooks','INSERT') OR has_column_privilege('anon','public.integration_webhooks','secret','SELECT') OR has_column_privilege('authenticated','public.integration_webhooks','secret','SELECT') THEN RAISE EXCEPTION 'WEBHOOK_ACL_REMAINS'; END IF;
END $$;