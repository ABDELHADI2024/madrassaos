-- SMS-ARCH-027 / M02-001 (2026-12-16) :
-- Etend saas_create_school (signature 8 parametres de 20261215170000) avec
-- p_group_id uuid DEFAULT NULL : rattachement groupe atomique a la creation.
-- L'ancienne signature 8 parametres est supprimee (evite l'ambiguite d'appel
-- nomme). Garde platform_admin seule, audit atomique, validations conservees.
-- Statut preuve : migration versionnee localement, NON appliquee a distance
-- dans cette PR (aucune migration distante sans autorisation explicite).

DROP FUNCTION IF EXISTS public.saas_create_school(text, text, text, text, text, text, text, text);

CREATE FUNCTION public.saas_create_school(
  p_name text,
  p_code text,
  p_city text DEFAULT NULL,
  p_email text DEFAULT NULL,
  p_phone text DEFAULT NULL,
  p_address text DEFAULT NULL,
  p_country_code text DEFAULT NULL,
  p_commercial_name text DEFAULT NULL,
  p_group_id uuid DEFAULT NULL
)
RETURNS uuid LANGUAGE plpgsql SECURITY DEFINER SET search_path = '' AS $$
DECLARE
  v_code text := lower(btrim(coalesce(p_code, '')));
  v_country text := upper(btrim(coalesce(p_country_code, '')));
  v_id uuid;
BEGIN
  IF auth.uid() IS NULL OR NOT public.is_platform_admin() THEN
    RAISE EXCEPTION 'FORBIDDEN_PLATFORM_ADMIN_REQUIRED';
  END IF;
  IF p_name IS NULL OR length(btrim(p_name)) < 2 OR length(btrim(p_name)) > 120 THEN
    RAISE EXCEPTION 'SCHOOL_NAME_INVALID';
  END IF;
  IF v_code !~ '^[a-z0-9-]+$' OR length(v_code) < 2 OR length(v_code) > 40 THEN
    RAISE EXCEPTION 'SCHOOL_CODE_INVALID';
  END IF;
  IF length(coalesce(p_city, '')) > 80 OR length(coalesce(p_phone, '')) > 40
     OR length(coalesce(p_address, '')) > 200
     OR length(coalesce(p_commercial_name, '')) > 120 THEN
    RAISE EXCEPTION 'SCHOOL_FIELD_TOO_LONG';
  END IF;
  IF v_country <> '' AND v_country !~ '^[A-Z]{2}$' THEN
    RAISE EXCEPTION 'SCHOOL_COUNTRY_INVALID';
  END IF;
  IF p_email IS NOT NULL AND p_email <> '' AND p_email !~* '^[^@ ]+@[^@ ]+[.][^@ ]+$' THEN
    RAISE EXCEPTION 'SCHOOL_EMAIL_INVALID';
  END IF;
  IF p_group_id IS NOT NULL AND NOT EXISTS (SELECT 1 FROM public.school_groups WHERE id = p_group_id) THEN
    RAISE EXCEPTION 'SCHOOL_GROUP_NOT_FOUND';
  END IF;
  IF EXISTS (SELECT 1 FROM public.schools WHERE code = v_code OR slug = v_code) THEN
    RAISE EXCEPTION 'SCHOOL_CODE_ALREADY_EXISTS';
  END IF;

  BEGIN
    INSERT INTO public.schools(
      name, official_name, commercial_name, slug, code, city, address, country_code, email, phone,
      status, is_active, enabled_modules, group_id
    ) VALUES (
      btrim(p_name), btrim(p_name),
      coalesce(nullif(btrim(coalesce(p_commercial_name, '')), ''), btrim(p_name)),
      v_code, v_code,
      nullif(btrim(coalesce(p_city, '')), ''),
      nullif(btrim(coalesce(p_address, '')), ''),
      nullif(v_country, ''),
      nullif(btrim(coalesce(p_email, '')), ''),
      nullif(btrim(coalesce(p_phone, '')), ''),
      'draft', false, ARRAY['M01','M02','M03','M04'],
      p_group_id
    )
    RETURNING id INTO v_id;
  EXCEPTION WHEN unique_violation THEN
    RAISE EXCEPTION 'SCHOOL_CODE_ALREADY_EXISTS';
  END;

  INSERT INTO public.audit_logs(domain, school_id, actor_user_id, action_code, entity_type, entity_id, metadata)
  VALUES ('saas', v_id, public._saas_actor_profile_id(), 'SAAS_SCHOOL_CREATED', 'school', v_id::text,
          jsonb_build_object('code', v_code, 'status', 'draft', 'result', 'success', 'group_id', p_group_id));

  RETURN v_id;
END;
$$;

REVOKE ALL ON FUNCTION public.saas_create_school(text,text,text,text,text,text,text,text,uuid) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.saas_create_school(text,text,text,text,text,text,text,text,uuid) TO authenticated;
