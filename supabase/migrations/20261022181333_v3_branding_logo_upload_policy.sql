-- Remote migration 20261022181333 (v3_branding_logo_upload_policy)
-- Source: supabase_migrations.schema_migrations, project zgdjnaycsydohikejskk
-- Extracted verbatim for versioning (V4). Do not edit: already applied remotely.

create policy v3_branding_upload on storage.objects for insert to authenticated with check (bucket_id='madrassaos-branding' and name ~ '^[a-f0-9-]{36}/[a-f0-9-]{36}[.](png|jpg|jpeg|webp)$' and public.v3_branding_can_manage(((storage.foldername(name))[1])::uuid));
