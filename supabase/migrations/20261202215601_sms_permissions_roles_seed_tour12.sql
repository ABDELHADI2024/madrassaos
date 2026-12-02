-- Migration: SMS permissions consolidation - tour 12
-- Applied to DEV on 2026-12-02 (supabase migration 20261202215601).
-- Roles 'staff' (46 policy references) and 'secretary' (18 policy references) were
-- referenced by RLS policies but never seeded in school_roles. They only resolved
-- through the legacy school_memberships text table. Seed them for existing schools
-- and for future schools (trigger update).

insert into public.school_roles (school_id, code, origin, route, label, is_sensitive)
select s.id, v.code, 'system', v.route, v.label, false
from public.schools s
cross join (values
  ('staff', '/school/workspace', 'Personnel administratif'),
  ('secretary', '/school/workspace', 'Secrétariat')
) as v(code, route, label)
on conflict (school_id, code) do nothing;

create or replace function public.tg_seed_default_school_roles()
returns trigger
language plpgsql
security definer
set search_path to 'public'
as $function$
begin
  insert into public.school_roles (school_id, code, origin, route, label, is_sensitive)
  values
    (new.id, 'owner', 'system', '/school/dashboard', 'Propriétaire / Fondateur', true),
    (new.id, 'director', 'system', '/school/dashboard', 'Directeur Général', true),
    (new.id, 'pedagogic_director', 'system', '/school/academics', 'Directeur Pédagogique', false),
    (new.id, 'school_admin', 'system', '/school/workspace', 'Administration & Secrétariat', false),
    (new.id, 'finance', 'system', '/school/finance', 'Direction Financière / Économat', true),
    (new.id, 'teacher', 'system', '/portal/teacher', 'Enseignant', false),
    (new.id, 'parent', 'system', '/portal/parent', 'Parent / Tuteur', false),
    (new.id, 'student', 'system', '/portal/student', 'Élève', false),
    (new.id, 'staff', 'system', '/school/workspace', 'Personnel administratif', false),
    (new.id, 'secretary', 'system', '/school/workspace', 'Secrétariat', false)
  on conflict (school_id, code) do nothing;

  return new;
end;
$function$;

insert into public.audit_logs (actor_user_id, school_id, action_code, entity_type, entity_id, metadata)
values (auth.uid(), null, 'PERMISSIONS_ROLES_SEEDED', 'school_roles', null,
        jsonb_build_object('tour', 12,
          'added_codes', jsonb_build_array('staff', 'secretary'),
          'existing_schools', (select count(*) from public.schools)));
