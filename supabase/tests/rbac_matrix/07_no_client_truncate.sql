-- SEC-A: execute after hardening on disposable Factory only.
\set ON_ERROR_STOP on
DO $$
DECLARE offenders text;
BEGIN
  SELECT string_agg(format('%I.%I (%s)', n.nspname,c.relname,r.role_name), ', ' ORDER BY c.relname,r.role_name) INTO offenders
  FROM pg_class c JOIN pg_namespace n ON n.oid=c.relnamespace
  CROSS JOIN (VALUES ('anon'),('authenticated')) AS r(role_name)
  WHERE n.nspname='public' AND c.relkind IN ('r','p')
    AND has_table_privilege(r.role_name,c.oid,'TRUNCATE');
  IF offenders IS NOT NULL THEN
    RAISE EXCEPTION 'SEC-A: effective TRUNCATE grants remain: %', offenders;
  END IF;
END $$;
