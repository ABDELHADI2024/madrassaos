-- PH1-AG-HOTFIX-003: Définitive révocation des ACL webhooks
-- Corrigé suite exécution CTO Supabase DEV qui révéla des privilèges résiduels :
--   anon REFERENCES : true, authenticated UPDATE/INSERT/REFERENCES : true
-- Doit laisser service_role SELECT seul sur le colonne secret.
-- Utilise has_column_privilege / has_table_privilege pour vérifier.

BEGIN;

-- 1. Révoquer TOUS les privilèges de table résiduels de PUBLIC, anon, authenticated
REVOKE ALL PRIVILEGES ON TABLE public.integration_webhooks FROM PUBLIC;
REVOKE ALL PRIVILEGES ON TABLE public.integration_webhooks FROM anon;
REVOKE ALL PRIVILEGES ON TABLE public.integration_webhooks FROM authenticated;

-- 2. Ne garder que les privilèges métier strictement nécessaires sur les colonnes non sensibles
--    (id, school_id, name, url, events, is_active, last_triggered_at, failure_count,
--     created_by, created_at, updated_at) pour authenticated
GRANT SELECT (id, school_id, name, url, events, is_active, last_triggered_at, failure_count, created_by, created_at, updated_at)
    ON TABLE public.integration_webhooks TO authenticated;

-- 3. Revoker tout SELECT/UPDATE/INSERT/DELETE/REFERENCES/TRIGGER sur le colonne secret
--    pour que anon/authenticated n'aient AUCUN droit sur secret
DO $$
DECLARE
  v_count integer;
BEGIN
  -- Compter les privilèges résiduels sur la colonne secret
  SELECT count(*) INTO v_count FROM information_schema.column_privileges
  WHERE table_schema = 'public'
    AND table_name = 'integration_webhooks'
    AND column_name = 'secret'
    AND grantee IN ('PUBLIC', 'anon', 'authenticated')
    AND privilege_type IN ('SELECT', 'UPDATE', 'INSERT', 'DELETE', 'REFERENCES', 'TRIGGER');

  IF v_count > 0 THEN
    RAISE EXCEPTION 'FAIL: % privilèges résiduels sur integration_webhooks.secret pour anon/authenticated', v_count;
  END IF;
END$$;

-- 4. S'assurer que service_role conserve SELECT sur le colonne secret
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
    RAISE EXCEPTION 'CRITICAL: service_role a perdu SELECT sur integration_webhooks.secret';
  END IF;
END$$;

-- 5. Vérifier qu'aucun privilège table résiduel n'existe pour anon/authenticated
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