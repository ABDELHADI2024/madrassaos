-- Remote migration 20261021123559 (v1_audited_membership_management_rpc)
-- Source: supabase_migrations.schema_migrations, project zgdjnaycsydohikejskk
-- Extracted verbatim for versioning (V4). Do not edit: already applied remotely.


create table if not exists public.school_membership_audit (
 id bigint generated always as identity primary key,
 school_id uuid not null references public.schools(id),
 target_user_id uuid not null references auth.users(id),
 changed_by uuid not null references auth.users(id),
 old_role text, old_status text,
 new_role text not null, new_status text not null,
 changed_at timestamptz not null default now()
);
alter table public.school_membership_audit enable row level security;
revoke all on public.school_membership_audit from anon,authenticated;
create or replace function public.v1_manage_school_membership(
 p_school_id uuid,
 p_user_id uuid,
 p_role text,
 p_status text default 'active',
 p_effective_from timestamptz default now(),
 p_effective_to timestamptz default null
) returns public.school_memberships
language plpgsql security definer set search_path = ''
as $fn$
declare
 actor uuid := auth.uid();
 global_admin boolean := false;
 school_admin boolean := false;
 old_row public.school_memberships;
 result_row public.school_memberships;
begin
 if actor is null then raise exception 'Authentication required' using errcode='28000'; end if;
 if p_role is null or p_role not in ('school_admin','director','staff','teacher','parent','student','finance') then
   raise exception 'Invalid school role' using errcode='22023';
 end if;
 if p_status is null or p_status not in ('active','suspended','revoked') then
   raise exception 'Invalid membership status' using errcode='22023';
 end if;
 if p_effective_from is null or (p_effective_to is not null and p_effective_to <= p_effective_from) then
   raise exception 'Invalid membership dates' using errcode='22023';
 end if;
 if not exists (select 1 from public.schools s where s.id=p_school_id and s.is_active is true) then
   raise exception 'School missing or inactive' using errcode='22023';
 end if;
 if not exists (select 1 from auth.users u where u.id=p_user_id) then
   raise exception 'User must exist in Supabase Auth' using errcode='22023';
 end if;
 select exists(select 1 from public.user_profiles up where up.user_id=actor and up.role='super_admin')
 into global_admin;
 select exists(select 1 from public.school_memberships m
   where m.user_id=actor and m.school_id=p_school_id and m.role='school_admin'
     and m.status='active' and m.effective_from <= now()
     and (m.effective_to is null or m.effective_to > now()))
 into school_admin;
 if not global_admin and not school_admin then
   raise exception 'School membership management denied' using errcode='42501';
 end if;
 if not global_admin and p_role in ('school_admin','director','finance') then
   raise exception 'Only platform admin can grant privileged roles' using errcode='42501';
 end if;
 select * into old_row from public.school_memberships
 where school_id=p_school_id and user_id=p_user_id for update;
 if found and not global_admin and old_row.role in ('school_admin','director','finance') then
   raise exception 'Cannot change privileged school membership' using errcode='42501';
 end if;
 insert into public.school_memberships
   (user_id,school_id,role,status,effective_from,effective_to)
 values (p_user_id,p_school_id,p_role,p_status,p_effective_from,p_effective_to)
 on conflict (user_id,school_id) do update set
  role=excluded.role,status=excluded.status,
  effective_from=excluded.effective_from,effective_to=excluded.effective_to
 returning * into result_row;
 insert into public.school_membership_audit
 (school_id,target_user_id,changed_by,old_role,old_status,new_role,new_status)
 values (p_school_id,p_user_id,actor,old_row.role,old_row.status,p_role,p_status);
 return result_row;
end;
$fn$;
revoke all on function public.v1_manage_school_membership(uuid,uuid,text,text,timestamptz,timestamptz) from public,anon;
grant execute on function public.v1_manage_school_membership(uuid,uuid,text,text,timestamptz,timestamptz) to authenticated;
-- Legacy user_profiles currently powers global privilege tests. Prevent browser-side self-promotion.
revoke insert,update,delete on public.user_profiles,public.profiles from anon,authenticated;
revoke delete on public.schools from anon,authenticated;
