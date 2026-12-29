-- HTML local : is_school_member a search_path vide depuis
-- 20261203040000_harden_remaining_secdef_functions.sql, mais le corps
-- lit encore user_profiles sans schéma. Toute évaluation de cette
-- fonction lève 42P01 au lieu d'un refus RLS 42501.
-- Correctif additif local. Aucune application distante.

CREATE OR REPLACE FUNCTION public.is_school_member(target_school_id uuid)
RETURNS boolean
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path TO ''
AS $$
  SELECT EXISTS (
    SELECT 1
    FROM public.user_profiles up
    WHERE up.user_id = (SELECT auth.uid())
      AND up.school_id = target_school_id
  );
$$;

REVOKE ALL ON FUNCTION public.is_school_member(uuid) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.is_school_member(uuid) TO authenticated, service_role;
