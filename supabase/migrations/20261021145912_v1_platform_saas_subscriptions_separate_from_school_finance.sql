-- Remote migration 20261021145912 (v1_platform_saas_subscriptions_separate_from_school_finance)
-- Source: supabase_migrations.schema_migrations, project zgdjnaycsydohikejskk
-- Extracted verbatim for versioning (V4). Do not edit: already applied remotely.


create table if not exists public.platform_plans (
 id text primary key,
 display_name text not null,
 monthly_price_mad numeric(12,2) not null check(monthly_price_mad>=0),
 currency text not null default 'MAD' check(currency='MAD'),
 is_active boolean not null default true,
 created_at timestamptz not null default now()
);
create table if not exists public.platform_subscriptions (
 id uuid primary key default gen_random_uuid(),
 school_id uuid not null references public.schools(id),
 plan_id text not null references public.platform_plans(id),
 status text not null default 'trial' check(status in ('trial','active','past_due','suspended','cancelled')),
 starts_at timestamptz not null default now(),
 ends_at timestamptz,
 created_at timestamptz not null default now(),
 check (ends_at is null or ends_at>starts_at)
);
create unique index if not exists v1_one_current_platform_subscription
 on public.platform_subscriptions(school_id) where status in ('trial','active','past_due','suspended');
create table if not exists public.platform_billing_documents (
 id uuid primary key default gen_random_uuid(),
 school_id uuid not null references public.schools(id),
 subscription_id uuid references public.platform_subscriptions(id),
 reference text not null unique,
 amount_due_mad numeric(12,2) not null check(amount_due_mad>=0),
 status text not null default 'draft' check(status in ('draft','issued','paid','void')),
 issued_on date,
 created_at timestamptz not null default now()
);
-- Platform tables are not accessible to anonymous browsers or client-side writes.
do $$
declare t text;
begin
 foreach t in array array['platform_plans','platform_subscriptions','platform_billing_documents'] loop
  execute format('alter table public.%I enable row level security',t);
  execute format('revoke all on public.%I from anon,authenticated',t);
 end loop;
end $$;
grant select on public.platform_plans,public.platform_subscriptions to authenticated;
drop policy if exists v1_plans_authenticated_read on public.platform_plans;
create policy v1_plans_authenticated_read on public.platform_plans
 for select to authenticated using (true);
drop policy if exists v1_subscription_school_read on public.platform_subscriptions;
create policy v1_subscription_school_read on public.platform_subscriptions
 for select to authenticated using (exists(
  select 1 from public.school_memberships m where m.school_id=platform_subscriptions.school_id
  and m.user_id=(select auth.uid()) and m.status='active'
  and m.effective_from<=now() and (m.effective_to is null or m.effective_to>now())
  and m.role in ('school_admin','director')
 ));
-- Billing documents deliberately have no client-side SELECT policy until invoice visibility is designed.
