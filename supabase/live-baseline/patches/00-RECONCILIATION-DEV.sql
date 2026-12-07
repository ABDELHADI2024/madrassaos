-- DEV already contains these patches. Never replay them to reconcile history.
-- Read-only inventory; compare definitions and migration history before any repair.
SELECT count(*) AS public_tables, count(*) FILTER (WHERE NOT relrowsecurity) AS rls_off
FROM pg_class WHERE relnamespace = 'public'::regnamespace AND relkind = 'r';
SELECT version, name FROM supabase_migrations.schema_migrations ORDER BY version;
SELECT proname, pg_get_function_identity_arguments(oid) AS args
FROM pg_proc WHERE pronamespace = 'public'::regnamespace AND prosecdef
AND has_function_privilege('anon', oid, 'EXECUTE') ORDER BY proname;
