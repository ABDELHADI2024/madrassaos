-- CHANTIER 01 — CORRECTIF CTO 04
-- Patch 13/15 : delegation-write-guards.sql
-- Politiques restrictives sur delegations (pas de suppression, pas de délégation owner/super_admin).

CREATE POLICY delegations_guard_insert ON public.delegations AS RESTRICTIVE FOR INSERT TO authenticated WITH CHECK (
(public.is_platform_admin() OR delegator_user_id=auth.uid() OR public.is_strict_school_owner(school_id))
AND delegator_user_id <> delegate_user_id
AND cardinality(public.v4_direct_roles(school_id,delegate_user_id)) > 0
AND cardinality(granted_permissions)>0
AND NOT EXISTS (SELECT 1 FROM unnest(granted_permissions) g WHERE g IS NULL OR lower(btrim(regexp_replace(g,'^role:',''))) IN ('owner','super_admin') OR NOT (regexp_replace(g,'^role:','') = ANY(public.v4_direct_roles(school_id,delegator_user_id))))
);
CREATE POLICY delegations_guard_update ON public.delegations AS RESTRICTIVE FOR UPDATE TO authenticated USING (public.is_platform_admin() OR delegator_user_id=auth.uid() OR public.is_strict_school_owner(school_id)) WITH CHECK (
(public.is_platform_admin() OR delegator_user_id=auth.uid() OR public.is_strict_school_owner(school_id))
AND (status='revoked' OR (delegator_user_id<>delegate_user_id AND cardinality(public.v4_direct_roles(school_id,delegate_user_id))>0 AND cardinality(granted_permissions)>0 AND NOT EXISTS (SELECT 1 FROM unnest(granted_permissions) g WHERE g IS NULL OR lower(btrim(regexp_replace(g,'^role:',''))) IN ('owner','super_admin') OR NOT (regexp_replace(g,'^role:','')=ANY(public.v4_direct_roles(school_id,delegator_user_id))))))
);
CREATE POLICY delegations_guard_delete ON public.delegations AS RESTRICTIVE FOR DELETE TO authenticated USING (false);
