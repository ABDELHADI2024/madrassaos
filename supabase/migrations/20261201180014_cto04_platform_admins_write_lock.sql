-- CHANTIER 01 — CORRECTIF CTO 04
-- Patch 15/15 : platform-admins-write-lock.sql
-- platform_admins en lecture seule pour authenticated, écriture service_role uniquement.

REVOKE INSERT, UPDATE, DELETE, TRUNCATE ON public.platform_admins FROM PUBLIC, anon, authenticated;
DROP POLICY IF EXISTS v3_platform_admins_access ON public.platform_admins;
CREATE POLICY platform_admins_read ON public.platform_admins FOR SELECT TO authenticated USING (user_id=auth.uid() OR public.is_platform_admin());
