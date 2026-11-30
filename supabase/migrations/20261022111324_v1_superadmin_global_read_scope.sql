-- Remote migration 20261022111324 (v1_superadmin_global_read_scope)
-- Source: supabase_migrations.schema_migrations, project zgdjnaycsydohikejskk
-- Extracted verbatim for versioning (V4). Do not edit: already applied remotely.


drop policy if exists v1_platform_superadmin_read on public.platform_subscriptions;
create policy v1_platform_superadmin_read on public.platform_subscriptions
for select to authenticated using ((select public.is_super_admin()));
drop policy if exists v1_superadmin_school_modules_boundary on public.school_modules;
-- Replace restrictive scope with a scope that also accepts platform administrators.
drop policy if exists v1_active_tenant_boundary on public.school_modules;
create policy v1_active_tenant_boundary on public.school_modules as restrictive for all
to authenticated using (
 (select public.is_super_admin()) or exists (
 select 1 from public.school_memberships m
 where m.school_id=school_modules.school_id and m.user_id=(select auth.uid())
 and m.status='active' and m.effective_from<=now()
 and (m.effective_to is null or m.effective_to>now())))
with check (
 (select public.is_super_admin()) or exists (
 select 1 from public.school_memberships m
 where m.school_id=school_modules.school_id and m.user_id=(select auth.uid())
 and m.status='active' and m.effective_from<=now()
 and (m.effective_to is null or m.effective_to>now())));
drop policy if exists v1_platform_superadmin_plans_read on public.platform_plans;
create policy v1_platform_superadmin_plans_read on public.platform_plans
for select to authenticated using ((select public.is_super_admin()));
