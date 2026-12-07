-- CHANTIER 01 — CORRECTIF CTO 04
-- Patch 9/15 : role-permissions-strict-owner.sql
-- Fonction is_strict_school_owner et politiques restrictives sur role_permissions.

CREATE OR REPLACE FUNCTION public.is_strict_school_owner(p_school uuid) RETURNS boolean LANGUAGE sql STABLE SECURITY DEFINER SET search_path = '' AS $$ SELECT EXISTS (SELECT 1 FROM public.schools s WHERE s.id=p_school AND s.owner_user_id=auth.uid()); $$;
REVOKE ALL ON FUNCTION public.is_strict_school_owner(uuid) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.is_strict_school_owner(uuid) TO authenticated;
DROP POLICY IF EXISTS v3_role_permissions_access ON public.role_permissions;
CREATE POLICY v3_role_permissions_read ON public.role_permissions FOR SELECT TO authenticated USING (EXISTS (SELECT 1 FROM public.school_roles sr WHERE sr.id=role_permissions.role_id AND (public.is_platform_admin() OR public.has_school_membership(sr.school_id) OR public.is_school_owner(sr.school_id))));
CREATE POLICY v3_role_permissions_manage ON public.role_permissions FOR ALL TO authenticated USING (EXISTS (SELECT 1 FROM public.school_roles sr WHERE sr.id=role_permissions.role_id AND (public.is_platform_admin() OR public.is_strict_school_owner(sr.school_id)))) WITH CHECK (EXISTS (SELECT 1 FROM public.school_roles sr WHERE sr.id=role_permissions.role_id AND (public.is_platform_admin() OR public.is_strict_school_owner(sr.school_id))));
