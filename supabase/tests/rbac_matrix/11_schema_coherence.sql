-- SEC-J: schema/ACL coherence assertions (disposable Factory only).
-- Any table in schema public that is exposed to client roles (authenticated,
-- anon) must have RLS enabled, unless it is an explicit allowlist exception.
\set ON_ERROR_STOP on

DO $$
DECLARE
  bad text;
  allowlist text[] := ARRAY[
    -- Reference/read-only seed tables deliberately exposed without RLS:
    'saas_plans',
    'saas_plan_modules',
    'madrassaos_public_prospect_requests'
  ];
BEGIN
  SELECT string_agg(c.relname, ', ') INTO bad
    FROM pg_class c
    JOIN pg_namespace n ON n.oid = c.relnamespace
    LEFT JOIN pg_class t ON t.oid = c.oid
   WHERE n.nspname = 'public'
     AND c.relkind = 'r'
     AND NOT c.relrowsecurity
     AND NOT c.relispartition
     AND c.relname <> ALL (allowlist)
     AND EXISTS (
       SELECT 1 FROM information_schema.role_table_grants g
        WHERE g.table_schema = 'public'
          AND g.table_name = c.relname
          AND g.grantee IN ('anon', 'authenticated')
     );
  IF bad IS NOT NULL THEN
    RAISE EXCEPTION 'SEC-J: tables granted to client roles without RLS: %', bad;
  END IF;

  -- SECURITY DEFINER functions granted to clients must pin search_path.
  SELECT string_agg(fn, ', ') INTO bad
    FROM (
      SELECT p.proname AS fn
        FROM pg_proc p
        JOIN pg_namespace n ON n.oid = p.pronamespace
       WHERE n.nspname = 'public'
         AND p.prosecdef
         AND (has_function_privilege('anon', p.oid, 'EXECUTE')
              OR has_function_privilege('authenticated', p.oid, 'EXECUTE'))
         AND (p.proconfig IS NULL OR NOT array_to_string(p.proconfig, ',') ILIKE '%search_path%')
    ) s;
  IF bad IS NOT NULL THEN
    RAISE EXCEPTION 'SEC-J: SECURITY DEFINER functions without pinned search_path: %', bad;
  END IF;
END $$;
