-- =============================================================================
-- SMS PRO — Audit des fonctions SECURITY DEFINER accessibles à anon
-- À exécuter par le CTO sur DEV (jnqxiggbzpbrbuydvlwf) via connecteur Supabase
-- Ne pas exécuter sur SOURCE. Lecture seule + inventaire.
-- =============================================================================

-- 1. Inventaire complet des fonctions SECURITY DEFINER + privilèges
SELECT
  n.nspname AS schema_name,
  p.proname AS function_name,
  pg_get_function_identity_arguments(p.oid) AS args,
  CASE p.prosecdef WHEN true THEN 'SECURITY DEFINER' ELSE 'SECURITY INVOKER' END AS security_type,
  p.proacl AS acl_raw,
  COALESCE(
    (SELECT string_agg(acl.grantee || ':' || acl.privilege_type, ', ')
     FROM aclexplode(p.proacl) AS acl),
    'DEFAULT'
  ) AS privileges_exploded
FROM pg_proc p
JOIN pg_namespace n ON n.oid = p.pronamespace
WHERE p.prosecdef = true
  AND n.nspname = 'public'
ORDER BY p.proname;

-- 2. Fonctions explicitement exécutables par le rôle anon
SELECT
  n.nspname,
  p.proname,
  pg_get_function_identity_arguments(p.oid) AS args,
  has_function_privilege('anon', p.oid, 'EXECUTE') AS anon_can_execute,
  has_function_privilege('authenticated', p.oid, 'EXECUTE') AS authenticated_can_execute,
  has_function_privilege('service_role', p.oid, 'EXECUTE') AS service_role_can_execute
FROM pg_proc p
JOIN pg_namespace n ON n.oid = p.pronamespace
WHERE p.prosecdef = true
  AND n.nspname = 'public'
  AND has_function_privilege('anon', p.oid, 'EXECUTE') = true
ORDER BY p.proname;

-- 3. Détail du corps (pour revue manuelle de risque)
-- Remplacer :function_name par chaque nom retourné ci-dessus
-- SELECT pg_get_functiondef(p.oid)
-- FROM pg_proc p
-- JOIN pg_namespace n ON n.oid = p.pronamespace
-- WHERE n.nspname = 'public' AND p.proname = ':function_name';

-- 4. Recommandations de durcissement (à appliquer seulement après validation CTO)
-- Pour chaque fonction non légitimement publique :
--   REVOKE EXECUTE ON FUNCTION public.xxx(...) FROM anon;
--   GRANT EXECUTE ON FUNCTION public.xxx(...) TO authenticated;  -- si nécessaire
--   -- ou garder uniquement service_role pour les fonctions internes critiques

-- 5. Assertions de non-régression (à conserver)
-- Aucune table publique sans RLS
SELECT tablename
FROM pg_tables
WHERE schemaname = 'public'
  AND rowsecurity = false;

-- Compteur de fonctions SECURITY DEFINER exécutables par anon (doit tendre vers 0 ou vers les seules RPC publiques documentées)
SELECT count(*) AS anon_security_definer_count
FROM pg_proc p
JOIN pg_namespace n ON n.oid = p.pronamespace
WHERE p.prosecdef = true
  AND n.nspname = 'public'
  AND has_function_privilege('anon', p.oid, 'EXECUTE');
