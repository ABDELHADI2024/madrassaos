-- 20261202220000_harden_legacy_secdef_search_path
-- P2: durcir les 4 fonctions SECURITY DEFINER legacy encore en
-- search_path=public avec row_security=off.
-- Appliquee a sms-pro-dev le 2026-12-02, verifiee (proconfig search_path="").
ALTER FUNCTION public.debug_rls_context() SET search_path = '';
ALTER FUNCTION public.get_user_school_id() SET search_path = '';
ALTER FUNCTION public.is_staff_or_admin() SET search_path = '';
ALTER FUNCTION public.is_super_admin() SET search_path = '';