-- =============================================================================
-- SMS PRO — Validation RLS + isolation multi-tenant (lecture seule)
-- Exécution CTO sur DEV uniquement
-- =============================================================================

-- Tables sans aucune politique RLS
SELECT c.relname AS table_name
FROM pg_class c
JOIN pg_namespace n ON n.oid = c.relnamespace
WHERE n.nspname = 'public'
  AND c.relkind = 'r'
  AND c.relrowsecurity = true
  AND NOT EXISTS (
    SELECT 1 FROM pg_policy pol WHERE pol.polrelid = c.oid
  )
ORDER BY 1;

-- Politiques par table (aperçu)
SELECT
  schemaname,
  tablename,
  policyname,
  permissive,
  roles,
  cmd,
  qual IS NOT NULL AS has_using,
  with_check IS NOT NULL AS has_with_check
FROM pg_policies
WHERE schemaname = 'public'
ORDER BY tablename, policyname;

-- Vérification basique de présence de school_id sur tables métier (échantillon)
SELECT table_name, column_name, data_type
FROM information_schema.columns
WHERE table_schema = 'public'
  AND column_name IN ('school_id', 'tenant_id', 'establishment_id')
ORDER BY table_name;
