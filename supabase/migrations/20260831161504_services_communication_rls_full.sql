-- Remote migration 20260831161504 (services_communication_rls_full)
-- Source: supabase_migrations.schema_migrations, project zgdjnaycsydohikejskk
-- Extracted verbatim for versioning (V4). Do not edit: already applied remotely.

alter table public.canteen_plans enable row level security;
alter table public.student_canteen_subscriptions enable row level security;
alter table public.canteen_attendance enable row level security;
alter table public.bus_lines enable row level security;
alter table public.bus_stops enable row level security;
alter table public.bus_assignments enable row level security;
alter table public.announcements enable row level security;
alter table public.announcement_targets enable row level security;
alter table public.notifications_log enable row level security;

create policy "cplans read" on public.canteen_plans for select to authenticated using (public.is_super_admin() or public.is_school_member(school_id));
create policy "cplans write" on public.canteen_plans for all to authenticated using (public.is_super_admin() or (public.is_school_member(school_id) and public.is_staff_member())) with check (public.is_super_admin() or (public.is_school_member(school_id) and public.is_staff_member()));

create policy "subs read" on public.student_canteen_subscriptions for select to authenticated using (public.is_super_admin() or public.is_school_member(school_id) or exists (select 1 from public.students s where s.id = student_canteen_subscriptions.student_id and s.parent_user_id = auth.uid()));
create policy "subs write" on public.student_canteen_subscriptions for all to authenticated using (public.is_super_admin() or (public.is_school_member(school_id) and public.is_staff_member())) with check (public.is_super_admin() or (public.is_school_member(school_id) and public.is_staff_member()));

create policy "catt read" on public.canteen_attendance for select to authenticated using (public.is_super_admin() or public.is_school_member(school_id) or exists (select 1 from public.students s where s.id = canteen_attendance.student_id and s.parent_user_id = auth.uid()));
create policy "catt write" on public.canteen_attendance for all to authenticated using (public.is_super_admin() or (public.is_school_member(school_id) and public.is_staff_member())) with check (public.is_super_admin() or (public.is_school_member(school_id) and public.is_staff_member()));

create policy "blines read" on public.bus_lines for select to authenticated using (public.is_super_admin() or public.is_school_member(school_id));
create policy "blines write" on public.bus_lines for all to authenticated using (public.is_super_admin() or (public.is_school_member(school_id) and public.is_staff_member())) with check (public.is_super_admin() or (public.is_school_member(school_id) and public.is_staff_member()));

create policy "bstops read" on public.bus_stops for select to authenticated using (public.is_super_admin() or public.is_school_member(school_id));
create policy "bstops write" on public.bus_stops for all to authenticated using (public.is_super_admin() or (public.is_school_member(school_id) and public.is_staff_member())) with check (public.is_super_admin() or (public.is_school_member(school_id) and public.is_staff_member()));

create policy "bassign read" on public.bus_assignments for select to authenticated using (public.is_super_admin() or public.is_school_member(school_id) or exists (select 1 from public.students s where s.id = bus_assignments.student_id and s.parent_user_id = auth.uid()));
create policy "bassign write" on public.bus_assignments for all to authenticated using (public.is_super_admin() or (public.is_school_member(school_id) and public.is_staff_member())) with check (public.is_super_admin() or (public.is_school_member(school_id) and public.is_staff_member()));

create policy "anno read" on public.announcements for select to authenticated using (public.is_super_admin() or public.is_school_member(school_id) or (target = 'all' and exists (select 1 from public.students s where s.school_id = announcements.school_id and s.parent_user_id = auth.uid())) or exists (select 1 from public.announcement_targets at2 join public.classes c on c.id = at2.class_id join public.students s on s.class_id = c.id where at2.announcement_id = announcements.id and s.parent_user_id = auth.uid()));
create policy "anno write" on public.announcements for all to authenticated using (public.is_super_admin() or (public.is_school_member(school_id) and public.is_staff_member())) with check (public.is_super_admin() or (public.is_school_member(school_id) and public.is_staff_member()));

create policy "atargets read" on public.announcement_targets for select to authenticated using (public.is_super_admin() or exists (select 1 from public.announcements a where a.id = announcement_targets.announcement_id and (public.is_school_member(a.school_id) or (a.target = 'all' and exists (select 1 from public.students s where s.school_id = a.school_id and s.parent_user_id = auth.uid())) or exists (select 1 from public.announcement_targets at2 join public.classes c on c.id = at2.class_id join public.students s on s.class_id = c.id where at2.announcement_id = a.id and s.parent_user_id = auth.uid()))));
drop policy if exists "atargets write" on public.announcement_targets;
create policy "atargets write" on public.announcement_targets for all to authenticated using (public.is_super_admin() or (public.is_staff_member() and exists (select 1 from public.announcements a where a.id = announcement_targets.announcement_id and public.is_school_member(a.school_id)))) with check (public.is_super_admin() or (public.is_staff_member() and exists (select 1 from public.announcements a where a.id = announcement_targets.announcement_id and public.is_school_member(a.school_id))));

create policy "nlog read" on public.notifications_log for select to authenticated using (public.is_super_admin() or public.is_school_member(school_id) or exists (select 1 from public.students s where s.id = notifications_log.student_id and s.parent_user_id = auth.uid()));
create policy "nlog write" on public.notifications_log for all to authenticated using (public.is_super_admin() or (public.is_school_member(school_id) and public.is_staff_member())) with check (public.is_super_admin() or (public.is_school_member(school_id) and public.is_staff_member()));
