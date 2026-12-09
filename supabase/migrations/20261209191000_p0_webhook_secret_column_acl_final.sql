-- PH1-AG-HOTFIX-004: Correction finale des ACL webhooks
-- Issues corrigées : INSERT/UPDATE manquantes, GRANT DELETE supprimé,
-- utilisation de has_column_privilege, échappement SQL corrigé.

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
--    Pas de DELETE au niveau table (interdit par l'assertion finale).
GRANT SELECT (id, school_id, name, url, events, is_active, last_triggered_at, failure_count, created_by, created_at, updated_at)
    ON TABLE public.integration_webhooks TO authenticated;

-- 4. Donner à authenticated INSERT et UPDATE sur les colonnes non sensibles seulement
--    (pas de DELETE sur table, pas d'accès au colonne secret)
DO $$
DECLARE
  v_has_insert boolean;
  v_has_update boolean;
BEGIN
  -- Vérifier si authenticated a INSERT sur les colonnes non sensibles
  SELECT has_column_privilege('authenticated', 'public.integration_webhooks', 
    ARRAY['id', 'school_id', 'name', 'url', 'events', 'is_active', 'last_triggered_at', 
          'failure_count', 'created_by', 'created_at', 'updated_at'], 'INSERT')
  INTO v_has_insert;
  
  -- Vérifier si authenticated a UPDATE sur les colonnes non sensibles
  SELECT has_column_privilege('authenticated', 'public.integration_webhooks',
    ARRAY['id', 'school_id', 'name', 'url', 'events', 'is_active', 'last_triggered_at', 
          'failure_count', 'created_by', 'created_at', 'updated_at'], 'UPDATE')
  INTO v_has_update;
  
  -- Si authenticated n'a pas INSERT ou UPDATE, les accorder
  IF NOT v_has_insert THEN
    GRANT INSERT (id, school_id, name, url, events, is_active, last_triggered_at, failure_count, created_by, created_at, updated_at)
      ON TABLE public.integration_webhooks TO authenticated;
  END IF;
  
  IF NOT v_has_update THEN
    GRANT UPDATE (id, school_id, name, url, events, is_active, last_triggered_at, failure_count, created_by, created_at, updated_at)
      ON TABLE public.integration_webhooks TO authenticated;
  END IF;
END$$;

-- 5. Vérifier has_column_privilege : anon/authenticated n'ont AUCUN droit sur secret
DO $$
DECLARE
  v_anon_secret_select boolean;
  v_anon_secret_insert boolean;
  v_anon_secret_update boolean;
  v_anon_secret_references boolean;
  v_auth_secret_select boolean;
  v_auth_secret_insert boolean;
  v_auth_secret_update boolean;
  v_auth_secret_references boolean;
  v_service_role_select boolean;
BEGIN
  -- Anon doit avoir ZÉRO privilège sur secret via has_column_privilege
  SELECT has_column_privilege('anon', 'public.integration_webhooks', 'secret', 'SELECT')
  INTO v_anon_secret_select;
  IF v_anon_secret_select THEN
    RAISE EXCEPTION 'FAIL: anon a SELECT sur secret';
  END IF;
  
  SELECT has_column_privilege('anon', 'public.integration_webhooks', 'secret', 'INSERT')
  INTO v_anon_secret_insert;
  IF v_anon_secret_insert THEN
    RAISE EXCEPTION 'FAIL: anon a INSERT sur secret';
  END IF;
  
  SELECT has_column_privilege('anon', 'public.integration_webhooks', 'secret', 'UPDATE')
  INTO v_anon_secret_update;
  IF v_anon_secret_update THEN
    RAISE EXCEPTION 'FAIL: anon a UPDATE sur secret';
  END IF;
  
  SELECT has_column_privilege('anon', 'public.integration_webhooks', 'secret', 'REFERENCES')
  INTO v_anon_secret_references;
  IF v_anon_secret_references THEN
    RAISE EXCEPTION 'FAIL: anon a REFERENCES sur secret';
  END IF;
  
  -- Authenticated doit avoir ZÉRO privilège sur secret via has_column_privilege
  SELECT has_column_privilege('authenticated', 'public.integration_webhooks', 'secret', 'SELECT')
  INTO v_auth_secret_select;
  IF v_auth_secret_select THEN
    RAISE EXCEPTION 'FAIL: authenticated a SELECT sur secret';
  END IF;
  
  SELECT has_column_privilege('authenticated', 'public.integration_webhooks', 'secret', 'INSERT')
  INTO v_auth_secret_insert;
  IF v_auth_secret_insert THEN
    RAISE EXCEPTION 'FAIL: authenticated a INSERT sur secret';
  END IF;
  
  SELECT has_column_privilege('authenticated', 'public.integration_webhooks', 'secret', 'UPDATE')
  INTO v_auth_secret_update;
  IF v_auth_secret_update THEN
    RAISE EXCEPTION 'FAIL: authenticated a UPDATE sur secret';
  END IF;
  
  SELECT has_column_privilege('authenticated', 'public.integration_webhooks', 'secret', 'REFERENCES')
  INTO v_auth_secret_references;
  IF v_auth_secret_references THEN
    RAISE EXCEPTION 'FAIL: authenticated a REFERENCES sur secret';
  END IF;
  
  -- Vérifier que service_role a SELECT sur secret
  SELECT has_column_privilege('service_role', 'public.integration_webhooks', 'secret', 'SELECT')
  INTO v_service_role_select;
  IF NOT v_service_role_select THEN
    RAISE EXCEPTION 'CRITICAL: service_role n\'a plus SELECT sur secret';
  END IF;
END$$;

-- 6. Vérifier qu'aucun privilège table résiduel n'existe pour anon/authenticated
--    en utilisant has_table_privilege
DO $$
DECLARE
  v_anon_table integer;
  v_auth_table integer;
BEGIN
  SELECT has_table_privilege('anon', 'public.integration_webhooks', 'SELECT')
  INTO v_anon_table;
  IF v_anon_table THEN
    RAISE EXCEPTION 'FAIL: anon a privilège de table SELECT';
  END IF;
  
  SELECT has_table_privilege('authenticated', 'public.integration_webhooks', 'SELECT')
  INTO v_auth_table;
  IF v_auth_table THEN
    RAISE EXCEPTION 'FAIL: authenticated a privilège de table SELECT';
  END IF;
END$$;

COMMIT;

-- End of 20261209191000_p0_webhook_secret_column_acl_final.sql (PH1-AG-HOTFIX-004)