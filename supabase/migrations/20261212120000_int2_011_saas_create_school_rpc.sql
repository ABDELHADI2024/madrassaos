-- INT2-011 (recette SMS-INT2-001, 2026-12-12) :
-- La migration 20261022151241 a volontairement REVOKE insert,update,delete
-- sur public.schools a authenticated/anon : toute ecriture doit passer par
-- une RPC SECURITY DEFINER. Or createPlatformSchool faisait un INSERT direct
-- -> "permission denied for table schools" (verifie navigateur Playwright).
-- Correctif : RPC saas_create_school et saas_assign_school_group (meme cause
-- pour l'UPDATE direct de assignSchoolToGroup), SECURITY DEFINER gardees par
-- auth.uid() + is_platform_admin() + AAL2 (roles sensibles, AGENTS.md),
-- audit critique atomique dans la transaction, aucun GRANT direct sur schools.

CREATE OR REPLACE FUNCTION public.saas_create_school(
  p_name text,
  p_code text,
  p_city text DEFAULT NULL,
  p_email text DEFAULT NULL,
  p_phone text DEFAULT NULL
)
RETURNS uuid LANGUAGE plpgsql SECURITY DEFINER SET search_path = '' AS $$
DECLARE
  v_code text := lower(btrim(coalesce(p_code, '')));
  v_id uuid;
BEGIN
  IF auth.uid() IS NULL OR NOT public.is_platform_admin() THEN
    RAISE EXCEPTION 'FORBIDDEN_PLATFORM_ADMIN_REQUIRED';
  END IF;
  IF NOT public.is_aal2_verified() THEN
    RAISE EXCEPTION 'MFA_REQUIRED_AAL2';
  END IF;
  IF p_name IS NULL OR length(btrim(p_name)) < 2 OR length(btrim(p_name)) > 120 THEN
    RAISE EXCEPTION 'SCHOOL_NAME_INVALID';
  END IF;
  IF v_code !~ '^[a-z0-9-]+$' OR length(v_code) < 2 OR length(v_code) > 40 THEN
    RAISE EXCEPTION 'SCHOOL_CODE_INVALID';
  END IF;
  IF length(coalesce(p_city, '')) > 80 OR length(coalesce(p_phone, '')) > 40 THEN
    RAISE EXCEPTION 'SCHOOL_FIELD_TOO_LONG';
  END IF;
  IF p_email IS NOT NULL AND p_email <> '' AND p_email !~* '^[^@ ]+@[^@ ]+[.][^@ ]+$' THEN
    RAISE EXCEPTION 'SCHOOL_EMAIL_INVALID';
  END IF;
  IF EXISTS (SELECT 1 FROM public.schools WHERE code = v_code OR slug = v_code) THEN
    RAISE EXCEPTION 'SCHOOL_CODE_ALREADY_EXISTS';
  END IF;

  BEGIN
    INSERT INTO public.schools(
      name, official_name, commercial_name, slug, code, city, email, phone,
      status, is_active, enabled_modules
    ) VALUES (
      btrim(p_name), btrim(p_name), btrim(p_name), v_code, v_code,
      nullif(btrim(coalesce(p_city, '')), ''),
      nullif(btrim(coalesce(p_email, '')), ''),
      nullif(btrim(coalesce(p_phone, '')), ''),
      'draft', false, ARRAY['M01','M02','M03','M04']
    )
    RETURNING id INTO v_id;
  EXCEPTION WHEN unique_violation THEN
    RAISE EXCEPTION 'SCHOOL_CODE_ALREADY_EXISTS';
  END;

  -- Audit critique atomique avec la mutation (meme transaction).
  INSERT INTO public.audit_logs(domain, school_id, actor_user_id, action_code, entity_type, entity_id, metadata)
  VALUES ('saas', v_id, public._saas_actor_profile_id(), 'SAAS_SCHOOL_CREATED', 'school', v_id::text,
          jsonb_build_object('code', v_code, 'status', 'draft', 'result', 'success'));

  RETURN v_id;
END;
$$;

REVOKE ALL ON FUNCTION public.saas_create_school(text,text,text,text,text) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.saas_create_school(text,text,text,text,text) TO authenticated;

CREATE OR REPLACE FUNCTION public.saas_assign_school_group(
  p_school_id uuid,
  p_group_id uuid
)
RETURNS void LANGUAGE plpgsql SECURITY DEFINER SET search_path = '' AS $$
BEGIN
  IF auth.uid() IS NULL OR NOT public.is_platform_admin() THEN
    RAISE EXCEPTION 'FORBIDDEN_PLATFORM_ADMIN_REQUIRED';
  END IF;
  IF NOT public.is_aal2_verified() THEN
    RAISE EXCEPTION 'MFA_REQUIRED_AAL2';
  END IF;
  PERFORM 1 FROM public.schools WHERE id = p_school_id FOR UPDATE;
  IF NOT FOUND THEN
    RAISE EXCEPTION 'SCHOOL_NOT_FOUND';
  END IF;
  IF p_group_id IS NOT NULL AND NOT EXISTS (SELECT 1 FROM public.school_groups WHERE id = p_group_id) THEN
    RAISE EXCEPTION 'SCHOOL_GROUP_NOT_FOUND';
  END IF;
  UPDATE public.schools SET group_id = p_group_id, updated_at = now() WHERE id = p_school_id;

  INSERT INTO public.audit_logs(domain, school_id, actor_user_id, action_code, entity_type, entity_id, metadata)
  VALUES ('saas', p_school_id, public._saas_actor_profile_id(), 'SAAS_SCHOOL_GROUP_ASSIGNED', 'school', p_school_id::text,
          jsonb_build_object('group_id', p_group_id));
END;
$$;

REVOKE ALL ON FUNCTION public.saas_assign_school_group(uuid,uuid) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.saas_assign_school_group(uuid,uuid) TO authenticated;
