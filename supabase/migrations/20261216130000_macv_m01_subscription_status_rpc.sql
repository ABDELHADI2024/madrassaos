-- M01 (MACV) : transitions d'abonnement SaaS par RPC controlee.
-- Contexte : authenticated n'a que SELECT sur saas_subscriptions (aucun grant
-- UPDATE), donc un UPDATE PostgREST depuis une Server Action echoue (42501).
-- Ce RPC SECURITY DEFINER verifie is_platform_admin(), applique les regles de
-- transition et journalise via l'action appelante (audit applicatif unique).

create or replace function public.saas_update_subscription_status(
  p_subscription_id uuid,
  p_next_status text
)
returns void
language plpgsql
security definer
set search_path to ''
as $$
declare
  v_sub public.saas_subscriptions%rowtype;
  v_is_trial boolean;
begin
  if auth.uid() is null or not public.is_platform_admin() then
    raise exception 'FORBIDDEN_PLATFORM_ADMIN_REQUIRED';
  end if;

  if p_next_status not in ('trial', 'active', 'suspended', 'cancelled') then
    raise exception 'SUBSCRIPTION_STATUS_INVALID';
  end if;

  select * into v_sub
  from public.saas_subscriptions
  where id = p_subscription_id
  for update;

  if not found then
    raise exception 'SUBSCRIPTION_NOT_FOUND';
  end if;

  if v_sub.status = 'cancelled' then
    raise exception 'SUBSCRIPTION_CANCELLED_TERMINAL';
  end if;

  -- Transitions autorisees (aucune suspension automatique : decision explicite uniquement)
  if p_next_status = 'suspended' and v_sub.status not in ('active', 'trial') then
    raise exception 'SUBSCRIPTION_SUSPEND_NOT_ALLOWED';
  end if;

  if p_next_status in ('active', 'trial') then
    if v_sub.status <> 'suspended' then
      raise exception 'SUBSCRIPTION_REACTIVATE_NOT_ALLOWED';
    end if;
    if v_sub.ends_on is null or v_sub.ends_on < current_date or v_sub.ends_on <= v_sub.starts_on then
      raise exception 'SUBSCRIPTION_EXPIRED';
    end if;
    select coalesce(p.is_trial_plan, false) into v_is_trial
    from public.saas_plans p
    where p.id = v_sub.plan_id;
    if v_is_trial and p_next_status <> 'trial' then
      raise exception 'SUBSCRIPTION_REACTIVATE_TRIAL_PLAN';
    end if;
    if not coalesce(v_is_trial, false) and p_next_status <> 'active' then
      raise exception 'SUBSCRIPTION_REACTIVATE_PAID_PLAN';
    end if;
  end if;

  update public.saas_subscriptions
  set status = p_next_status::public.subscription_status
  where id = p_subscription_id;
end;
$$;

revoke execute on function public.saas_update_subscription_status(uuid, text) from public;
grant execute on function public.saas_update_subscription_status(uuid, text) to authenticated;
