-- SEC-A: clients must not TRUNCATE any public table.
-- Candidate for isolated Factory validation; not applied to DEV in this commit.

BEGIN;

REVOKE TRUNCATE ON ALL TABLES IN SCHEMA public FROM PUBLIC, anon, authenticated;

ALTER DEFAULT PRIVILEGES FOR ROLE postgres IN SCHEMA public
  REVOKE TRUNCATE ON TABLES FROM PUBLIC, anon, authenticated;

-- supabase_admin may not exist on every bootstrap; ignore if missing.
DO $$
BEGIN
  IF EXISTS (SELECT 1 FROM pg_roles WHERE rolname = 'supabase_admin') THEN
    EXECUTE 'ALTER DEFAULT PRIVILEGES FOR ROLE supabase_admin IN SCHEMA public REVOKE TRUNCATE ON TABLES FROM PUBLIC, anon, authenticated';
  END IF;
END $$;

COMMENT ON SCHEMA public IS
  COALESCE(
    (SELECT obj_description('public'::regnamespace)),
    'MadrassaOS public schema'
  );

COMMIT;
