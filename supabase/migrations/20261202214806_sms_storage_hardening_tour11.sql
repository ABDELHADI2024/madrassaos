-- Migration: SMS storage hardening + document download grants - tour 11
-- Applied to DEV on 2026-12-02 (supabase migration 20261202214806 sms_storage_hardening_tour11).
-- 1) Bucket-level MIME types and size limits for logos / school-assets (previously unlimited).
-- 2) Drop the dangerous permissive "Auth Update school-assets" policy (any authenticated
--    user could update any school's assets/logos object).
-- 3) school_document_grants: explicit per-user download authorizations.
-- 4) Tighten school-documents SELECT to match school_documents table visibility:
--    staff roles, family of student-owned documents, justification parties,
--    or explicit download grants. Add management-only DELETE policy.

-- 1) Buckets
update storage.buckets
   set allowed_mime_types = array['image/png','image/jpeg','image/webp'],
       file_size_limit = 2097152
 where id = 'logos';

update storage.buckets
   set allowed_mime_types = array['image/png','image/jpeg','image/webp'],
       file_size_limit = 5242880
 where id = 'school-assets';

-- 2) Drop permissive update policy (owner/platform-admin guard already exists:
--    v3_legacy_assets_update_guard)
drop policy if exists "Auth Update school-assets" on storage.objects;

-- 3) Explicit download grants
create table if not exists public.school_document_grants (
  id uuid primary key default extensions.gen_random_uuid(),
  school_id uuid not null references public.schools(id) on delete cascade,
  storage_bucket text not null default 'school-documents',
  storage_path text not null,
  user_id uuid not null references auth.users(id) on delete cascade,
  granted_by uuid not null references auth.users(id),
  reason text,
  expires_at timestamptz,
  created_at timestamptz not null default now(),
  unique (storage_bucket, storage_path, user_id)
);

alter table public.school_document_grants enable row level security;

drop policy if exists "v4_doc_grants_staff" on public.school_document_grants;
create policy "v4_doc_grants_staff"
  on public.school_document_grants for all
  to authenticated
  using (
    public.is_platform_admin()
    or public.has_school_role(school_id, array['owner','director','school_admin'])
  )
  with check (
    public.is_platform_admin()
    or public.has_school_role(school_id, array['owner','director','school_admin'])
  );

-- 4) Read policy aligned with school_documents RLS
drop policy if exists "v3_school_docs_read" on storage.objects;
drop policy if exists "v4_school_docs_read" on storage.objects;

create policy "v4_school_docs_read"
  on storage.objects for select
  to authenticated
  using (
    bucket_id = 'school-documents'
    and (
      public.is_platform_admin()
      or public.has_school_role(((storage.foldername(name))[1])::uuid,
           array['owner','director','pedagogic_director','school_admin','staff','teacher'])
      or exists (
        select 1 from public.school_documents d
         where d.storage_bucket = 'school-documents'
           and d.storage_path = name
           and d.owner_entity_type = 'student'
           and (public.is_parent_of_student(d.owner_entity_id)
                or public.is_student_self(d.owner_entity_id))
      )
      or exists (
        select 1 from public.attendance_justifications aj
         where aj.attachment_path = name
           and (aj.submitted_by = auth.uid()
                or public.v4_has_responsibility(aj.school_id, 'attendance.justification.review'))
      )
      or exists (
        select 1 from public.school_document_grants g
         where g.storage_bucket = 'school-documents'
           and g.storage_path = name
           and g.user_id = auth.uid()
           and (g.expires_at is null or g.expires_at > now())
      )
    )
  );

-- 5) Delete policy on school-documents objects: management only
drop policy if exists "v4_school_docs_delete" on storage.objects;
create policy "v4_school_docs_delete"
  on storage.objects for delete
  to authenticated
  using (
    bucket_id = 'school-documents'
    and (
      public.is_platform_admin()
      or public.has_school_role(((storage.foldername(name))[1])::uuid,
           array['owner','director','school_admin'])
    )
  );

-- Audit the policy change
insert into public.audit_logs (actor_user_id, school_id, action_code, entity_type, entity_id, metadata)
values (auth.uid(), null, 'STORAGE_POLICIES_HARDENED', 'storage.buckets', null,
        jsonb_build_object('tour', 11,
          'changes', jsonb_build_array(
            'logos+school-assets mime/size limits set',
            'dropped permissive Auth Update school-assets',
            'v4_school_docs_read (family/grants/justifications aware)',
            'school_document_grants table',
            'v4_school_docs_delete (management only)')));
