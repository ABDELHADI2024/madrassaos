-- Remote migration 20261022172853 (v2_platform_superadmin_management)
-- Source: supabase_migrations.schema_migrations, project zgdjnaycsydohikejskk
-- Extracted verbatim for versioning (V4). Do not edit: already applied remotely.


create table if not exists public.v2_platform_audit (
 id uuid primary key default gen_random_uuid(),
 actor_id uuid not null references auth.users(id),
 action text not null,
 target_type text not null,
 target_id text,
 details jsonb not null default '{}'::jsonb,
 created_at timestamptz not null default now()
);
alter table public.v2_platform_audit enable row level security;
revoke all on public.v2_platform_audit from public,anon,authenticated;
revoke insert,update,delete on public.modules from anon,authenticated;
revoke all on public.modules from anon;
grant select on public.modules to authenticated;

create or replace function public.v2_platform_snapshot()
returns jsonb language plpgsql security definer set search_path='' as $$
begin
 if auth.uid() is null or not public.is_super_admin() then raise exception 'Super Admin required' using errcode='42501';end if;
 return jsonb_build_object(
  'schools',coalesce((select jsonb_agg(to_jsonb(x) order by x.created_at desc) from public.schools x),'[]'::jsonb),
  'modules',coalesce((select jsonb_agg(to_jsonb(x) order by x.pillar,x.name) from public.modules x),'[]'::jsonb),
  'links',coalesce((select jsonb_agg(to_jsonb(x)) from public.school_modules x),'[]'::jsonb),
  'plans',coalesce((select jsonb_agg(to_jsonb(x) order by x.created_at desc) from public.platform_plans x),'[]'::jsonb),
  'subscriptions',coalesce((select jsonb_agg(to_jsonb(x) order by x.created_at desc) from public.platform_subscriptions x),'[]'::jsonb),
  'billing',coalesce((select jsonb_agg(to_jsonb(x) order by x.created_at desc) from public.platform_billing_documents x),'[]'::jsonb),
  'users',coalesce((select jsonb_agg(jsonb_build_object('user_id',u.id,'email',u.email,'created_at',u.created_at,'last_sign_in_at',u.last_sign_in_at,'full_name',p.full_name,'global_role',p.role) order by u.created_at desc)
    from auth.users u left join public.user_profiles p on p.user_id=u.id),'[]'::jsonb),
  'memberships',coalesce((select jsonb_agg(to_jsonb(x) order by x.created_at desc) from public.school_memberships x),'[]'::jsonb),
  'activity',coalesce((select jsonb_agg(to_jsonb(a) order by a.created_at desc) from (select * from public.v2_platform_audit order by created_at desc limit 150) a),'[]'::jsonb),
  'school_audit',coalesce((select jsonb_agg(jsonb_build_object('school_id',a.school_id,'action',a.action,'actor_id',a.actor_id,'created_at',a.created_at) order by a.created_at desc) from (select * from public.v1_platform_school_audit order by created_at desc limit 100) a),'[]'::jsonb)
 );
end $$;
revoke all on function public.v2_platform_snapshot() from public,anon;
grant execute on function public.v2_platform_snapshot() to authenticated;

create or replace function public.v2_platform_execute(p_action text,p_payload jsonb)
returns jsonb language plpgsql security definer set search_path='' as $$
declare
 v_actor uuid:=auth.uid(); v_id uuid;v_school uuid;v_module text;v_plan text;v_status text;
 v_result jsonb;v_target text;v_before jsonb;v_name text;v_amount numeric;v_user uuid;
begin
 if v_actor is null or not public.is_super_admin() then raise exception 'Super Admin required' using errcode='42501';end if;
 if p_payload is null or jsonb_typeof(p_payload)<>'object' then raise exception 'Invalid payload' using errcode='22023';end if;
 if p_action='module_set' then
   v_school:=(p_payload->>'school_id')::uuid;v_module:=p_payload->>'module_id';
   if not exists(select 1 from public.schools where id=v_school) then raise exception 'School not found';end if;
   if not exists(select 1 from public.modules where id=v_module) then raise exception 'Module not found';end if;
   if jsonb_typeof(p_payload->'enabled')<>'boolean' then raise exception 'Enabled must be boolean';end if;
   if (p_payload->>'enabled')::boolean=false and exists(select 1 from public.modules where id=v_module and is_core=true) then
     raise exception 'Core module cannot be disabled';
   end if;
   insert into public.school_modules(school_id,module_id,is_enabled,activated_at)
   values(v_school,v_module,(p_payload->>'enabled')::boolean,case when (p_payload->>'enabled')::boolean then now() else null end)
   on conflict(school_id,module_id) do update set is_enabled=excluded.is_enabled,
     activated_at=case when excluded.is_enabled then coalesce(public.school_modules.activated_at,now()) else null end
   returning to_jsonb(public.school_modules.*) into v_result;
   v_target:=v_school::text||':'||v_module;
 elsif p_action='module_save' then
   v_module:=lower(btrim(p_payload->>'id'));v_name:=btrim(p_payload->>'name');
   if v_module !~ '^[a-z][a-z0-9_]{1,49}$' or length(v_name)<3 or length(v_name)>100 then raise exception 'Invalid module ID or name';end if;
   select to_jsonb(x) into v_before from public.modules x where x.id=v_module;
   if v_before is not null and (v_before->>'is_core')::boolean <> coalesce((p_payload->>'is_core')::boolean,false) then raise exception 'Core classification cannot be changed';end if;
   insert into public.modules(id,name,description,is_core,pillar)
   values(v_module,v_name,nullif(btrim(p_payload->>'description'),''),coalesce((p_payload->>'is_core')::boolean,false),nullif(btrim(p_payload->>'pillar'),''))
   on conflict(id) do update set name=excluded.name,description=excluded.description,pillar=excluded.pillar
   returning to_jsonb(public.modules.*) into v_result;
   v_target:=v_module;
 elsif p_action='plan_save' then
   v_plan:=lower(btrim(p_payload->>'id'));v_name:=btrim(p_payload->>'display_name');
   if v_plan !~ '^[a-z][a-z0-9_-]{1,49}$' or length(v_name)<3 or length(v_name)>100 then raise exception 'Invalid plan ID or name';end if;
   v_amount:=(p_payload->>'monthly_price_mad')::numeric;
   if v_amount<0 or v_amount>10000000 or scale(v_amount)>2 then raise exception 'Invalid price';end if;
   select to_jsonb(x) into v_before from public.platform_plans x where x.id=v_plan;
   insert into public.platform_plans(id,display_name,monthly_price_mad,currency,is_active)
   values(v_plan,v_name,v_amount,'MAD',coalesce((p_payload->>'is_active')::boolean,true))
   on conflict(id) do update set display_name=excluded.display_name,monthly_price_mad=excluded.monthly_price_mad,is_active=excluded.is_active
   returning to_jsonb(public.platform_plans.*) into v_result;
   v_target:=v_plan;
 elsif p_action='subscription_save' then
   v_school:=(p_payload->>'school_id')::uuid;v_plan:=p_payload->>'plan_id';
   v_status:=p_payload->>'status';
   if v_status not in ('trial','active','past_due','suspended','cancelled') then raise exception 'Invalid subscription status';end if;
   if not exists(select 1 from public.schools where id=v_school) then raise exception 'School not found';end if;
   if not exists(select 1 from public.platform_plans where id=v_plan) then raise exception 'Plan not found';end if;
   if nullif(p_payload->>'id','') is not null then
     v_id:=(p_payload->>'id')::uuid;
     select to_jsonb(x) into v_before from public.platform_subscriptions x where x.id=v_id and x.school_id=v_school for update;
     if v_before is null then raise exception 'Subscription not found for school';end if;
     update public.platform_subscriptions set plan_id=v_plan,status=v_status,
       starts_at=coalesce((p_payload->>'starts_at')::timestamptz,starts_at),
       ends_at=(p_payload->>'ends_at')::timestamptz
     where id=v_id returning to_jsonb(public.platform_subscriptions.*) into v_result;
   else
     insert into public.platform_subscriptions(school_id,plan_id,status,starts_at,ends_at)
     values(v_school,v_plan,v_status,coalesce((p_payload->>'starts_at')::timestamptz,now()),(p_payload->>'ends_at')::timestamptz)
     returning to_jsonb(public.platform_subscriptions.*) into v_result;
   end if;
   v_target:=v_result->>'id';
 elsif p_action='membership_save' then
   v_school:=(p_payload->>'school_id')::uuid;v_user:=(p_payload->>'user_id')::uuid;
   v_result:=to_jsonb(public.v1_manage_school_membership(v_school,v_user,p_payload->>'role',coalesce(p_payload->>'status','active'),now(),null));
   v_target:=v_user::text||':'||v_school::text;
 elsif p_action='billing_create' then
   v_school:=(p_payload->>'school_id')::uuid;
   v_amount:=(p_payload->>'amount_due_mad')::numeric;
   if v_amount<0 or v_amount>10000000 or scale(v_amount)>2 then raise exception 'Invalid billing amount';end if;
   v_name:=btrim(p_payload->>'reference');
   if length(v_name)<3 or length(v_name)>100 then raise exception 'Invalid reference';end if;
   v_id:=(p_payload->>'subscription_id')::uuid;
   if not exists(select 1 from public.platform_subscriptions where id=v_id and school_id=v_school) then raise exception 'Subscription does not belong to school';end if;
   insert into public.platform_billing_documents(school_id,subscription_id,reference,amount_due_mad,status,issued_on)
   values(v_school,v_id,v_name,v_amount,'issued',coalesce((p_payload->>'issued_on')::date,current_date))
   returning to_jsonb(public.platform_billing_documents.*) into v_result;
   v_target:=v_result->>'id';
 else
   raise exception 'Unsupported platform action' using errcode='22023';
 end if;
 insert into public.v2_platform_audit(actor_id,action,target_type,target_id,details)
 values(v_actor,p_action,split_part(p_action,'_',1),v_target,jsonb_build_object('before',v_before,'after',v_result));
 return v_result;
end $$;
revoke all on function public.v2_platform_execute(text,jsonb) from public,anon;
grant execute on function public.v2_platform_execute(text,jsonb) to authenticated;
