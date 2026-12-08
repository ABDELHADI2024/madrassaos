\set ON_ERROR_STOP on
DO $$
BEGIN
  IF current_setting('madrassaos.isolated_test', true) IS DISTINCT FROM 'on'
     OR inet_server_addr() IS NULL
     OR inet_server_addr() NOT IN ('127.0.0.1'::inet, '::1'::inet)
  THEN
    RAISE EXCEPTION 'Local isolated database required for RBAC matrix';
  END IF;
END $$;

CREATE OR REPLACE FUNCTION pg_temp.rbac_expect_no_privilege(
  role_name text,
  rel regclass,
  priv text
) RETURNS void LANGUAGE plpgsql SECURITY INVOKER AS $$
BEGIN
  IF has_table_privilege(role_name, rel, priv) THEN
    RAISE EXCEPTION 'Unexpected privilege % on % for %', priv, rel, role_name;
  END IF;
  RAISE NOTICE 'PASS no % on % for %', priv, rel, role_name;
END $$;

CREATE OR REPLACE FUNCTION pg_temp.rbac_expect_privilege(
  role_name text,
  rel regclass,
  priv text
) RETURNS void LANGUAGE plpgsql SECURITY INVOKER AS $$
BEGIN
  IF NOT has_table_privilege(role_name, rel, priv) THEN
    RAISE EXCEPTION 'Missing privilege % on % for %', priv, rel, role_name;
  END IF;
  RAISE NOTICE 'PASS has % on % for %', priv, rel, role_name;
END $$;
