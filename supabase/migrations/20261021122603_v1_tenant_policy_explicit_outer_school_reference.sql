-- Remote migration 20261021122603 (v1_tenant_policy_explicit_outer_school_reference)
-- Source: supabase_migrations.schema_migrations, project zgdjnaycsydohikejskk
-- Extracted verbatim for versioning (V4). Do not edit: already applied remotely.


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
   execute format('drop policy if exists v1_active_tenant_boundary on public.%I',t);
   execute format(
     'create policy v1_active_tenant_boundary on public.%1$I as restrictive for all to authenticated
      using (exists (select 1 from public.school_memberships m
                     where m.school_id = %1$I.school_id and m.user_id = (select auth.uid())
                       and m.status = ''active'' and m.effective_from <= now()
                       and (m.effective_to is null or m.effective_to > now())))
      with check (exists (select 1 from public.school_memberships m
                     where m.school_id = %1$I.school_id and m.user_id = (select auth.uid())
                       and m.status = ''active'' and m.effective_from <= now()
                       and (m.effective_to is null or m.effective_to > now())))',t);
 end loop;
end $$;
