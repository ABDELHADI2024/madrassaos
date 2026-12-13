-- SF003-L06 (additif) : instances d'exécution des circuits métier.
-- Une instance suit les étapes de sa définition ; chaque transition est historisée
-- et notifiée via notifications_log (table existante), aucun système parallèle.

create table if not exists public.workflow_instances (
  id uuid primary key default gen_random_uuid(),
  school_id uuid not null references public.schools(id) on delete cascade,
  definition_id uuid not null references public.workflow_definitions(id) on delete cascade,
  definition_version int not null default 1,
  status text not null default 'running' check (status in ('running','completed','cancelled','blocked')),
  current_step_order int not null default 1,
  started_by uuid,
  subject text,
  context jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  completed_at timestamptz
);

create index if not exists workflow_instances_school_status_idx
  on public.workflow_instances (school_id, status, created_at desc);

alter table public.workflow_instances enable row level security;

drop policy if exists sf003_wf_instances_select on public.workflow_instances;
create policy sf003_wf_instances_select on public.workflow_instances
  for select to authenticated
  using (public.is_platform_admin() or public.has_school_membership(school_id));

drop policy if exists sf003_wf_instances_manage on public.workflow_instances;
create policy sf003_wf_instances_manage on public.workflow_instances
  for all to authenticated
  using (public.is_platform_admin() or public.is_school_owner(school_id) or public.has_school_role(school_id, array['owner','director','school_admin','secretary','admissions']))
  with check (public.is_platform_admin() or public.is_school_owner(school_id) or public.has_school_role(school_id, array['owner','director','school_admin','secretary','admissions']));

grant select, insert, update, delete on public.workflow_instances to authenticated;

comment on table public.workflow_instances is 'SF003-L06: exécutions des circuits définis dans workflow_definitions (responsables configurés par étape).';
