-- SMS-FONCTIONNEL-001 (2026-12-12) : déblocage strictement limité à l'école
-- de démonstration (code 'ecole-demonstration') en DEV.
-- 1) saas_demo_approve_opening : approbation d'ouverture simplifiée pour
--    l'école démo uniquement (le trigger school_opening_guard exige une
--    ligne 'approved' dans school_opening_requests pour passer draft->active).
--    Garde : is_platform_admin + code = 'ecole-demonstration' + audit atomique.
--    Aucun autre établissement n'est accepté (DEMO_SCHOOL_ONLY).
-- 2) saas_provision_demo_user : provisioning atomique profil + membership
--    (+ owner_user_id si rôle owner) après création Auth par le serveur
--    (service role). Même restriction école démo. Audit atomique.
-- Durcissement (UI MFA, workflow d'ouverture complet) : différé, voir
-- docs/autopsie-fonctionnelle/registre-durcissement.

CREATE OR REPLACE FUNCTION public.saas_demo_approve_opening(p_school_id uuid)
RETURNS void LANGUAGE plpgsql SECURITY DEFINER SET search_path = '' AS $$
DECLARE
  v_version integer;
BEGIN
  IF auth.uid() IS NULL OR NOT public.is_platform_admin() THEN
    RAISE EXCEPTION 'FORBIDDEN_PLATFORM_ADMIN_REQUIRED';
  END IF;
  IF NOT EXISTS (SELECT 1 FROM public.schools WHERE id = p_school_id AND code = 'ecole-demonstration') THEN
    RAISE EXCEPTION 'DEMO_SCHOOL_ONLY';
  END IF;

  INSERT INTO public.school_opening_requests(school_id, version, status, families_open)
  VALUES (p_school_id, 1, 'approved', true)
  ON CONFLICT (school_id) DO UPDATE
    SET status = 'approved', families_open = true,
        version = public.school_opening_requests.version + 1
  RETURNING version INTO v_version;

  INSERT INTO public.audit_logs(domain, school_id, actor_user_id, action_code, entity_type, entity_id, metadata)
  VALUES ('saas', p_school_id, public._saas_actor_profile_id(), 'SAAS_DEMO_OPENING_APPROVED', 'school', p_school_id::text,
          jsonb_build_object('demo_only', true, 'version', v_version, 'result', 'success'));
END;
$$;

REVOKE ALL ON FUNCTION public.saas_demo_approve_opening(uuid) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.saas_demo_approve_opening(uuid) TO authenticated;

CREATE OR REPLACE FUNCTION public.saas_provision_demo_user(
  p_school_id uuid,
  p_user_id uuid,
  p_role_code text,
  p_first_name text,
  p_last_name text,
  p_email text,
  p_phone text DEFAULT NULL
)
RETURNS void LANGUAGE plpgsql SECURITY DEFINER SET search_path = '' AS $$
DECLARE
  v_role_id uuid;
BEGIN
  IF auth.uid() IS NULL OR NOT public.is_platform_admin() THEN
    RAISE EXCEPTION 'FORBIDDEN_PLATFORM_ADMIN_REQUIRED';
  END IF;
  IF NOT EXISTS (SELECT 1 FROM public.schools WHERE id = p_school_id AND code = 'ecole-demonstration') THEN
    RAISE EXCEPTION 'DEMO_SCHOOL_ONLY';
  END IF;
  SELECT id INTO v_role_id FROM public.school_roles
   WHERE school_id = p_school_id AND code = p_role_code LIMIT 1;
  IF v_role_id IS NULL THEN
    RAISE EXCEPTION 'DEMO_ROLE_NOT_FOUND';
  END IF;
  IF EXISTS (SELECT 1 FROM public.profiles WHERE id = p_user_id) THEN
    RAISE EXCEPTION 'DEMO_PROFILE_ALREADY_EXISTS';
  END IF;

  INSERT INTO public.profiles(id, school_id, role, first_name, last_name, email, phone, is_active, full_name)
  VALUES (p_user_id, p_school_id, p_role_code, btrim(p_first_name), btrim(p_last_name),
          lower(btrim(p_email)), nullif(btrim(coalesce(p_phone, '')), ''), true,
          btrim(p_first_name) || ' ' || btrim(p_last_name));

  INSERT INTO public.memberships(school_id, user_id, role_id, status)
  VALUES (p_school_id, p_user_id, v_role_id, 'active');

  IF p_role_code = 'owner' THEN
    UPDATE public.schools SET owner_user_id = p_user_id WHERE id = p_school_id;
  END IF;

  INSERT INTO public.audit_logs(domain, school_id, actor_user_id, action_code, entity_type, entity_id, metadata)
  VALUES ('saas', p_school_id, public._saas_actor_profile_id(), 'SAAS_DEMO_USER_PROVISIONED', 'user', p_user_id::text,
          jsonb_build_object('role', p_role_code, 'demo_only', true, 'email', lower(btrim(p_email)), 'result', 'success'));
END;
$$;

REVOKE ALL ON FUNCTION public.saas_provision_demo_user(uuid,uuid,text,text,text,text,text) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.saas_provision_demo_user(uuid,uuid,text,text,text,text,text) TO authenticated;
