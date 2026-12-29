-- HTML local : après 20261203040000, is_school_admin et is_staff_member
-- ont search_path vide mais lisent encore user_profiles sans schéma.
-- L'évaluation de ces fonctions lève 42P01 au lieu d'un refus RLS.
-- Correctif additif local. Aucune application distante.
-- 20261229160000 reste le correctif is_school_member déjà versionné.

CREATE OR REPLACE FUNCTION public.is_school_admin(target_school_id uuid)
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
      AND up.role = 'school_admin'
      AND up.school_id = target_school_id
  );
$$;

CREATE OR REPLACE FUNCTION public.is_staff_member()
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
      AND up.role IN ('school_admin', 'director', 'staff', 'teacher')
  );
$$;

REVOKE ALL ON FUNCTION public.is_school_admin(uuid) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.is_school_admin(uuid) TO authenticated, service_role;
REVOKE ALL ON FUNCTION public.is_staff_member() FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.is_staff_member() TO authenticated, service_role;
