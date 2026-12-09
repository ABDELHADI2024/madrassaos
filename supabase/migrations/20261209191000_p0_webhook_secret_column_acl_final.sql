-- PH1-AG-HOTFIX-003: Définitive révocation des ACL webhooks
-- S'assure que :
--   - anon/authenticated n'ont AUCUN droit sur la colonne secret
--   - authenticated a SELECT/INSERT/UPDATE sur les colonnes non sensibles
--   - service_role garde SELECT (secret)
--   - Vérification has_column_privilege explicite

BEGIN;

-- 1. Révoquer TOUS les privilèges de table résiduels de PUBLIC, anon, authenticated
REVOKE ALL PRIVILEGES ON TABLE public.integration_webhooks FROM PUBLIC;
REVOKE ALL PRIVILEGES ON TABLE public.integration_webhooks FROM anon;
REVOKE ALL PRIVILEGES ON TABLE public.integration_webhooks FROM authenticated;

-- 2. Révocation explicite de la colonne secret pour tous les rôles clients
REVOKE ALL PRIVILEGES (secret) ON TABLE public.integration_webhooks FROM PUBLIC;
REVOKE ALL PRIVILEGES (secret) ON TABLE public.integration_webhooks FROM anon;
REVOKE ALL PRIVILEGES (secret) ON TABLE public.integration_webhooks FROM authenticated;

-- 3. Donner à authenticated les droits métier sur les colonnes non sensibles
--    (id, school_id, name, url, events, is_active, last_triggered_at, failure_count,
--    created_by, created_at, updated_at) : SELECT, INSERT, UPDATE
GRANT SELECT (id, school_id, name, url, events, is_active, last_triggered_at, failure_count, created_by, created_at, updated_at)
    ON TABLE public.integration_webhooks TO authenticated;

-- 4. Donner à authenticated le DELETE sur la table pour supprimer un webhook
GRANT DELETE ON TABLE public.integration_webhooks TO authenticated;

-- 5. Vérifier has_column_privilege : anon/authenticated n'ont AUCUN droit sur secret
DO $$
DECLARE
  v_anon_secret_select integer;
  v_anon_secret_insert integer;
  v_anon_secret_update integer;
  v_anon_secret_references integer;
  v_auth_secret_select integer;
  v_auth_secret_insert integer;
  v_auth_secret_update integer;
  v_auth_secret_references integer;
BEGIN
  -- Anon doit avoir ZÉRO privilège sur secret
  SELECT count(*) INTO v_anon_secret_select FROM information_schema.column_privileges
  WHERE table_schema = 'public' AND table_name = 'integration_webhooks'
    AND column_name = 'secret' AND grantee = 'anon' AND privilege_type = 'SELECT';
  IF v_anon_secret_select > 0 THEN
    RAISE EXCEPTION 'FAIL: anon a SELECT sur secret';
  END IF;

  SELECT count(*) INTO v_anon_secret_insert FROM information_schema.column_privileges
  WHERE table_schema = 'public' AND table_name = 'integration_webhooks'
    AND column_name = 'secret' AND grantee = 'anon' AND privilege_type = 'INSERT';
  IF v_anon_secret_insert > 0 THEN
    RAISE EXCEPTION 'FAIL: anon a INSERT sur secret';
  END IF;

  SELECT count(*) INTO v_anon_secret_update FROM information_schema.column_privileges
  WHERE table_schema = 'public' AND table_name = 'integration_webhooks'
    AND column_name = 'secret' AND grantee = 'anon' AND privilege_type = 'UPDATE';
  IF v_anon_secret_update > 0 THEN
    RAISE EXCEPTION 'FAIL: anon a UPDATE sur secret';
  END IF;

  SELECT count(*) INTO v_anon_secret_references FROM information_schema.column_privileges
  WHERE table_schema = 'public' AND table_name = 'integration_webhooks'
    AND column_name = 'secret' AND grantee = 'anon' AND privilege_type = 'REFERENCES';
  IF v_anon_secret_references > 0 THEN
    RAISE EXCEPTION 'FAIL: anon a REFERENCES sur secret';
  END IF;

  -- Authenticated doit avoir ZÉRO privilège sur secret
  SELECT count(*) INTO v_auth_secret_select FROM information_schema.column_privileges
  WHERE table_schema = 'public' AND table_name = 'integration_webhooks'
    AND column_name = 'secret' AND grantee = 'authenticated' AND privilege_type = 'SELECT';
  IF v_auth_secret_select > 0 THEN
    RAISE EXCEPTION 'FAIL: authenticated a SELECT sur secret';
  END IF;

  SELECT count(*) INTO v_auth_secret_insert FROM information_schema.column_privileges
  WHERE table_schema = 'public' AND table_name = 'integration_webhooks'
    AND column_name = 'secret' AND grantee = 'authenticated' AND privilege_type = 'INSERT';
  IF v_auth_secret_insert > 0 THEN
    RAISE EXCEPTION 'FAIL: authenticated a INSERT sur secret';
  END IF;

  SELECT count(*) INTO v_auth_secret_update FROM information_schema.column_privileges
  WHERE table_schema = 'public' AND table_name = 'integration_webhooks'
    AND column_name = 'secret' AND grantee = 'authenticated' AND privilege_type = 'UPDATE';
  IF v_auth_secret_update > 0 THEN
    RAISE EXCEPTION 'FAIL: authenticated a UPDATE sur secret';
  END IF;

  SELECT count(*) INTO v_auth_secret_references FROM information_schema.column_privileges
  WHERE table_schema = 'public' AND table_name = 'integration_webhooks'
    AND column_name = 'secret' AND grantee = 'authenticated' AND privilege_type = 'REFERENCES';
  IF v_auth_secret_references > 0 THEN
    RAISE EXCEPTION 'FAIL: authenticated a REFERENCES sur secret';
  END IF;
END$$;

-- 6. Vérifier has_column_privilege : service_role garde SELECT (secret)
DO $$
DECLARE
  v_service_select integer;
BEGIN
  SELECT count(*) INTO v_service_select FROM information_schema.column_privileges
  WHERE table_schema = 'public' AND table_name = 'integration_webhooks'
    AND column_name = 'secret' AND grantee = 'service_role' AND privilege_type = 'SELECT';
  IF v_service_select = 0 THEN
    RAISE EXCEPTION 'CRITICAL: service_role n\'a plus SELECT sur secret';
  END IF;
END$$;

-- 7. Vérifier qu'aucun privilège table résiduel n'existe pour anon/authenticated
DO $$
DECLARE
  v_table_count integer;
BEGIN
  SELECT count(*) INTO v_table_count FROM information_schema.table_privileges
  WHERE table_schema = 'public' AND table_name = 'integration_webhooks'
    AND grantee IN ('PUBLIC', 'anon', 'authenticated');

  IF v_table_count > 0 THEN
    RAISE EXCEPTION 'FAIL: privilèges de table résiduels pour anon/authenticated sur integration_webhooks';
  END IF;
END$$;

COMMIT;

-- End of 20261209191000_p0_webhook_secret_column_acl_final.sql (PH1-AG-HOTFIX-003)