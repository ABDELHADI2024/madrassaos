-- Migration: notification boundary fix for owners (tour 8)
-- Appliquee en DEV le 2026-12-02 (names: v4_roles_policy_wrapper, notif_read_v4)
-- 1) Wrapper SECURITY DEFINER autour de v4_direct_roles (interdite a authenticated).
-- 2) Politique permissive de lecture des notifications pour les roles v4.

CREATE OR REPLACE FUNCTION public.v4_roles_for_policy(p_school uuid, p_user uuid)
 RETURNS text[]
 LANGUAGE sql
 STABLE SECURITY DEFINER
 SET search_path TO ''
AS $function$
  SELECT public.v4_direct_roles(p_school, p_user);
$function$;

DROP POLICY IF EXISTS v4_notif_read ON public.notifications_log;
CREATE POLICY v4_notif_read ON public.notifications_log
  FOR SELECT
  TO authenticated
  USING (
    is_platform_admin()
    OR v4_is_member(school_id)
    OR array_length(v4_roles_for_policy(school_id, auth.uid()), 1) > 0
  );
