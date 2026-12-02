-- Tour 13 - Phase 2 consolidation des permissions (axe 06)
-- Migrer les 14 policies qui lisaient school_memberships directement
-- vers le moteur v4 (v4_has_role / v4_is_member), sans changer les jeux de rôles.
-- Appliquée en DEV : version 20261202220503.

-- academic_years -----------------------------------------------------------
drop policy if exists "v1_membership_read" on public.academic_years;
create policy "v1_membership_read" on public.academic_years
  for select to authenticated
  using (public.v4_has_role(school_id, array['school_admin','director','staff','finance']));

-- fee_class_prices ---------------------------------------------------------
drop policy if exists "v1_finance_role_boundary" on public.fee_class_prices;
create policy "v1_finance_role_boundary" on public.fee_class_prices
  for all to authenticated
  using (public.v4_has_role(school_id, array['finance','school_admin','director']))
  with check (public.v4_has_role(school_id, array['finance','school_admin','director']));

drop policy if exists "v1_finance_staff_select" on public.fee_class_prices;
create policy "v1_finance_staff_select" on public.fee_class_prices
  for select to authenticated
  using (public.v4_has_role(school_id, array['finance','school_admin','director']));

-- fee_types ----------------------------------------------------------------
drop policy if exists "v1_finance_role_boundary" on public.fee_types;
create policy "v1_finance_role_boundary" on public.fee_types
  for all to authenticated
  using (public.v4_has_role(school_id, array['finance','school_admin','director']))
  with check (public.v4_has_role(school_id, array['finance','school_admin','director']));

drop policy if exists "v1_finance_staff_select" on public.fee_types;
create policy "v1_finance_staff_select" on public.fee_types
  for select to authenticated
  using (public.v4_has_role(school_id, array['finance','school_admin','director']));

-- guardian_relationships ---------------------------------------------------
drop policy if exists "v1_guardians_own_relationships" on public.guardian_relationships;
create policy "v1_guardians_own_relationships" on public.guardian_relationships
  for select to authenticated
  using (guardian_user_id = auth.uid() and is_active and public.v4_is_member(school_id));

-- invoices -----------------------------------------------------------------
drop policy if exists "v1_finance_role_boundary" on public.invoices;
create policy "v1_finance_role_boundary" on public.invoices
  for all to authenticated
  using (public.v4_has_role(school_id, array['finance','school_admin','director']))
  with check (public.v4_has_role(school_id, array['finance','school_admin','director']));

drop policy if exists "v1_finance_staff_select" on public.invoices;
create policy "v1_finance_staff_select" on public.invoices
  for select to authenticated
  using (public.v4_has_role(school_id, array['finance','school_admin','director']));

-- payments -----------------------------------------------------------------
drop policy if exists "v1_finance_role_boundary" on public.payments;
create policy "v1_finance_role_boundary" on public.payments
  for all to authenticated
  using (public.v4_has_role(school_id, array['finance','school_admin','director']))
  with check (public.v4_has_role(school_id, array['finance','school_admin','director']));

drop policy if exists "v1_finance_staff_select" on public.payments;
create policy "v1_finance_staff_select" on public.payments
  for select to authenticated
  using (public.v4_has_role(school_id, array['finance','school_admin','director']));

-- platform_subscriptions ---------------------------------------------------
drop policy if exists "v1_subscription_school_read" on public.platform_subscriptions;
create policy "v1_subscription_school_read" on public.platform_subscriptions
  for select to authenticated
  using (public.v4_has_role(school_id, array['school_admin','director']));

-- profiles -----------------------------------------------------------------
drop policy if exists "v1_profiles_authorized_select" on public.profiles;
create policy "v1_profiles_authorized_select" on public.profiles
  for select to authenticated
  using (id = auth.uid() or is_super_admin() or public.v4_has_role(school_id, array['school_admin','director']));

-- schools ------------------------------------------------------------------
drop policy if exists "v1_schools_authorized_select" on public.schools;
create policy "v1_schools_authorized_select" on public.schools
  for select to authenticated
  using (is_super_admin() or public.v4_is_member(id));

-- v1_grade_revisions -------------------------------------------------------
drop policy if exists "v1_revision_school_management_read" on public.v1_grade_revisions;
create policy "v1_revision_school_management_read" on public.v1_grade_revisions
  for select to authenticated
  using (public.v4_has_role(school_id, array['director','school_admin']));

-- Trace d'audit
insert into public.platform_audit_log (action, details)
values ('PERMISSIONS_POLICIES_MIGRATED', jsonb_build_object(
  'tour', 13,
  'policies_migrated', 14,
  'engine', 'v4_has_role / v4_is_member'
)) where exists (select 1 from information_schema.tables where table_schema='public' and table_name='platform_audit_log');
