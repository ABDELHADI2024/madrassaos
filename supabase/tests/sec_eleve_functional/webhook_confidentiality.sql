-- Candidate confidentiality contract. Local disposable database only.
-- No real webhook values are read, including on failure.
\set ON_ERROR_STOP on
DO $$
BEGIN
 IF current_setting('madrassaos.isolated_test',true) IS DISTINCT FROM 'on'
 OR inet_server_addr() IS NULL OR inet_server_addr() NOT IN ('127.0.0.1'::inet,'::1'::inet)
 THEN RAISE EXCEPTION 'Local isolated database required'; END IF;
 IF has_column_privilege('anon','public.integration_webhooks','secret','SELECT') THEN
 RAISE EXCEPTION 'Webhook secret exposed by anon ACL'; END IF;
 IF has_column_privilege('authenticated','public.integration_webhooks','secret','SELECT') THEN
 RAISE EXCEPTION 'Webhook secret exposed by authenticated ACL'; END IF;
 IF NOT has_column_privilege('service_role','public.integration_webhooks','secret','SELECT') THEN
 RAISE EXCEPTION 'Trusted integration service lost secret access'; END IF;
 RAISE NOTICE 'Webhook direct-column ACL contract PASS';
END $$;
-- This is a proposed direct-access contract, not a full confidentiality proof.
-- RPCs, views, inherited roles, HTTP consumers and synthetic row tests remain required.
