-- SMS-FONCTIONNEL-001 correctif (2026-12-12) : profiles.role est un enum
-- public.user_role (super_admin, school_admin, staff, teacher, student,
-- parent). La RPC 20261212140000 y insérait le code de rôle école (texte)
-- → échec vérifié en navigateur. Mapping du rôle école précis
-- (school_roles.code, utilisé par le routage membership) vers l'enum
-- hérité profiles.role : encadrement → school_admin, secretary → staff,
-- teacher/parent/student inchangés. Le reste de la RPC est identique.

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
  v_profile_role public.user_role;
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

  v_profile_role := CASE p_role_code
    WHEN 'teacher' THEN 'teacher'::public.user_role
    WHEN 'parent' THEN 'parent'::public.user_role
    WHEN 'student' THEN 'student'::public.user_role
    WHEN 'secretary' THEN 'staff'::public.user_role
    WHEN 'staff' THEN 'staff'::public.user_role
    ELSE 'school_admin'::public.user_role
  END;

  INSERT INTO public.profiles(id, school_id, role, first_name, last_name, email, phone, is_active, full_name)
  VALUES (p_user_id, p_school_id, v_profile_role, btrim(p_first_name), btrim(p_last_name),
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
