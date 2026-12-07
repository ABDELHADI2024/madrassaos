-- =============================================================================
-- LOT-03 : Identités, rôles (11 rôles canoniques), matrice RBAC role_permissions,
--          has_permission(), garde-fous de délégations et audit gouvernance.
-- Projet DEV officiel : jnqxiggbzpbrbuydvlwf
-- =============================================================================

-- 1. Helper idempotent pour peupler les 11 rôles canoniques et leurs permissions
CREATE OR REPLACE FUNCTION public.seed_default_role_permissions(p_school_id UUID)
RETURNS VOID
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = ''
AS $$
BEGIN
  -- 1.1 Garantir les 11 rôles système canoniques
  INSERT INTO public.school_roles (school_id, code, origin, route, label, is_sensitive)
  VALUES
    (p_school_id, 'owner', 'system', '/school/dashboard', 'Propriétaire / Fondateur', TRUE),
    (p_school_id, 'director', 'system', '/school/dashboard', 'Directeur Général', TRUE),
    (p_school_id, 'pedagogic_director', 'system', '/school/academics', 'Directeur Pédagogique', FALSE),
    (p_school_id, 'school_admin', 'system', '/school/workspace', 'Administration', FALSE),
    (p_school_id, 'secretary', 'system', '/school/admissions', 'Secrétariat', FALSE),
    (p_school_id, 'finance', 'system', '/school/finance', 'Direction Financière / Économat', TRUE),
    (p_school_id, 'admissions', 'system', '/school/admissions', 'Admissions & Inscriptions', FALSE),
    (p_school_id, 'staff', 'system', '/school/workspace', 'Personnel administratif', FALSE),
    (p_school_id, 'teacher', 'system', '/portal/teacher', 'Enseignant', FALSE),
    (p_school_id, 'parent', 'system', '/portal/parent', 'Parent / Tuteur', FALSE),
    (p_school_id, 'student', 'system', '/portal/student', 'Élève', FALSE)
  ON CONFLICT (school_id, code) DO NOTHING;

  -- 1.2 Matrice canonique role_permissions (moindre privilège par rôle)
  INSERT INTO public.role_permissions (role_id, permission_code, scope_rule)
  SELECT sr.id, v.permission_code, v.scope_rule
  FROM public.school_roles sr
  JOIN (VALUES
    -- owner
    ('owner', '*', 'school'),

    -- director
    ('director', 'governance.read', 'school'),
    ('director', 'roles.read', 'school'),
    ('director', 'memberships.read', 'school'),
    ('director', 'memberships.manage', 'school'),
    ('director', 'delegations.read', 'school'),
    ('director', 'delegations.manage', 'school'),
    ('director', 'approvals.read', 'school'),
    ('director', 'approvals.decide', 'school'),
    ('director', 'audit.read', 'school'),
    ('director', 'academics.read', 'school'),
    ('director', 'academics.manage', 'school'),
    ('director', 'students.read', 'school'),
    ('director', 'students.write', 'school'),
    ('director', 'admissions.read', 'school'),
    ('director', 'admissions.manage', 'school'),
    ('director', 'attendance.read', 'school'),
    ('director', 'attendance.manage', 'school'),
    ('director', 'grades.read', 'school'),
    ('director', 'grades.validate', 'school'),
    ('director', 'homework.read', 'school'),
    ('director', 'homework.manage', 'school'),
    ('director', 'discipline.read', 'school'),
    ('director', 'discipline.manage', 'school'),
    ('director', 'finance.read', 'school'),
    ('director', 'finance.approve', 'school'),
    ('director', 'hr.read', 'school'),
    ('director', 'hr.manage', 'school'),
    ('director', 'logistics.read', 'school'),
    ('director', 'logistics.manage', 'school'),
    ('director', 'communication.read', 'school'),
    ('director', 'communication.send', 'school'),
    ('director', 'settings.read', 'school'),
    ('director', 'settings.write', 'school'),
    ('director', 'reports.read', 'school'),

    -- pedagogic_director
    ('pedagogic_director', 'academics.read', 'school'),
    ('pedagogic_director', 'academics.manage', 'school'),
    ('pedagogic_director', 'students.read', 'school'),
    ('pedagogic_director', 'students.write', 'school'),
    ('pedagogic_director', 'admissions.read', 'school'),
    ('pedagogic_director', 'attendance.read', 'school'),
    ('pedagogic_director', 'attendance.manage', 'school'),
    ('pedagogic_director', 'grades.read', 'school'),
    ('pedagogic_director', 'grades.validate', 'school'),
    ('pedagogic_director', 'homework.read', 'school'),
    ('pedagogic_director', 'homework.manage', 'school'),
    ('pedagogic_director', 'discipline.read', 'school'),
    ('pedagogic_director', 'discipline.manage', 'school'),
    ('pedagogic_director', 'communication.read', 'school'),
    ('pedagogic_director', 'communication.send', 'school'),
    ('pedagogic_director', 'reports.read', 'school'),

    -- school_admin
    ('school_admin', 'governance.read', 'school'),
    ('school_admin', 'memberships.read', 'school'),
    ('school_admin', 'academics.read', 'school'),
    ('school_admin', 'academics.manage', 'school'),
    ('school_admin', 'students.read', 'school'),
    ('school_admin', 'students.write', 'school'),
    ('school_admin', 'admissions.read', 'school'),
    ('school_admin', 'admissions.manage', 'school'),
    ('school_admin', 'attendance.read', 'school'),
    ('school_admin', 'attendance.manage', 'school'),
    ('school_admin', 'documents.read', 'school'),
    ('school_admin', 'documents.manage', 'school'),
    ('school_admin', 'hr.read', 'school'),
    ('school_admin', 'logistics.read', 'school'),
    ('school_admin', 'logistics.manage', 'school'),
    ('school_admin', 'communication.read', 'school'),
    ('school_admin', 'communication.send', 'school'),
    ('school_admin', 'settings.read', 'school'),

    -- secretary
    ('secretary', 'students.read', 'school'),
    ('secretary', 'students.write', 'school'),
    ('secretary', 'admissions.read', 'school'),
    ('secretary', 'admissions.manage', 'school'),
    ('secretary', 'attendance.read', 'school'),
    ('secretary', 'attendance.manage', 'school'),
    ('secretary', 'documents.read', 'school'),
    ('secretary', 'documents.manage', 'school'),
    ('secretary', 'communication.read', 'school'),
    ('secretary', 'communication.send', 'school'),

    -- finance
    ('finance', 'students.read', 'school'),
    ('finance', 'finance.read', 'school'),
    ('finance', 'finance.write', 'school'),
    ('finance', 'finance.approve', 'school'),
    ('finance', 'reports.read', 'school'),

    -- admissions
    ('admissions', 'students.read', 'school'),
    ('admissions', 'students.write', 'school'),
    ('admissions', 'admissions.read', 'school'),
    ('admissions', 'admissions.manage', 'school'),
    ('admissions', 'documents.read', 'school'),
    ('admissions', 'communication.read', 'school'),
    ('admissions', 'communication.send', 'school'),

    -- staff
    ('staff', 'students.read', 'school'),
    ('staff', 'attendance.read', 'school'),
    ('staff', 'documents.read', 'school'),
    ('staff', 'logistics.read', 'school'),
    ('staff', 'communication.read', 'school'),

    -- teacher
    ('teacher', 'students.read', 'assigned_classes'),
    ('teacher', 'attendance.read', 'assigned_classes'),
    ('teacher', 'attendance.manage', 'assigned_classes'),
    ('teacher', 'grades.read', 'assigned_classes'),
    ('teacher', 'grades.write', 'assigned_subjects'),
    ('teacher', 'homework.read', 'assigned_classes'),
    ('teacher', 'homework.manage', 'assigned_subjects'),
    ('teacher', 'discipline.read', 'assigned_classes'),
    ('teacher', 'communication.read', 'school'),
    ('teacher', 'communication.send', 'school'),
    ('teacher', 'portal.teacher', 'self'),

    -- parent
    ('parent', 'grades.read', 'children'),
    ('parent', 'attendance.read', 'children'),
    ('parent', 'homework.read', 'children'),
    ('parent', 'finance.read', 'children'),
    ('parent', 'communication.read', 'children'),
    ('parent', 'portal.parent', 'self'),

    -- student
    ('student', 'grades.read', 'self'),
    ('student', 'attendance.read', 'self'),
    ('student', 'homework.read', 'self'),
    ('student', 'communication.read', 'self'),
    ('student', 'portal.student', 'self')
  ) AS v(role_code, permission_code, scope_rule)
    ON sr.code = v.role_code
  WHERE sr.school_id = p_school_id
  ON CONFLICT (role_id, permission_code) DO NOTHING;
END;
$$;

REVOKE ALL ON FUNCTION public.seed_default_role_permissions(UUID) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.seed_default_role_permissions(UUID) TO service_role;

-- Mettre à jour le trigger de création d'établissement pour utiliser les 11 rôles + permissions
CREATE OR REPLACE FUNCTION public.tg_seed_default_school_roles()
RETURNS TRIGGER
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = ''
AS $$
BEGIN
  PERFORM public.seed_default_role_permissions(NEW.id);
  RETURN NEW;
END;
$$;

REVOKE ALL ON FUNCTION public.tg_seed_default_school_roles() FROM PUBLIC, anon, authenticated;

-- Backfill idempotent pour tous les établissements existants
DO $$
DECLARE
  r_school RECORD;
BEGIN
  FOR r_school IN SELECT id FROM public.schools LOOP
    PERFORM public.seed_default_role_permissions(r_school.id);
  END LOOP;
END;
$$;

-- 2. Vérification RBAC granulaire côté base : has_permission(school_id, permission)
CREATE OR REPLACE FUNCTION public.v4_user_has_direct_permission(p_school_id UUID, p_user_id UUID, p_permission TEXT)
RETURNS BOOLEAN
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = ''
AS $$
  SELECT
    public.is_strict_school_owner(p_school_id) AND p_user_id = auth.uid()
    OR EXISTS (
      SELECT 1
      FROM public.schools s
      WHERE s.id = p_school_id AND s.owner_user_id = p_user_id
    )
    OR EXISTS (
      SELECT 1
      FROM public.memberships m
      JOIN public.role_permissions rp ON rp.role_id = m.role_id
      WHERE m.school_id = p_school_id
        AND m.user_id = p_user_id
        AND m.status = 'active'
        AND rp.permission_code IN (p_permission, '*')
    );
$$;

REVOKE ALL ON FUNCTION public.v4_user_has_direct_permission(UUID, UUID, TEXT) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.v4_user_has_direct_permission(UUID, UUID, TEXT) TO authenticated, service_role;

CREATE OR REPLACE FUNCTION public.has_permission(p_school_id UUID, p_permission TEXT)
RETURNS BOOLEAN
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = ''
AS $$
  SELECT
    public.is_platform_admin()
    OR public.is_strict_school_owner(p_school_id)
    OR public.v4_user_has_direct_permission(p_school_id, auth.uid(), p_permission)
    OR EXISTS (
      SELECT 1
      FROM public.delegations d
      CROSS JOIN LATERAL unnest(d.granted_permissions) AS g
      WHERE d.school_id = p_school_id
        AND d.delegate_user_id = auth.uid()
        AND d.status = 'active'
        AND d.starts_at <= now()
        AND d.ends_at > now()
        AND (
          g = p_permission
          OR (
            g LIKE 'role:%'
            AND EXISTS (
              SELECT 1
              FROM public.school_roles sr
              JOIN public.role_permissions rp ON rp.role_id = sr.id
              WHERE sr.school_id = p_school_id
                AND sr.code = regexp_replace(g, '^role:', '')
                AND rp.permission_code IN (p_permission, '*')
            )
          )
        )
        AND (
          EXISTS (
            SELECT 1 FROM public.schools s
            WHERE s.id = p_school_id AND s.owner_user_id = d.delegator_user_id
          )
          OR public.v4_user_has_direct_permission(p_school_id, d.delegator_user_id, p_permission)
        )
    );
$$;

REVOKE ALL ON FUNCTION public.has_permission(UUID, TEXT) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.has_permission(UUID, TEXT) TO authenticated, service_role;

-- 3. Garde-fous de délégation : autoriser permissions granulaires ET rôles non sensibles détenus
DROP POLICY IF EXISTS delegations_guard_insert ON public.delegations;
CREATE POLICY delegations_guard_insert ON public.delegations
  AS RESTRICTIVE
  FOR INSERT
  TO authenticated
  WITH CHECK (
    (public.is_platform_admin() OR delegator_user_id = auth.uid() OR public.is_strict_school_owner(school_id))
    AND delegator_user_id <> delegate_user_id
    AND cardinality(public.v4_direct_roles(school_id, delegate_user_id)) > 0
    AND cardinality(granted_permissions) > 0
    AND NOT EXISTS (
      SELECT 1
      FROM unnest(granted_permissions) AS g
      WHERE g IS NULL
        OR btrim(g) = ''
        OR lower(btrim(regexp_replace(g, '^role:', ''))) IN ('owner', 'super_admin', '*')
        OR NOT (
          public.is_platform_admin()
          OR public.is_strict_school_owner(school_id)
          OR (g LIKE 'role:%' AND regexp_replace(g, '^role:', '') = ANY(public.v4_direct_roles(school_id, delegator_user_id)))
          OR (g NOT LIKE 'role:%' AND public.v4_user_has_direct_permission(school_id, delegator_user_id, g))
        )
    )
  );

DROP POLICY IF EXISTS delegations_guard_update ON public.delegations;
CREATE POLICY delegations_guard_update ON public.delegations
  AS RESTRICTIVE
  FOR UPDATE
  TO authenticated
  USING (
    public.is_platform_admin() OR delegator_user_id = auth.uid() OR public.is_strict_school_owner(school_id)
  )
  WITH CHECK (
    (public.is_platform_admin() OR delegator_user_id = auth.uid() OR public.is_strict_school_owner(school_id))
    AND (
      status = 'revoked'
      OR (
        delegator_user_id <> delegate_user_id
        AND cardinality(public.v4_direct_roles(school_id, delegate_user_id)) > 0
        AND cardinality(granted_permissions) > 0
        AND NOT EXISTS (
          SELECT 1
          FROM unnest(granted_permissions) AS g
          WHERE g IS NULL
            OR btrim(g) = ''
            OR lower(btrim(regexp_replace(g, '^role:', ''))) IN ('owner', 'super_admin', '*')
            OR NOT (
              public.is_platform_admin()
              OR public.is_strict_school_owner(school_id)
              OR (g LIKE 'role:%' AND regexp_replace(g, '^role:', '') = ANY(public.v4_direct_roles(school_id, delegator_user_id)))
              OR (g NOT LIKE 'role:%' AND public.v4_user_has_direct_permission(school_id, delegator_user_id, g))
            )
        )
      )
    )
  );

-- 4. RPC sécurisé de journalisation gouvernance (sans fuite de secrets)
CREATE OR REPLACE FUNCTION public.log_governance_audit(
  p_school_id UUID,
  p_action_code TEXT,
  p_entity_type TEXT,
  p_entity_id TEXT DEFAULT NULL,
  p_metadata JSONB DEFAULT '{}'::jsonb
)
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

  IF NOT (
    public.is_platform_admin()
    OR public.is_strict_school_owner(p_school_id)
    OR public.has_school_membership(p_school_id)
  ) THEN
    RAISE EXCEPTION 'FORBIDDEN_SCHOOL_AUDIT';
  END IF;

  INSERT INTO public.audit_logs (
    domain,
    school_id,
    actor_user_id,
    action_code,
    entity_type,
    entity_id,
    metadata
  )
  VALUES (
    'school',
    p_school_id,
    auth.uid(),
    p_action_code,
    p_entity_type,
    p_entity_id,
    COALESCE(p_metadata, '{}'::jsonb)
  )
  RETURNING id INTO v_id;

  RETURN v_id;
END;
$$;

REVOKE ALL ON FUNCTION public.log_governance_audit(UUID, TEXT, TEXT, TEXT, JSONB) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.log_governance_audit(UUID, TEXT, TEXT, TEXT, JSONB) TO authenticated, service_role;
