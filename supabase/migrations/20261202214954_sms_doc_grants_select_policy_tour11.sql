-- Migration: SMS doc grants select policy fix - tour 11 (follow-up)
-- Applied to DEV on 2026-12-02 (supabase migration 20261202214954).
-- The storage read policy checks school_document_grants; without a SELECT policy
-- on that table the grantee cannot satisfy the EXISTS branch.

drop policy if exists "v4_doc_grants_read_own" on public.school_document_grants;
create policy "v4_doc_grants_read_own"
  on public.school_document_grants for select
  to authenticated
  using (
    user_id = auth.uid()
    or granted_by = auth.uid()
    or public.is_platform_admin()
    or public.has_school_role(school_id, array['owner','director','school_admin'])
  );
