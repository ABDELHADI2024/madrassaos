-- SF003-L05 (additif, expand) : groupes de contenus par rôle + refus explicites.
-- Aucune table ni colonne existante n'est supprimée ; role_permissions.effect
-- vaut 'allow' par défaut afin de préserver intégralement le comportement actuel.

alter table public.role_permissions
  add column if not exists effect text not null default 'allow'
  check (effect in ('allow', 'deny'));

create table if not exists public.role_feature_groups (
  id uuid primary key default gen_random_uuid(),
  school_id uuid not null references public.schools(id) on delete cascade,
  role_id uuid not null references public.school_roles(id) on delete cascade,
  feature_group_code text not null check (feature_group_code ~ '^[a-z0-9][a-z0-9_-]*$'),
  created_at timestamptz not null default now(),
  unique (school_id, role_id, feature_group_code)
);

alter table public.role_feature_groups enable row level security;

drop policy if exists sf003_role_feature_groups_select on public.role_feature_groups;
create policy sf003_role_feature_groups_select on public.role_feature_groups
  for select to authenticated
  using (public.is_platform_admin() or public.has_school_membership(school_id));

drop policy if exists sf003_role_feature_groups_manage on public.role_feature_groups;
create policy sf003_role_feature_groups_manage on public.role_feature_groups
  for all to authenticated
  using (public.is_platform_admin() or public.is_school_owner(school_id) or public.has_school_role(school_id, array['owner','director','school_admin']))
  with check (public.is_platform_admin() or public.is_school_owner(school_id) or public.has_school_role(school_id, array['owner','director','school_admin']));

grant select, insert, update, delete on public.role_feature_groups to authenticated;

comment on table public.role_feature_groups is 'SF003-L05: groupes de contenus (base + supplémentaires) activés par rôle d''établissement. Codes stables, libellés renommables côté vues.';
