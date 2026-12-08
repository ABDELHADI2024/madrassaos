\set ON_ERROR_STOP on

BEGIN;

DO $$
BEGIN
  IF inet_server_addr() IS NULL
     OR inet_server_addr() NOT IN (
       '127.0.0.1'::inet,
       '::1'::inet
     )
     AND NOT (
       inet_server_addr() <<= '172.16.0.0/12'::inet
       OR inet_server_addr() <<= '10.0.0.0/8'::inet
       OR inet_server_addr() <<= '192.168.0.0/16'::inet
     )
  THEN
    RAISE EXCEPTION 'Unexpected database address';
  END IF;

  IF current_setting('server_version_num')::integer / 10000 <> 17 THEN
    RAISE EXCEPTION 'PostgreSQL 17 required';
  END IF;

  RAISE NOTICE 'PASS PostgreSQL 17';

  IF to_regprocedure('auth.uid()') IS NULL THEN
    RAISE EXCEPTION 'auth.uid() missing';
  END IF;

  RAISE NOTICE 'PASS auth.uid()';

  IF to_regprocedure('auth.jwt()') IS NULL THEN
    RAISE EXCEPTION 'auth.jwt() missing';
  END IF;

  RAISE NOTICE 'PASS auth.jwt()';

  IF to_regprocedure('auth.role()') IS NULL THEN
    RAISE EXCEPTION 'auth.role() missing';
  END IF;

  RAISE NOTICE 'PASS auth.role()';

  IF to_regclass('auth.users') IS NULL THEN
    RAISE EXCEPTION 'auth.users missing';
  END IF;

  RAISE NOTICE 'PASS auth.users';

  IF to_regclass('storage.objects') IS NULL THEN
    RAISE EXCEPTION 'storage.objects missing';
  END IF;

  RAISE NOTICE 'PASS storage.objects';

  IF NOT EXISTS (
    SELECT 1 FROM pg_roles WHERE rolname = 'anon'
  ) THEN
    RAISE EXCEPTION 'anon role missing';
  END IF;

  RAISE NOTICE 'PASS anon';

  IF NOT EXISTS (
    SELECT 1 FROM pg_roles
    WHERE rolname = 'authenticated'
  ) THEN
    RAISE EXCEPTION 'authenticated role missing';
  END IF;

  RAISE NOTICE 'PASS authenticated';

  IF NOT EXISTS (
    SELECT 1 FROM pg_roles
    WHERE rolname = 'service_role'
  ) THEN
    RAISE EXCEPTION 'service_role missing';
  END IF;

  RAISE NOTICE 'PASS service_role';

  IF NOT EXISTS (
    SELECT 1 FROM pg_available_extensions
    WHERE name = 'vector'
  ) THEN
    RAISE EXCEPTION 'pgvector unavailable';
  END IF;

  RAISE NOTICE 'PASS pgvector available';
END
$$;

CREATE EXTENSION IF NOT EXISTS vector
WITH SCHEMA extensions;

SET LOCAL search_path = public, extensions, pg_catalog;

CREATE TEMP TABLE factory_vector_probe (
  embedding vector(2048)
);

INSERT INTO factory_vector_probe (embedding)
VALUES (
  array_fill(1::real, ARRAY[2048])::vector
);

DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1
    FROM factory_vector_probe
    WHERE vector_dims(embedding) = 2048
  ) THEN
    RAISE EXCEPTION 'vector(2048) probe failed';
  END IF;

  RAISE NOTICE 'PASS vector(2048)';
END
$$;

SET LOCAL ROLE authenticated;

SELECT set_config(
  'request.jwt.claims',
  '{"sub":"11111111-1111-4111-8111-111111111111","role":"authenticated"}',
  true
);

DO $$
BEGIN
  IF auth.uid() IS DISTINCT FROM
    '11111111-1111-4111-8111-111111111111'::uuid
  THEN
    RAISE EXCEPTION 'Auth UID behavior incorrect';
  END IF;

  IF auth.jwt()->>'sub' IS DISTINCT FROM
    '11111111-1111-4111-8111-111111111111'
  THEN
    RAISE EXCEPTION 'Auth JWT behavior incorrect';
  END IF;

  IF auth.role() IS DISTINCT FROM 'authenticated' THEN
    RAISE EXCEPTION 'Auth role behavior incorrect';
  END IF;

  RAISE NOTICE 'PASS Auth claims behavior';
END
$$;

RESET ROLE;

SELECT version();

SELECT extname, extversion
FROM pg_extension
WHERE extname = 'vector';

ROLLBACK;

\echo 'FACTORY_PREFLIGHT_PASS'