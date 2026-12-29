-- HTML local : acceptation d’une délégation par le délégataire.
-- Le garde live delegations_guard_update n’autorise que l’admin plateforme,
-- le délégant ou le propriétaire. Le délégataire obtient 0 ligne.
-- Correctif additif et limité : le délégataire nommé peut passer pending → active
-- seulement s’il détient déjà chaque permission déléguée. Sinon refus explicite.
-- La policy permissive v3_delegations_access autorise la lecture du délégataire
-- mais son WITH CHECK n’incluait que l’admin, le propriétaire et le délégant.
-- Aucune ouverture UPDATE à tout membre. Aucune application distante.

CREATE OR REPLACE FUNCTION public.html_delegate_holds_granted_permissions(
  p_school_id uuid,
  p_user_id uuid,
  p_permissions text[]
)
RETURNS boolean
LANGUAGE plpgsql
STABLE
SECURITY INVOKER
SET search_path = ''
AS $$
DECLARE
  granted text;
  role_code text;
BEGIN
  IF p_user_id IS NULL OR p_school_id IS NULL OR p_permissions IS NULL OR cardinality(p_permissions) = 0 THEN
    RETURN false;
  END IF;
  FOREACH granted IN ARRAY p_permissions LOOP
    IF granted IS NULL OR btrim(granted) = '' THEN
      RETURN false;
    END IF;
    IF granted LIKE 'role:%' THEN
      role_code := regexp_replace(granted, '^role:', '');
      IF NOT (role_code = ANY (public.v4_direct_roles(p_school_id, p_user_id))) THEN
        RETURN false;
      END IF;
    ELSIF NOT public.v4_user_has_direct_permission(p_school_id, p_user_id, granted) THEN
      RETURN false;
    END IF;
  END LOOP;
  RETURN true;
END;
$$;

REVOKE ALL ON FUNCTION public.html_delegate_holds_granted_permissions(uuid, uuid, text[]) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.html_delegate_holds_granted_permissions(uuid, uuid, text[]) TO authenticated, service_role;

CREATE OR REPLACE FUNCTION public.html_guard_delegation_delegate_accept()
RETURNS trigger
LANGUAGE plpgsql
SECURITY INVOKER
SET search_path = ''
AS $$
DECLARE
  actor uuid := auth.uid();
BEGIN
  IF actor IS NULL THEN
    RETURN NEW;
  END IF;
  IF NEW.delegate_user_id IS DISTINCT FROM actor THEN
    RETURN NEW;
  END IF;
  IF public.is_platform_admin()
     OR OLD.delegator_user_id = actor
     OR public.is_strict_school_owner(OLD.school_id) THEN
    RETURN NEW;
  END IF;
  IF OLD.status IS DISTINCT FROM 'pending' OR NEW.status IS DISTINCT FROM 'active' THEN
    RAISE EXCEPTION 'Acceptation refusée : seul pending → active est autorisé pour le délégataire.'
      USING ERRCODE = '42501';
  END IF;
  IF NEW.school_id IS DISTINCT FROM OLD.school_id
     OR NEW.delegator_user_id IS DISTINCT FROM OLD.delegator_user_id
     OR NEW.delegate_user_id IS DISTINCT FROM OLD.delegate_user_id
     OR NEW.granted_permissions IS DISTINCT FROM OLD.granted_permissions
     OR NEW.starts_at IS DISTINCT FROM OLD.starts_at
     OR NEW.ends_at IS DISTINCT FROM OLD.ends_at
     OR NEW.reason IS DISTINCT FROM OLD.reason THEN
    RAISE EXCEPTION 'Acceptation refusée : le délégataire ne peut modifier que le statut.'
      USING ERRCODE = '42501';
  END IF;
  IF NOT public.html_delegate_holds_granted_permissions(OLD.school_id, actor, OLD.granted_permissions) THEN
    RAISE EXCEPTION 'Acceptation refusée : permission déléguée non détenue par le délégataire.'
      USING ERRCODE = '42501';
  END IF;
  RETURN NEW;
END;
$$;

DROP TRIGGER IF EXISTS html_guard_delegation_delegate_accept ON public.delegations;
CREATE TRIGGER html_guard_delegation_delegate_accept
  BEFORE UPDATE ON public.delegations
  FOR EACH ROW
  EXECUTE FUNCTION public.html_guard_delegation_delegate_accept();

DROP POLICY IF EXISTS v3_delegations_access ON public.delegations;
CREATE POLICY v3_delegations_access ON public.delegations
  AS PERMISSIVE
  FOR ALL
  TO authenticated
  USING (
    public.is_platform_admin()
    OR public.is_school_owner(school_id)
    OR delegator_user_id = auth.uid()
    OR delegate_user_id = auth.uid()
  )
  WITH CHECK (
    public.is_platform_admin()
    OR public.is_school_owner(school_id)
    OR delegator_user_id = auth.uid()
    OR (
      delegate_user_id = auth.uid()
      AND status = 'active'
      AND public.html_delegate_holds_granted_permissions(school_id, auth.uid(), granted_permissions)
    )
  );

DROP POLICY IF EXISTS delegations_guard_update ON public.delegations;
CREATE POLICY delegations_guard_update ON public.delegations
  AS RESTRICTIVE
  FOR UPDATE
  TO authenticated
  USING (
    public.is_platform_admin()
    OR delegator_user_id = auth.uid()
    OR public.is_strict_school_owner(school_id)
    OR (
      delegate_user_id = auth.uid()
      AND status = 'pending'
    )
  )
  WITH CHECK (
    (
      (
        public.is_platform_admin()
        OR delegator_user_id = auth.uid()
        OR public.is_strict_school_owner(school_id)
      )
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
                OR (g LIKE 'role:%' AND regexp_replace(g, '^role:', '') = ANY (public.v4_direct_roles(school_id, delegator_user_id)))
                OR (g NOT LIKE 'role:%' AND public.v4_user_has_direct_permission(school_id, delegator_user_id, g))
              )
          )
        )
      )
    )
    OR (
      delegate_user_id = auth.uid()
      AND status = 'active'
      AND public.html_delegate_holds_granted_permissions(school_id, auth.uid(), granted_permissions)
    )
  );

CREATE OR REPLACE FUNCTION public.html_accept_delegation(p_delegation_id uuid)
RETURNS public.delegations
LANGUAGE plpgsql
SECURITY INVOKER
SET search_path = ''
AS $$
DECLARE
  actor uuid := auth.uid();
  current_row public.delegations;
  updated_row public.delegations;
BEGIN
  IF actor IS NULL THEN
    RAISE EXCEPTION 'Acceptation refusée : session absente.' USING ERRCODE = '28000';
  END IF;
  SELECT * INTO current_row
  FROM public.delegations
  WHERE id = p_delegation_id;
  IF current_row.id IS NULL THEN
    RAISE EXCEPTION 'Acceptation refusée : délégation invisible ou absente.' USING ERRCODE = '42501';
  END IF;
  IF current_row.delegate_user_id IS DISTINCT FROM actor THEN
    RAISE EXCEPTION 'Acceptation refusée : le délégataire n’est pas auth.uid().' USING ERRCODE = '42501';
  END IF;
  IF current_row.status IS DISTINCT FROM 'pending' THEN
    RAISE EXCEPTION 'Acceptation refusée : statut % au lieu de pending.', current_row.status USING ERRCODE = '42501';
  END IF;
  IF NOT public.html_delegate_holds_granted_permissions(current_row.school_id, actor, current_row.granted_permissions) THEN
    RAISE EXCEPTION 'Acceptation refusée : permission déléguée non détenue par le délégataire.' USING ERRCODE = '42501';
  END IF;
  UPDATE public.delegations
  SET status = 'active'
  WHERE id = p_delegation_id
    AND delegate_user_id = actor
    AND status = 'pending'
  RETURNING * INTO updated_row;
  IF updated_row.id IS NULL THEN
    RAISE EXCEPTION 'Acceptation refusée : aucune ligne mise à jour.' USING ERRCODE = '42501';
  END IF;
  RETURN updated_row;
END;
$$;

REVOKE ALL ON FUNCTION public.html_accept_delegation(uuid) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.html_accept_delegation(uuid) TO authenticated, service_role;
