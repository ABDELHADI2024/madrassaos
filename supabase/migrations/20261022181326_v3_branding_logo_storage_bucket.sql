-- Remote migration 20261022181326 (v3_branding_logo_storage_bucket)
-- Source: supabase_migrations.schema_migrations, project zgdjnaycsydohikejskk
-- Extracted verbatim for versioning (V4). Do not edit: already applied remotely.

insert into storage.buckets(id,name,public,file_size_limit,allowed_mime_types) values('madrassaos-branding','madrassaos-branding',true,2097152,array['image/png','image/jpeg','image/webp']) on conflict(id) do update set public=true,file_size_limit=2097152,allowed_mime_types=array['image/png','image/jpeg','image/webp'];
