-- Self-contained lifecycle regression for the school opening and family access gate.
-- Runs only in the disposable PostgreSQL factory; every fixture is rolled back.
\set ON_ERROR_STOP on
begin;
do $test$
<<opening_test>>
declare
  owner_id uuid := gen_random_uuid();
  admin_id uuid := gen_random_uuid();
  school_id uuid := gen_random_uuid();
  plan_id uuid := gen_random_uuid();
  sub_id uuid := gen_random_uuid();
  suffix text := replace(school_id::text,'-','');
  blocked boolean;
begin
  -- The factory snapshot contains schema but no demo identities. Create test-only
  -- actors so this script is deterministic even on an empty catalog.
  insert into auth.users (id,email,encrypted_password,email_confirmed_at,created_at,updated_at)
  values
    (owner_id,'opening-owner-'||suffix||'@example.test','x',now(),now(),now()),
    (admin_id,'opening-admin-'||suffix||'@example.test','x',now(),now(),now());
  insert into public.profiles(id,role,first_name,last_name,full_name,email)
  values
    (owner_id,'school_admin','Opening','Owner','Opening Owner','opening-owner-'||suffix||'@example.test'),
    (admin_id,'super_admin','Platform','Admin','Platform Admin','opening-admin-'||suffix||'@example.test');
  insert into public.platform_admins(user_id,role_code,is_active)
    values(admin_id,'super_admin',true);

  insert into public.schools(id,name,slug,code,status,is_active,owner_user_id,enabled_modules)
    values(school_id,'Recette ouverture','opening-'||suffix,'OP-'||suffix,'draft',false,owner_id,array['M01','M06','M14']);
  insert into public.saas_plans(id,code,name,price_cents,billing_cycle_months,included_modules,is_trial_plan,is_active)
    values(plan_id,'OP-'||suffix,'Recette ouverture',0,1,array['M01','M06','M14'],true,true);
  insert into public.saas_subscriptions(id,school_id,plan_id,starts_on,ends_on)
    values(sub_id,school_id,plan_id,current_date,current_date+30);
  insert into public.saas_invoices(school_id,subscription_id,invoice_number,period_start,period_end,amount_cents)
    values(school_id,sub_id,'OP-'||suffix,current_date,current_date+30,0);
  insert into public.saas_owner_invitations(school_id,email,first_name,last_name,status,accepted_user_id,accepted_at,expires_at)
    values(school_id,'opening-owner-'||suffix||'@example.test','Opening','Owner','accepted',owner_id,now(),now()+interval '1 day');

  perform set_config('request.jwt.claims',jsonb_build_object('sub',owner_id,'role','authenticated','aal','aal2')::text,true);
  if public.school_opening_submit(school_id)<>1 then raise exception 'V1 absent'; end if;

  perform set_config('request.jwt.claims',jsonb_build_object('sub',gen_random_uuid(),'role','authenticated','aal','aal2')::text,true);
  execute 'set local role authenticated';
  if exists (select 1 from public.school_opening_requests r where r.school_id=opening_test.school_id) then
    raise exception 'cross-school request visible';
  end if;
  if exists (select 1 from public.school_opening_versions v where v.school_id=opening_test.school_id) then
    raise exception 'cross-school version visible';
  end if;
  execute 'reset role';

  perform set_config('request.jwt.claims',jsonb_build_object('sub',owner_id,'role','authenticated','aal','aal2')::text,true);
  blocked:=false;
  begin perform public.school_opening_decide(school_id,1);
  exception when raise_exception then
    if sqlerrm<>'OPENING_NOT_FOUND' then raise; end if;
    blocked:=true;
  end;
  if not blocked then raise exception 'owner approval accepted'; end if;

  perform set_config('request.jwt.claims',jsonb_build_object('sub',admin_id,'role','authenticated','aal','aal2')::text,true);
  blocked:=false;
  begin perform public.saas_transition_school_status(school_id,'trial','direct');
  exception when raise_exception then
    if sqlerrm<>'OPENING_APPROVAL_REQUIRED' then raise; end if;
    blocked:=true;
  end;
  if not blocked then raise exception 'direct activation accepted'; end if;

  if public.school_opening_decide(school_id,1,'Modules','Périmètre','Confirmer.')<>'needs_more_info' then
    raise exception 'complement absent';
  end if;
  perform set_config('request.jwt.claims',jsonb_build_object('sub',owner_id,'role','authenticated','aal','aal2')::text,true);
  if public.school_opening_submit(school_id)<>2 then raise exception 'V2 absent'; end if;

  perform set_config('request.jwt.claims',jsonb_build_object('sub',admin_id,'role','authenticated','aal','aal2')::text,true);
  delete from public.saas_invoices i where i.subscription_id=sub_id;
  blocked:=false;
  begin perform public.school_opening_decide(school_id,2);
  exception when raise_exception then
    if sqlerrm<>'OPENING_PAYMENT_REQUIRED' then raise; end if;
    blocked:=true;
  end;
  if not blocked
    or (select status from public.school_opening_requests r where r.school_id=opening_test.school_id)<>'under_review'
    or (select status from public.schools s where s.id=opening_test.school_id)<>'draft'
  then raise exception 'state changed after rejected decision'; end if;

  insert into public.saas_invoices(school_id,subscription_id,invoice_number,period_start,period_end,amount_cents)
    values(school_id,sub_id,'OP-'||suffix,current_date,current_date+30,0);
  if public.school_opening_decide(school_id,2)<>'approved' then raise exception 'approval missing'; end if;
  if public.school_opening_decide(school_id,2)<>'approved' then raise exception 'idempotence failed'; end if;
  if (select count(*) from public.school_opening_versions v where v.school_id=opening_test.school_id)<>2 then
    raise exception 'history missing';
  end if;
  if public.school_families_available(school_id) then raise exception 'families opened prematurely'; end if;

  perform set_config('request.jwt.claims',jsonb_build_object('sub',owner_id,'role','authenticated','aal','aal2')::text,true);
  perform public.school_opening_enable_families(school_id);
  if not public.school_families_available(school_id) then raise exception 'families remain closed'; end if;
end;
$test$;
select 'SCHOOL_OPENING_PASS: V1/V2, tenant isolation, owner/admin authority, activation gate, rejected precondition, approval idempotence, separate family access' as result;
rollback;
