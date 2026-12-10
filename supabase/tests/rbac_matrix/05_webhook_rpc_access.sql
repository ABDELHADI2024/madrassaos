-- ============================================================================
-- 05_webhook_rpc_access.sql — LOT D : aucune RPC ne fuite le secret des webhooks
-- ============================================================================
-- Prérequis : migrations appliquées, dont 20261208120000_p0_webhook_secret_column_acl.sql
-- (ACL colonne secret : anon/authenticated sans SELECT, service_role autorisé).
-- ============================================================================

\set ON_ERROR_STOP on

DO $$
BEGIN
  IF inet_server_addr() IS NULL
     OR NOT (inet_server_addr() IN ('127.0.0.1'::inet, '::1'::inet)
          OR inet_server_addr() <<= '172.16.0.0/12'::inet
          OR inet_server_addr() <<= '10.0.0.0/8'::inet
          OR inet_server_addr() <<= '192.168.0.0/16'::inet)
  THEN RAISE EXCEPTION 'Local isolated database required'; END IF;
END $$;

-- 1. ACL colonne : anon et authenticated n'ont aucun privilege sur secret
DO $$
DECLARE bad int;
BEGIN
  SELECT count(*) INTO bad
  FROM information_schema.column_privileges
  WHERE table_schema = 'public'
    AND table_name = 'integration_webhooks'
    AND column_name = 'secret'
    AND grantee IN ('anon', 'authenticated')
    AND privilege_type IN ('SELECT', 'UPDATE');
  IF bad > 0 THEN
    RAISE EXCEPTION 'FAIL: % privilege(s) residuels sur integration_webhooks.secret pour anon/authenticated', bad;
  END IF;
  RAISE NOTICE 'PASS ACL colonne secret: anon/authenticated sans SELECT/UPDATE';
END $$;

-- 2. service_role conserve le SELECT sur la colonne
DO $$
DECLARE ok boolean;
BEGIN
  SELECT EXISTS (
    SELECT 1 FROM information_schema.column_privileges
    WHERE table_schema = 'public' AND table_name = 'integration_webhooks'
      AND column_name = 'secret' AND grantee = 'service_role' AND privilege_type = 'SELECT'
  ) INTO ok;
  IF NOT ok THEN RAISE EXCEPTION 'FAIL: service_role a perdu SELECT sur secret'; END IF;
  RAISE NOTICE 'PASS service_role conserve SELECT sur secret';
END $$;

-- 3. Aucune fonction (definer ou invoker) ne SELECTionne la colonne secret
DO $$
DECLARE
  rec record;
  leaked int := 0;
BEGIN
  FOR rec IN
    SELECT p.proname, n.nspname
    FROM pg_proc p
    JOIN pg_namespace n ON n.oid = p.pronamespace
    WHERE n.nspname = 'public'
      AND p.prosrc ILIKE '%integration\_webhooks%'
      AND p.prosrc ILIKE '%secret%'
      AND p.prosrc ILIKE '%select%'
  LOOP
    RAISE EXCEPTION 'FAIL: la fonction %.% semble exposer le secret (corps %)', rec.nspname, rec.proname, left(rec.prosrc, 120);
    leaked := leaked + 1;
  END LOOP;
  RAISE NOTICE 'PASS aucune fonction SQL ne retourne integration_webhooks.secret';
END $$;

-- 4. Politique de lecture restreinte au staff (post LOT D)
DO $$
DECLARE pol record;
BEGIN
  FOR pol IN
    SELECT policyname, tablename FROM pg_policies
    WHERE schemaname = 'public' AND tablename = 'integration_webhooks'
  LOOP
    IF pol.policyname = 'School members can read' THEN
      RAISE EXCEPTION 'FAIL: ancienne politique large "School members can read" encore presente sur %', pol.tablename;
    END IF;
  END LOOP;
  RAISE NOTICE 'PASS politique de lecture restreinte au staff';
END $$;
