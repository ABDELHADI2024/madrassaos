-- Remote migration 20261022181646 (v3_branding_prevent_revoked_membership_fallback)
-- Source: supabase_migrations.schema_migrations, project zgdjnaycsydohikejskk
-- Extracted verbatim for versioning (V4). Do not edit: already applied remotely.

create or replace function public.v3_branding_can_manage(p_school_id uuid) returns boolean language sql stable security definer set search_path='' as $$
select auth.uid() is not null and (
 public.is_super_admin()
 or exists(select 1 from public.school_memberships m join public.schools s on s.id=m.school_id
  where m.school_id=p_school_id and m.user_id=auth.uid() and m.role='school_admin'
  and m.status='active' and m.effective_from<=now() and (m.effective_to is null or m.effective_to>now()) and s.is_active)
 or (
  not exists(select 1 from public.school_memberships m where m.user_id=auth.uid() and m.school_id=p_school_id)
  and exists(select 1 from public.user_profiles u join public.schools s on s.id=u.school_id
   where u.user_id=auth.uid() and u.school_id=p_school_id and u.role='school_admin' and s.is_active)
 )
) $$;
