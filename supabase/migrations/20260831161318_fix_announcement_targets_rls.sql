-- Remote migration 20260831161318 (fix_announcement_targets_rls)
-- Source: supabase_migrations.schema_migrations, project zgdjnaycsydohikejskk
-- Extracted verbatim for versioning (V4). Do not edit: already applied remotely.

drop policy if exists "atargets write" on public.announcement_targets;
create policy "atargets write" on public.announcement_targets for all to authenticated using (
  public.is_super_admin()
  or (public.is_staff_member() and exists (select 1 from public.announcements a where a.id = announcement_targets.announcement_id and public.is_school_member(a.school_id)))
) with check (
  public.is_super_admin()
  or (public.is_staff_member() and exists (select 1 from public.announcements a where a.id = announcement_targets.announcement_id and public.is_school_member(a.school_id)))
);
