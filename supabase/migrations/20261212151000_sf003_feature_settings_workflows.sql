-- SF003-L04/L06 (additif, expand) : activation par fonctionnalité + définitions de circuits versionnées.
-- Aucune suppression ; la désactivation d'une fonctionnalité ne supprime jamais les données.

create table if not exists public.school_feature_settings (
  id uuid primary key default gen_random_uuid(),
  school_id uuid not null references public.schools(id) on delete cascade,
  feature_id text not null,
  enabled boolean not null default true,
  updated_by uuid,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (school_id, feature_id)
);

alter table public.school_feature_settings enable row level security;

drop policy if exists sf003_feature_settings_select on public.school_feature_settings;
create policy sf003_feature_settings_select on public.school_feature_settings
  for select to authenticated
  using (public.is_platform_admin() or public.has_school_membership(school_id));

drop policy if exists sf003_feature_settings_manage on public.school_feature_settings;
create policy sf003_feature_settings_manage on public.school_feature_settings
  for all to authenticated
  using (public.is_platform_admin() or public.is_school_owner(school_id) or public.has_school_role(school_id, array['owner','director','school_admin']))
  with check (public.is_platform_admin() or public.is_school_owner(school_id) or public.has_school_role(school_id, array['owner','director','school_admin']));

grant select, insert, update, delete on public.school_feature_settings to authenticated;

create table if not exists public.workflow_definitions (
  id uuid primary key default gen_random_uuid(),
  school_id uuid not null references public.schools(id) on delete cascade,
  code text not null,
  label text not null,
  version int not null default 1,
  trigger_type text not null default 'manual',
  is_active boolean not null default true,
  config jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (school_id, code, version)
);

create table if not exists public.workflow_steps (
  id uuid primary key default gen_random_uuid(),
  definition_id uuid not null references public.workflow_definitions(id) on delete cascade,
  step_order int not null,
  label text not null,
  executor_role_id uuid references public.school_roles(id) on delete set null,
  executor_user_id uuid,
  controller_role_id uuid references public.school_roles(id) on delete set null,
  validator_role_id uuid references public.school_roles(id) on delete set null,
  substitute_user_id uuid,
  delay_hours int,
  notify_channels text[] not null default '{}',
  created_at timestamptz not null default now(),
  unique (definition_id, step_order)
);

alter table public.workflow_definitions enable row level security;
alter table public.workflow_steps enable row level security;

drop policy if exists sf003_workflow_defs_select on public.workflow_definitions;
create policy sf003_workflow_defs_select on public.workflow_definitions
  for select to authenticated
  using (public.is_platform_admin() or public.has_school_membership(school_id));
drop policy if exists sf003_workflow_defs_manage on public.workflow_definitions;
create policy sf003_workflow_defs_manage on public.workflow_definitions
  for all to authenticated
  using (public.is_platform_admin() or public.is_school_owner(school_id) or public.has_school_role(school_id, array['owner','director','school_admin']))
  with check (public.is_platform_admin() or public.is_school_owner(school_id) or public.has_school_role(school_id, array['owner','director','school_admin']));

drop policy if exists sf003_workflow_steps_select on public.workflow_steps;
create policy sf003_workflow_steps_select on public.workflow_steps
  for select to authenticated
  using (exists (select 1 from public.workflow_definitions d where d.id = definition_id and (public.is_platform_admin() or public.has_school_membership(d.school_id))));
drop policy if exists sf003_workflow_steps_manage on public.workflow_steps;
create policy sf003_workflow_steps_manage on public.workflow_steps
  for all to authenticated
  using (exists (select 1 from public.workflow_definitions d where d.id = definition_id and (public.is_platform_admin() or public.is_school_owner(d.school_id) or public.has_school_role(d.school_id, array['owner','director','school_admin']))))
  with check (exists (select 1 from public.workflow_definitions d where d.id = definition_id and (public.is_platform_admin() or public.is_school_owner(d.school_id) or public.has_school_role(d.school_id, array['owner','director','school_admin']))));

grant select, insert, update, delete on public.workflow_definitions, public.workflow_steps to authenticated;

comment on table public.school_feature_settings is 'SF003-L04: activation par fonctionnalité (325 entrées du catalogue), par école. enabled=false masque l''interface et bloque les actions, sans supprimer les données.';
comment on table public.workflow_definitions is 'SF003-L06: définitions versionnées des 20 circuits métier (modèles par défaut, responsables configurables par école).';
