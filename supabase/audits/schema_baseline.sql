-- supabase/audits/schema_baseline.sql
-- Audit schema live sms-pro-dev (axe 01) — executer via SQL Editor / execute_sql.
-- Le resultat complet sert de baseline de comparaison avec supabase/migrations.

-- 1. Colonnes
SELECT table_name, column_name, data_type, is_nullable, column_default
FROM information_schema.columns WHERE table_schema='public' ORDER BY table_name, ordinal_position;

-- 2. Contraintes
SELECT conrelid::regclass::text AS tbl, conname, contype, pg_get_constraintdef(oid) AS def
FROM pg_constraint WHERE connamespace='public'::regnamespace ORDER BY 1,2;

-- 3. Politiques RLS
SELECT schemaname, tablename, policyname, permissive, roles, cmd,
       qual IS NOT NULL AS has_using, with_check IS NOT NULL AS has_check
FROM pg_policies WHERE schemaname='public' ORDER BY tablename, policyname;

-- 4. Fonctions (SECURITY DEFINER + search_path)
SELECT p.oid::regprocedure::text AS sig, p.prosecdef, p.proconfig
FROM pg_proc p WHERE p.pronamespace='public'::regnamespace ORDER BY 1;

-- 5. Index
SELECT tablename, indexname, indexdef FROM pg_indexes WHERE schemaname='public' ORDER BY 1,2;

-- 6. RLS active partout (doit retourner 0 ligne)
SELECT c.relname FROM pg_class c JOIN pg_namespace n ON n.oid=c.relnamespace
WHERE n.nspname='public' AND c.relkind='r' AND NOT c.relrowsecurity;

-- 7. SECURITY DEFINER executables par anon/public (doit ne retourner que
--    v3_branding_public et v3_submit_saas_prospect)
SELECT p.oid::regprocedure::text AS fn
FROM pg_proc p WHERE p.pronamespace='public'::regnamespace AND p.prosecdef
  AND has_function_privilege('anon', p.oid, 'EXECUTE');

-- 8. Tables financieres : authenticated doit rester en SELECT uniquement
SELECT p.table_name, string_agg(DISTINCT p.privilege_type::text, ',' ORDER BY p.privilege_type::text) AS auth_privs
FROM information_schema.role_table_grants p
WHERE p.table_schema='public' AND p.grantee='authenticated'
  AND (p.table_name ILIKE '%payment%' OR p.table_name ILIKE '%invoice%' OR p.table_name ILIKE '%cash%')
GROUP BY 1 ORDER BY 1;