-- =============================================================================
-- LOT-05 : Espace Groupe scolaire (SEC-REF-11 / GOV-GRP-01..04)
--   - group_memberships (mandats groupe indépendants des tenants)
--   - group_school_links (rattachement consenti avec unicité active)
--   - group_policy_overrides (autonomie locale & dérogations datées)
--   - get_group_consolidated_kpis() (agrégats réels sans fuite PII)
-- Projet DEV officiel : jnqxiggbzpbrbuydvlwf
-- =============================================================================

-- 1. Adhésions groupe indépendantes
CREATE TABLE IF NOT EXISTS public.group_memberships (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  group_id UUID NOT NULL REFERENCES public.school_groups(id) ON DELETE CASCADE,
  user_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  role_code TEXT NOT NULL CHECK (role_code IN ('group_owner', 'group_director', 'group_finance', 'group_pedagogy', 'group_auditor')),
  status TEXT NOT NULL DEFAULT 'active' CHECK (status IN ('active', 'suspended', 'revoked')),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  UNIQUE (group_id, user_id)
);

-- 2. Rattachements consentis groupe <-> établissement
CREATE TABLE IF NOT EXISTS public.group_school_links (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  group_id UUID NOT NULL REFERENCES public.school_groups(id) ON DELETE CASCADE,
  school_id UUID NOT NULL REFERENCES public.schools(id) ON DELETE CASCADE,
  status TEXT NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'active', 'rejected', 'revoked')),
  requested_by UUID NOT NULL REFERENCES public.profiles(id),
  consented_by UUID REFERENCES public.profiles(id),
  consented_at TIMESTAMPTZ,
  revoked_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  UNIQUE (group_id, school_id)
);

CREATE UNIQUE INDEX IF NOT EXISTS idx_group_school_links_active_school
  ON public.group_school_links(school_id)
  WHERE status = 'active';

-- 3. Dérogations locales datées sur les politiques partagées
CREATE TABLE IF NOT EXISTS public.group_policy_overrides (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  group_id UUID NOT NULL REFERENCES public.school_groups(id) ON DELETE CASCADE,
  school_id UUID NOT NULL REFERENCES public.schools(id) ON DELETE CASCADE,
  policy_key TEXT NOT NULL,
  status TEXT NOT NULL DEFAULT 'inherited' CHECK (status IN ('inherited', 'overridden', 'exempted')),
  custom_value TEXT,
  reason TEXT,
  effective_from DATE,
  effective_to DATE,
  decided_by UUID REFERENCES public.profiles(id),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  UNIQUE (group_id, school_id, policy_key),
  CHECK (effective_to IS NULL OR effective_from IS NULL OR effective_to >= effective_from)
);

-- 4. Fonctions helper d'accès groupe (aucun accès implicite sans mandat)
CREATE OR REPLACE FUNCTION public.has_group_access(p_group_id UUID)
RETURNS BOOLEAN
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = ''
AS $$
  SELECT
    public.is_platform_admin()
    OR EXISTS (
      SELECT 1 FROM public.school_groups sg
      WHERE sg.id = p_group_id AND sg.owner_user_id = auth.uid()
    )
    OR EXISTS (
      SELECT 1 FROM public.group_memberships gm
      WHERE gm.group_id = p_group_id
        AND gm.user_id = auth.uid()
        AND gm.status = 'active'
    );
$$;

REVOKE ALL ON FUNCTION public.has_group_access(UUID) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.has_group_access(UUID) TO authenticated, service_role;

CREATE OR REPLACE FUNCTION public.is_group_owner(p_group_id UUID)
RETURNS BOOLEAN
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = ''
AS $$
  SELECT
    public.is_platform_admin()
    OR EXISTS (
      SELECT 1 FROM public.school_groups sg
      WHERE sg.id = p_group_id AND sg.owner_user_id = auth.uid()
    )
    OR EXISTS (
      SELECT 1 FROM public.group_memberships gm
      WHERE gm.group_id = p_group_id
        AND gm.user_id = auth.uid()
        AND gm.role_code = 'group_owner'
        AND gm.status = 'active'
    );
$$;

REVOKE ALL ON FUNCTION public.is_group_owner(UUID) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.is_group_owner(UUID) TO authenticated, service_role;

-- 5. RLS sur les tables groupe
ALTER TABLE public.group_memberships ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.group_school_links ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.group_policy_overrides ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS v3_school_groups_access ON public.school_groups;
CREATE POLICY v5_school_groups_read ON public.school_groups
  FOR SELECT TO authenticated
  USING (public.has_group_access(id));
CREATE POLICY v5_school_groups_write ON public.school_groups
  FOR ALL TO authenticated
  USING (public.is_group_owner(id))
  WITH CHECK (public.is_group_owner(id));

CREATE POLICY v5_group_memberships_read ON public.group_memberships
  FOR SELECT TO authenticated
  USING (user_id = auth.uid() OR public.has_group_access(group_id));
CREATE POLICY v5_group_memberships_write ON public.group_memberships
  FOR ALL TO authenticated
  USING (public.is_group_owner(group_id))
  WITH CHECK (public.is_group_owner(group_id));

CREATE POLICY v5_group_school_links_read ON public.group_school_links
  FOR SELECT TO authenticated
  USING (public.has_group_access(group_id) OR public.is_strict_school_owner(school_id));
CREATE POLICY v5_group_school_links_write ON public.group_school_links
  FOR ALL TO authenticated
  USING (public.is_group_owner(group_id) OR public.is_strict_school_owner(school_id))
  WITH CHECK (public.is_group_owner(group_id) OR public.is_strict_school_owner(school_id));

CREATE POLICY v5_group_policy_overrides_read ON public.group_policy_overrides
  FOR SELECT TO authenticated
  USING (public.has_group_access(group_id) OR public.is_strict_school_owner(school_id));
CREATE POLICY v5_group_policy_overrides_write ON public.group_policy_overrides
  FOR ALL TO authenticated
  USING (public.is_group_owner(group_id) OR public.is_strict_school_owner(school_id))
  WITH CHECK (public.is_group_owner(group_id) OR public.is_strict_school_owner(school_id));

-- 6. RPC de rattachement consenti
CREATE OR REPLACE FUNCTION public.request_group_school_link(p_group_id UUID, p_school_id UUID)
RETURNS UUID
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = ''
AS $$
DECLARE
  v_id UUID;
BEGIN
  IF auth.uid() IS NULL THEN
    RAISE EXCEPTION 'AUTHENTICATION_REQUIRED';
  END IF;

  IF NOT public.is_group_owner(p_group_id) THEN
    RAISE EXCEPTION 'FORBIDDEN_GROUP_OWNER_REQUIRED';
  END IF;

  INSERT INTO public.group_school_links (group_id, school_id, status, requested_by)
  VALUES (p_group_id, p_school_id, 'pending', auth.uid())
  ON CONFLICT (group_id, school_id) DO UPDATE
    SET status = CASE WHEN public.group_school_links.status = 'active' THEN 'active' ELSE 'pending' END,
        requested_by = auth.uid(),
        revoked_at = NULL
  RETURNING id INTO v_id;

  INSERT INTO public.audit_logs (domain, school_id, actor_user_id, action_code, entity_type, entity_id, metadata)
  VALUES ('school', p_school_id, auth.uid(), 'GROUP_LINK_REQUESTED', 'group_school_link', v_id::text, jsonb_build_object('group_id', p_group_id));

  RETURN v_id;
END;
$$;

REVOKE ALL ON FUNCTION public.request_group_school_link(UUID, UUID) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.request_group_school_link(UUID, UUID) TO authenticated, service_role;

CREATE OR REPLACE FUNCTION public.decide_group_school_link(p_link_id UUID, p_decision TEXT)
RETURNS VOID
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = ''
AS $$
DECLARE
  v_link public.group_school_links%ROWTYPE;
BEGIN
  IF auth.uid() IS NULL THEN
    RAISE EXCEPTION 'AUTHENTICATION_REQUIRED';
  END IF;

  SELECT * INTO v_link FROM public.group_school_links WHERE id = p_link_id;
  IF NOT FOUND THEN
    RAISE EXCEPTION 'GROUP_LINK_NOT_FOUND';
  END IF;

  IF p_decision IN ('accept', 'reject') THEN
    IF NOT (public.is_platform_admin() OR public.is_strict_school_owner(v_link.school_id)) THEN
      RAISE EXCEPTION 'SCHOOL_OWNER_CONSENT_REQUIRED';
    END IF;
    IF p_decision = 'accept' THEN
      UPDATE public.group_school_links
      SET status = 'active', consented_by = auth.uid(), consented_at = now(), revoked_at = NULL
      WHERE id = p_link_id;

      UPDATE public.schools
      SET group_id = v_link.group_id
      WHERE id = v_link.school_id;

      INSERT INTO public.audit_logs (domain, school_id, actor_user_id, action_code, entity_type, entity_id, metadata)
      VALUES ('school', v_link.school_id, auth.uid(), 'GROUP_LINK_ACCEPTED', 'group_school_link', p_link_id::text, jsonb_build_object('group_id', v_link.group_id));
    ELSE
      UPDATE public.group_school_links
      SET status = 'rejected', consented_by = auth.uid(), consented_at = now()
      WHERE id = p_link_id;

      INSERT INTO public.audit_logs (domain, school_id, actor_user_id, action_code, entity_type, entity_id, metadata)
      VALUES ('school', v_link.school_id, auth.uid(), 'GROUP_LINK_REJECTED', 'group_school_link', p_link_id::text, jsonb_build_object('group_id', v_link.group_id));
    END IF;
  ELSIF p_decision = 'revoke' THEN
    IF NOT (public.is_platform_admin() OR public.is_strict_school_owner(v_link.school_id) OR public.is_group_owner(v_link.group_id)) THEN
      RAISE EXCEPTION 'FORBIDDEN_GROUP_LINK_REVOKE';
    END IF;
    UPDATE public.group_school_links
    SET status = 'revoked', revoked_at = now()
    WHERE id = p_link_id;

    UPDATE public.schools
    SET group_id = NULL
    WHERE id = v_link.school_id AND group_id = v_link.group_id;

    INSERT INTO public.audit_logs (domain, school_id, actor_user_id, action_code, entity_type, entity_id, metadata)
    VALUES ('school', v_link.school_id, auth.uid(), 'GROUP_LINK_REVOKED', 'group_school_link', p_link_id::text, jsonb_build_object('group_id', v_link.group_id));
  ELSE
    RAISE EXCEPTION 'INVALID_GROUP_LINK_DECISION';
  END IF;
END;
$$;

REVOKE ALL ON FUNCTION public.decide_group_school_link(UUID, TEXT) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.decide_group_school_link(UUID, TEXT) TO authenticated, service_role;

-- 7. Agrégats consolidés réels sans fuite PII
CREATE OR REPLACE FUNCTION public.get_group_consolidated_kpis(p_group_id UUID)
RETURNS TABLE (
  school_id UUID,
  school_code TEXT,
  school_name TEXT,
  school_status TEXT,
  student_count BIGINT,
  active_enrollment_count BIGINT,
  attendance_present_count BIGINT,
  attendance_total_count BIGINT,
  school_invoiced_cents BIGINT,
  school_paid_cents BIGINT
)
LANGUAGE plpgsql
STABLE
SECURITY DEFINER
SET search_path = ''
AS $$
BEGIN
  IF NOT public.has_group_access(p_group_id) THEN
    RAISE EXCEPTION 'FORBIDDEN_GROUP_ACCESS';
  END IF;

  RETURN QUERY
  SELECT
    s.id AS school_id,
    s.code AS school_code,
    COALESCE(s.commercial_name, s.name) AS school_name,
    s.status::text AS school_status,
    (SELECT count(*) FROM public.students st WHERE st.school_id = s.id) AS student_count,
    (SELECT count(*) FROM public.enrollments en WHERE en.school_id = s.id AND en.status = 'active') AS active_enrollment_count,
    (SELECT count(*) FROM public.attendance_records ar WHERE ar.school_id = s.id AND ar.status = 'present') AS attendance_present_count,
    (SELECT count(*) FROM public.attendance_records ar WHERE ar.school_id = s.id) AS attendance_total_count,
    COALESCE((SELECT sum(si.amount_cents)::bigint FROM public.school_invoices si WHERE si.school_id = s.id), 0::bigint) AS school_invoiced_cents,
    COALESCE((SELECT sum(si.paid_cents)::bigint FROM public.school_invoices si WHERE si.school_id = s.id), 0::bigint) AS school_paid_cents
  FROM public.schools s
  WHERE s.group_id = p_group_id
  ORDER BY COALESCE(s.commercial_name, s.name);
END;
$$;

REVOKE ALL ON FUNCTION public.get_group_consolidated_kpis(UUID) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.get_group_consolidated_kpis(UUID) TO authenticated, service_role;
