-- Preserve the lifecycle of existing schools. New schools use reviewed opening.
alter table public.schools add column opening_review_required boolean not null default false;
alter table public.schools alter column opening_review_required set default true;

create table public.school_opening_requests (
  school_id uuid primary key references public.schools(id),
  version integer not null check (version > 0),
  status text not null check (status in ('under_review','needs_more_info','approved')),
  families_open boolean not null default false
);

create table public.school_opening_versions (
  school_id uuid not null references public.school_opening_requests(school_id),
  version integer not null,
  submitted_by uuid not null,
  submitted_at timestamptz not null default now(),
  snapshot jsonb not null,
  confirmed_by uuid,
  confirmed_at timestamptz,
  decided_by uuid,
  decided_at timestamptz,
  complement jsonb,
  primary key (school_id, version)
);

alter table public.school_opening_requests enable row level security;
alter table public.school_opening_versions enable row level security;
revoke all on public.school_opening_requests, public.school_opening_versions from public, anon, authenticated;
grant select on public.school_opening_requests, public.school_opening_versions to authenticated;

create function public.school_opening_actor_can(p_school uuid, p_actor uuid, p_permission text)
returns boolean language sql stable security definer set search_path = '' as $$
  select exists (
    select 1 from public.schools s where s.id = p_school and p_actor is not null and (
      s.owner_user_id = p_actor
      or (
        exists (select 1 from public.memberships m join public.school_roles r
          on r.id=m.role_id and r.school_id=m.school_id
          where m.user_id=p_actor and m.school_id=s.id and m.status='active' and r.code='director')
        and (p_permission = 'opening.read' or exists (
          select 1 from public.delegations d
          where d.school_id=s.id and d.delegator_user_id=s.owner_user_id and d.delegate_user_id=p_actor
            and d.status='active' and now() >= d.starts_at and now() < d.ends_at
            and p_permission = any(d.granted_permissions)
        ))
      )
    )
  )
$$;

create function public.school_opening_can(p_school uuid, p_permission text)
returns boolean language sql stable security definer set search_path = '' as $$
  select public.school_opening_actor_can(p_school,auth.uid(),p_permission)
$$;

create policy opening_requests_read on public.school_opening_requests for select to authenticated
  using (public.is_platform_admin() or public.school_opening_can(school_id, 'opening.read'));
create policy opening_versions_read on public.school_opening_versions for select to authenticated
  using (public.is_platform_admin() or public.school_opening_can(school_id, 'opening.read'));

create function public.school_opening_snapshot(p_school uuid)
returns jsonb language plpgsql security definer set search_path = '' as $$
declare
  s public.schools%rowtype;
  sub public.saas_subscriptions%rowtype;
  plan public.saas_plans%rowtype;
  agreement public.saas_commercial_agreements%rowtype;
  invoice public.saas_invoices%rowtype;
  invitation uuid;
  included text[];
  options text[];
  modules text[];
  blockers text[] := '{}';
begin
  select * into s from public.schools where id=p_school;
  select * into sub from public.saas_subscriptions
    where school_id=p_school and status<>'cancelled' order by created_at desc, id desc limit 1 for share;
  select * into invoice from public.saas_invoices
    where subscription_id=sub.id order by created_at desc, id desc limit 1 for share;
  select * into plan from public.saas_plans where id=sub.plan_id for share;
  select * into agreement from public.saas_commercial_agreements where id=sub.agreement_id for share;
  select id into invitation from public.saas_owner_invitations
    where school_id=p_school and status='accepted' and accepted_user_id=s.owner_user_id
    order by accepted_at desc, id desc limit 1 for share;
  modules := array(select distinct x from unnest(coalesce(s.enabled_modules,'{}')) x order by x);
  included := case when agreement.id is null then coalesce(plan.included_modules,'{}')
    else array['M01','M02'] || agreement.included_modules end;
  options := coalesce(agreement.optional_modules,'{}');

  if invitation is null then blockers := array_append(blockers, 'OWNER_INVITATION_REQUIRED'); end if;
  if plan.id is null or not plan.is_active or sub.starts_on > current_date or sub.ends_on < current_date
    or sub.ends_on <= sub.starts_on then blockers := array_append(blockers, 'OFFER_INVALID'); end if;
  if (sub.agreement_id is not null and (agreement.id is null or agreement.status <> 'validated'
    or agreement.school_id <> s.id or agreement.plan_id <> plan.id))
    or (plan.id is not null and not plan.is_trial_plan and agreement.id is null) then
    blockers := array_append(blockers, 'AGREEMENT_INVALID');
  end if;
  if invoice.id is null or not coalesce((plan.is_trial_plan and invoice.amount_cents=0)
    or (invoice.status='paid' and invoice.paid_cents>=invoice.amount_cents), false) then
    blockers := array_append(blockers, 'OPENING_PAYMENT_REQUIRED');
  end if;
  if not (included || options) @> modules then blockers := array_append(blockers, 'MODULE_OUT_OF_PLAN'); end if;

  if exists (
    select 1 from (values
      ('M02',array['M01']), ('M03',array['M01','M02']), ('M04',array['M01']),
      ('M05',array['M01','M02']), ('M06',array['M01']), ('M07',array['M01']),
      ('M08',array['M01']), ('M09',array['M01']), ('M10',array['M01']),
      ('M11',array['M01','M02']), ('M13',array['M01']), ('M14',array['M01','M06'])
    ) deps(code, required) where code=any(modules) and not modules @> required
  ) then blockers := array_append(blockers, 'MODULE_DEPENDENCY_MISSING'); end if;

  return jsonb_build_object('owner',s.owner_user_id,'invitation',invitation,'subscription',sub.id,
    'plan',plan.id,'plan_name',plan.name,'trial',plan.is_trial_plan,'agreement',agreement.id,
    'starts_on',sub.starts_on,'ends_on',sub.ends_on,'modules',modules,'included',included,
    'options',options,'blockers',blockers);
end;
$$;

create function public.school_opening_submit(p_school uuid)
returns integer language plpgsql security definer set search_path = '' as $$
declare
  s public.schools%rowtype;
  next_version integer;
begin
  if not public.is_aal2_verified() then raise exception 'OPENING_MFA_REQUIRED'; end if;
  select * into s from public.schools where id=p_school for update;
  if not found or not public.school_opening_can(p_school,'opening.submit') then
    raise exception 'OPENING_NOT_FOUND';
  end if;
  if not s.opening_review_required or s.status <> 'draft' then raise exception 'OPENING_NOT_AVAILABLE'; end if;
  insert into public.school_opening_requests as req (school_id, version, status)
    values (p_school, 1, 'under_review')
    on conflict (school_id) do update set version=req.version+1, status='under_review'
    where req.status='needs_more_info'
    returning version into next_version;
  if next_version is null then raise exception 'OPENING_ALREADY_SUBMITTED'; end if;
  insert into public.school_opening_versions (school_id,version,submitted_by,snapshot)
    values (p_school,next_version,auth.uid(),public.school_opening_snapshot(p_school));
  return next_version;
end;
$$;

create function public.school_opening_decide(
  p_school uuid, p_version integer, p_category text default null,
  p_item text default null, p_correction text default null
)
returns text language plpgsql security definer set search_path = '' as $$
declare
  req public.school_opening_requests%rowtype;
  ver public.school_opening_versions%rowtype;
  current_snapshot jsonb;
  school_status public.school_status;
begin
  if not public.is_aal2_verified() then raise exception 'OPENING_MFA_REQUIRED'; end if;
  if auth.uid() is null or not public.is_platform_admin() then raise exception 'OPENING_NOT_FOUND'; end if;
  select status into school_status from public.schools where id=p_school for update;
  select * into req from public.school_opening_requests where school_id=p_school for update;
  if not found or req.version <> p_version then raise exception 'OPENING_VERSION_CHANGED'; end if;
  select * into strict ver from public.school_opening_versions where school_id=p_school and version=p_version;
  if req.status <> 'under_review' then return req.status; end if;
  if school_status is distinct from 'draft' then raise exception 'OPENING_NOT_AVAILABLE'; end if;
  if p_category is not null then
    if p_category not in ('Modules','Offre','Équipe de direction','Configuration','Autre')
      or coalesce(length(btrim(p_item)),0) not between 1 and 200
      or coalesce(length(btrim(p_correction)),0) not between 1 and 4000 then
      raise exception 'OPENING_COMPLEMENT_INVALID';
    end if;
    update public.school_opening_versions set decided_by=auth.uid(),decided_at=now(),
      complement=jsonb_build_object('category',p_category,'item',btrim(p_item),'correction',btrim(p_correction))
      where school_id=p_school and version=p_version;
    update public.school_opening_requests set status='needs_more_info' where school_id=p_school;
    return 'needs_more_info';
  end if;

  if not public.school_opening_actor_can(p_school,ver.submitted_by,'opening.submit')
    and not exists (select 1 from public.schools s where s.id=p_school and s.owner_user_id=ver.confirmed_by) then
    raise exception 'OPENING_SUBMITTER_AUTHORIZATION_CHANGED';
  end if;
  current_snapshot := public.school_opening_snapshot(p_school);
  if jsonb_array_length(current_snapshot->'blockers') > 0 then
    raise exception '%', current_snapshot->'blockers'->>0;
  end if;
  if (current_snapshot - 'blockers') is distinct from (ver.snapshot - 'blockers') then
    raise exception 'OPENING_SNAPSHOT_CHANGED';
  end if;
  update public.school_opening_requests set status='approved' where school_id=p_school;
  perform public.saas_transition_school_status(p_school,
    case when (current_snapshot->>'trial')::boolean then 'trial' else 'active' end::public.school_status,
    'Demande d’ouverture V' || p_version);
  update public.school_opening_versions set decided_by=auth.uid(),decided_at=now()
    where school_id=p_school and version=p_version;
  return 'approved';
end;
$$;

create function public.school_opening_review(p_school uuid)
returns jsonb language plpgsql security definer set search_path = '' as $$
declare
  s public.schools%rowtype;
  req public.school_opening_requests%rowtype;
  ver public.school_opening_versions%rowtype;
  current_snapshot jsonb;
begin
  if auth.uid() is null or not (public.is_platform_admin() or public.school_opening_can(p_school,'opening.read')) then
    raise exception 'OPENING_NOT_FOUND';
  end if;
  select * into s from public.schools where id=p_school;
  select * into req from public.school_opening_requests where school_id=p_school;
  if req.status is distinct from 'under_review' then return null; end if;
  select * into strict ver from public.school_opening_versions where school_id=p_school and version=req.version;
  current_snapshot := public.school_opening_snapshot(p_school);
  return jsonb_build_object('current',current_snapshot,
    'changed',(current_snapshot - 'blockers') is distinct from (ver.snapshot - 'blockers'),
    'owner_confirmation_required',not public.school_opening_actor_can(p_school,ver.submitted_by,'opening.submit')
      and s.owner_user_id is distinct from ver.confirmed_by,
    'can_confirm',s.owner_user_id=auth.uid(),'can_activate',s.status='draft');
end;
$$;

create function public.school_opening_confirm(p_school uuid, p_version integer)
returns void language plpgsql security definer set search_path = '' as $$
declare
  ver public.school_opening_versions%rowtype;
begin
  if not public.is_aal2_verified() then raise exception 'OPENING_MFA_REQUIRED'; end if;
  perform 1 from public.schools where id=p_school and owner_user_id=auth.uid() and status='draft' for update;
  if not found then raise exception 'OPENING_NOT_FOUND'; end if;
  select v.* into ver from public.school_opening_requests r
    join public.school_opening_versions v on v.school_id=r.school_id and v.version=r.version
    where r.school_id=p_school and r.version=p_version and r.status='under_review';
  if not found then raise exception 'OPENING_VERSION_CHANGED'; end if;
  if (public.school_opening_snapshot(p_school) - 'blockers') is distinct from (ver.snapshot - 'blockers') then
    raise exception 'OPENING_SNAPSHOT_CHANGED';
  end if;
  update public.school_opening_versions set confirmed_by=auth.uid(), confirmed_at=now()
    where school_id=p_school and version=p_version and confirmed_by is distinct from auth.uid();
end;
$$;

create function public.school_opening_guard()
returns trigger language plpgsql security definer set search_path = '' as $$
begin
  if tg_op = 'INSERT' then
    new.opening_review_required := true;
  elsif new.opening_review_required is distinct from old.opening_review_required then
    raise exception 'OPENING_POLICY_IMMUTABLE';
  end if;
  if new.opening_review_required and (new.status in ('active','trial') or new.is_active)
    and not exists (select 1 from public.school_opening_requests where school_id=new.id and status='approved') then
    raise exception 'OPENING_APPROVAL_REQUIRED';
  end if;
  return new;
end;
$$;
create trigger school_opening_guard before insert or update on public.schools
  for each row execute function public.school_opening_guard();

create function public.school_opening_enable_families(p_school uuid)
returns void language plpgsql security definer set search_path = '' as $$
begin
  if not public.is_aal2_verified() then raise exception 'OPENING_MFA_REQUIRED'; end if;
  perform 1 from public.schools where id=p_school and is_active and 'M14'=any(enabled_modules) for update;
  if not found or not public.school_opening_can(p_school,'opening.families') then
    raise exception 'FAMILY_OPENING_NOT_AVAILABLE';
  end if;
  update public.school_opening_requests set families_open=true
    where school_id=p_school and status='approved' and not families_open;
  if found then
    insert into public.audit_logs(domain,school_id,actor_user_id,action_code,entity_type,entity_id,metadata)
      values ('saas',p_school,public._saas_actor_profile_id(),'SCHOOL_FAMILIES_OPENED','school',p_school::text,'{}');
  end if;
end;
$$;

create function public.school_families_available(p_school uuid)
returns boolean language sql stable security definer set search_path = '' as $$
  select exists (select 1 from public.schools s
    left join public.school_opening_requests r on r.school_id=s.id
    where s.id=p_school and (not s.opening_review_required or
      (s.is_active and 'M14'=any(s.enabled_modules) and r.families_open)))
$$;

revoke all on function public.school_opening_can(uuid,text), public.school_opening_snapshot(uuid),
  public.school_opening_submit(uuid), public.school_opening_decide(uuid,integer,text,text,text),
  public.school_opening_guard(), public.school_opening_enable_families(uuid),
  public.school_families_available(uuid) from public, anon, authenticated;
grant execute on function public.school_opening_can(uuid,text), public.school_opening_submit(uuid),
  public.school_opening_decide(uuid,integer,text,text,text), public.school_opening_enable_families(uuid),
  public.school_families_available(uuid) to authenticated;
revoke all on function public.school_opening_actor_can(uuid,uuid,text) from public, anon, authenticated;

-- Preserve legacy identity checks and apply the opening gate to their RLS callers.
create or replace function public.is_parent_of_student(p_student_id uuid)
returns boolean language sql stable security definer set search_path = '' as $$
  select exists (
    select 1 from public.students s
    where s.id=p_student_id and public.school_families_available(s.school_id) and (
      s.parent_user_id=auth.uid() or exists (
        select 1 from public.student_guardians sg join public.guardians g on g.id=sg.guardian_id
        where sg.student_id=s.id and g.user_id=auth.uid()
      ) or exists (
        select 1 from public.guardian_relationships gr
        where gr.student_id=s.id and gr.guardian_user_id=auth.uid() and gr.is_active
      )
    )
  )
$$;

create or replace function public.is_student_self(p_student_id uuid)
returns boolean language sql stable security definer set search_path = '' as $$
  select exists (select 1 from public.students s where s.id=p_student_id and s.user_id=auth.uid()
    and public.school_families_available(s.school_id))
$$;

revoke all on function public.school_opening_review(uuid), public.school_opening_confirm(uuid,integer)
  from public, anon, authenticated;
grant execute on function public.school_opening_review(uuid), public.school_opening_confirm(uuid,integer)
  to authenticated;

do $$
begin
  if exists (select 1 from pg_policies where schemaname='public' and tablename='students'
    and policyname='students_parent_select') then
    alter policy students_parent_select on public.students
      using (parent_user_id=auth.uid() and public.school_families_available(school_id));
  end if;
end;
$$;
