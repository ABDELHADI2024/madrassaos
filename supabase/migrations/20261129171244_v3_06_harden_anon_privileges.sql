-- Remote migration 20261129171244 (v3_06_harden_anon_privileges)
-- Source: supabase_migrations.schema_migrations, project zgdjnaycsydohikejskk
-- Extracted verbatim for versioning (V4). Do not edit: already applied remotely.

-- ==============================================================================
-- v3_06_harden_anon_privileges.sql
-- Revoke anon table SELECT and anon EXECUTE on internal RLS helper functions.
-- ==============================================================================

REVOKE ALL ON ALL TABLES IN SCHEMA public FROM anon;
GRANT SELECT ON public.saas_plans TO anon;

REVOKE EXECUTE ON FUNCTION public.is_platform_admin() FROM anon;
REVOKE EXECUTE ON FUNCTION public.is_aal2_verified() FROM anon;
REVOKE EXECUTE ON FUNCTION public.has_school_membership(uuid) FROM anon;
REVOKE EXECUTE ON FUNCTION public.is_school_owner(uuid) FROM anon;
REVOKE EXECUTE ON FUNCTION public.has_school_role(uuid, text[]) FROM anon;
REVOKE EXECUTE ON FUNCTION public.is_parent_of_student(uuid) FROM anon;
REVOKE EXECUTE ON FUNCTION public.is_student_self(uuid) FROM anon;
