-- SEC-A: clients must not TRUNCATE any public table.
-- Candidate for isolated Factory validation; not applied to DEV in this commit.

BEGIN;

REVOKE TRUNCATE ON ALL TABLES IN SCHEMA public FROM PUBLIC, anon, authenticated;

ALTER DEFAULT PRIVILEGES FOR ROLE postgres IN SCHEMA public
  REVOKE TRUNCATE ON TABLES FROM PUBLIC, anon, authenticated;

-- supabase_admin may not exist on every bootstrap, and only its own session
-- (or a member) may alter its default privileges; skip otherwise.
DO $$
BEGIN
  IF EXISTS (SELECT 1 FROM pg_roles WHERE rolname = 'supabase_admin')
     AND (current_user = 'supabase_admin'
          OR pg_has_role(current_user, 'supabase_admin', 'member')) THEN
    EXECUTE 'ALTER DEFAULT PRIVILEGES FOR ROLE supabase_admin IN SCHEMA public REVOKE TRUNCATE ON TABLES FROM PUBLIC, anon, authenticated';
  END IF;
END $$;

COMMIT;
