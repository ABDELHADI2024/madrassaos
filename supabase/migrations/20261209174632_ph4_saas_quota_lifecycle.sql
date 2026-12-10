alter table public.saas_plans add column max_accounts integer check(max_accounts > 0);
create function public.ph4_quota_guard() returns trigger language plpgsql security definer set search_path='' as $$
declare lim integer; used bigint; sub_status text;
begin
 if new.school_id is null then return new; end if;
 if tg_table_name='students' then
 if not coalesce(new.is_active,false) then return new; end if;
 if tg_op='UPDATE' then if old.school_id=new.school_id and old.is_active then return new; end if; end if;
 else
 if new.status<>'active' then return new; end if;
 if tg_op='UPDATE' then if old.school_id=new.school_id and old.user_id=new.user_id and old.status='active' then return new; end if; end if;
 end if;
 perform pg_catalog.pg_advisory_xact_lock(pg_catalog.hashtextextended(new.school_id::text,401));
 select case when tg_table_name='students' then p.max_students else p.max_accounts end,s.status::text into lim,sub_status from public.saas_subscriptions s join public.saas_plans p on p.id=s.plan_id where s.school_id=new.school_id and s.status<>'cancelled' and current_date between s.starts_on and s.ends_on order by s.created_at desc,s.id desc limit 1;
 if not found then return new; end if;
 if sub_status not in ('active','trial') then raise exception 'PH4_SUBSCRIPTION_INACTIVE'; end if;
 if lim is null then return new; end if;
 if tg_table_name='students' then select count(*) into used from public.students where school_id=new.school_id and is_active and id<>new.id;
 else
 if exists(select 1 from public.memberships where school_id=new.school_id and user_id=new.user_id and status='active' and id<>new.id) then return new; end if;
 select count(distinct user_id) into used from public.memberships where school_id=new.school_id and status='active' and id<>new.id;
 end if;
 if used>=lim then raise exception 'PH4_QUOTA_EXCEEDED'; end if;
 return new;
end $$;
revoke all on function public.ph4_quota_guard() from public,anon,authenticated;
create trigger ph4_students_quota before insert or update of school_id,is_active on public.students for each row execute function public.ph4_quota_guard();
create trigger ph4_memberships_quota before insert or update of school_id,user_id,status on public.memberships for each row execute function public.ph4_quota_guard();
create function public.ph4_saas_renew(p_subscription uuid,p_agreement uuid) returns jsonb language plpgsql security invoker set search_path='' as $$
declare s public.saas_subscriptions%rowtype; a public.saas_commercial_agreements%rowtype;
begin
 if auth.uid() is null or not coalesce(public.is_platform_admin(),false) then raise exception 'FORBIDDEN'; end if;
 select * into strict s from public.saas_subscriptions where id=p_subscription;
 perform pg_catalog.pg_advisory_xact_lock(pg_catalog.hashtextextended(s.school_id::text,401));
 select * into strict a from public.saas_commercial_agreements where id=p_agreement;
 if s.status='cancelled' or s.currency_code<>'MAD' or a.currency_code<>'MAD' or a.school_id is distinct from s.school_id or a.plan_id<>s.plan_id or a.starts_on<>s.ends_on+1 or a.status<>'validated' or exists(select 1 from public.saas_subscriptions where school_id=s.school_id and status<>'cancelled' and ends_on>s.ends_on) then raise exception 'INVALID_RENEWAL'; end if;
 return public.saas_create_subscription_with_invoice(s.school_id,s.plan_id,a.starts_on,a.ends_on,a.id,'MAD');
end $$;
create function public.ph4_saas_suspend_overdue(p_subscription uuid) returns jsonb language plpgsql security invoker set search_path='' as $$
declare s public.saas_subscriptions%rowtype;
begin
 if auth.uid() is null or not coalesce(public.is_platform_admin(),false) then raise exception 'FORBIDDEN'; end if;
 select * into strict s from public.saas_subscriptions where id=p_subscription;
 if s.status='cancelled' or not exists(select 1 from public.saas_invoices where subscription_id=s.id and school_id=s.school_id and currency_code='MAD' and status in ('issued','partial','overdue') and paid_cents<amount_cents and period_end<current_date) then raise exception 'NO_OVERDUE_INVOICE'; end if;
 return public.saas_transition_school_status(s.school_id,'suspended','PH4 overdue invoice');
end $$;
revoke all on function public.ph4_saas_renew(uuid,uuid),public.ph4_saas_suspend_overdue(uuid) from public,anon;
grant execute on function public.ph4_saas_renew(uuid,uuid),public.ph4_saas_suspend_overdue(uuid) to authenticated;
