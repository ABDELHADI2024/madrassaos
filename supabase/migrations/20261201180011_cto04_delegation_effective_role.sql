-- CHANTIER 01 — CORRECTIF CTO 04
-- Patch 12/15 : delegation-effective-role-guard.sql
-- Fonction v4_user_roles : délégations actives, non expirées, pas de rôle owner/super_admin.

CREATE OR REPLACE FUNCTION public.v4_user_roles(p_school uuid)
 RETURNS text[]
 LANGUAGE sql
 STABLE SECURITY DEFINER
 SET search_path TO ''
AS $function$
  SELECT COALESCE(array_agg(DISTINCT r) FILTER (WHERE r IS NOT NULL), '{}'::text[]) FROM (
    SELECT unnest(public.v4_direct_roles(p_school, auth.uid())) AS r
    UNION ALL
    SELECT regexp_replace(g, '^role:', '')
      FROM public.delegations d
      CROSS JOIN LATERAL unnest(d.granted_permissions) AS g
     WHERE d.school_id = p_school
       AND d.delegate_user_id = auth.uid()
       AND cardinality(public.v4_direct_roles(p_school, auth.uid())) > 0
       AND lower(btrim(regexp_replace(g, '^role:', ''))) NOT IN ('owner','super_admin')
       AND d.status = 'active'
       AND d.starts_at <= now()
       AND d.ends_at > now()
       AND regexp_replace(g, '^role:', '') = ANY (public.v4_direct_roles(p_school, d.delegator_user_id))
  ) x;
$function$
;
