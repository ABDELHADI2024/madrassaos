-- SEC-A candidate. Validate on isolated Factory before versioned migration.
-- Never run against DEV during Phase 1 read-only audit.
\set ON_ERROR_STOP on
BEGIN;
REVOKE TRUNCATE ON ALL TABLES IN SCHEMA public FROM PUBLIC, anon, authenticated;
ALTER DEFAULT PRIVILEGES FOR ROLE postgres IN SCHEMA public REVOKE TRUNCATE ON TABLES FROM PUBLIC, anon, authenticated;
ALTER DEFAULT PRIVILEGES FOR ROLE supabase_admin IN SCHEMA public REVOKE TRUNCATE ON TABLES FROM PUBLIC, anon, authenticated;
\ir ../tests/rbac_matrix/07_no_client_truncate.sql
COMMIT;
