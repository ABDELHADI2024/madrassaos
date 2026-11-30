-- Remote migration 20261021122549 (v1_tenant_rls_boundary_and_client_write_guards)
-- Source: supabase_migrations.schema_migrations, project zgdjnaycsydohikejskk
-- Extracted verbatim for versioning (V4). Do not edit: already applied remotely.


-- Tenant isolation guard applied on every school-owned business table.
-- Old permissive policies are intersected, not relied upon.
do $$
declare t text;
begin
 foreach t in array array[
  'announcement_targets','announcements','attendance','bus_assignments',
  'bus_lines','bus_stops','canteen_attendance','canteen_plans',
  'class_subjects','classes','evaluations','fee_class_prices','fee_types',
  'grades','invoices','notifications_log','payments','rooms','school_modules',
  'student_canteen_subscriptions','students','subjects','teachers',
  'timetable_slots','user_modules'
 ] loop
   execute format('alter table public.%I enable row level security',t);
   execute format('drop policy if exists v1_active_tenant_boundary on public.%I',t);
   execute format(
     'create policy v1_active_tenant_boundary on public.%I as restrictive for all to authenticated
      using (exists (select 1 from public.school_memberships m
                     where m.school_id = school_id and m.user_id = (select auth.uid())
                       and m.status = ''active'' and m.effective_from <= now()
                       and (m.effective_to is null or m.effective_to > now())))
      with check (exists (select 1 from public.school_memberships m
                     where m.school_id = school_id and m.user_id = (select auth.uid())
                       and m.status = ''active'' and m.effective_from <= now()
                       and (m.effective_to is null or m.effective_to > now())))',t);
   execute format('revoke all on public.%I from anon',t);
 end loop;
end $$;
-- Membership is not client-writable; school plans are SaaS-controlled.
revoke insert,update,delete on public.school_modules, public.school_memberships from authenticated;
-- Client-side immutable posted payments: use a checked server operation later.
revoke update,delete on public.payments from authenticated;
-- Remove publicly callable security-definer debug endpoint.
revoke execute on function public.debug_rls_context() from public,anon,authenticated;
