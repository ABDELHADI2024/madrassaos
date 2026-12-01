-- Bucket configuration only, no stored files. Review policies before restore.
INSERT INTO storage.buckets (id,name,public,file_size_limit,allowed_mime_types) VALUES ('logos','logos','t',NULL,NULL::text[]) ON CONFLICT (id) DO UPDATE SET name=excluded.name,public=excluded.public,file_size_limit=excluded.file_size_limit,allowed_mime_types=excluded.allowed_mime_types;

INSERT INTO storage.buckets (id,name,public,file_size_limit,allowed_mime_types) VALUES ('madrassaos-branding','madrassaos-branding','t','2097152','{image/png,image/jpeg,image/webp}'::text[]) ON CONFLICT (id) DO UPDATE SET name=excluded.name,public=excluded.public,file_size_limit=excluded.file_size_limit,allowed_mime_types=excluded.allowed_mime_types;

INSERT INTO storage.buckets (id,name,public,file_size_limit,allowed_mime_types) VALUES ('massar-imports','massar-imports','f','10485760','{text/csv,application/vnd.ms-excel,application/vnd.openxmlformats-officedocument.spreadsheetml.sheet}'::text[]) ON CONFLICT (id) DO UPDATE SET name=excluded.name,public=excluded.public,file_size_limit=excluded.file_size_limit,allowed_mime_types=excluded.allowed_mime_types;

INSERT INTO storage.buckets (id,name,public,file_size_limit,allowed_mime_types) VALUES ('school-assets','school-assets','t',NULL,NULL::text[]) ON CONFLICT (id) DO UPDATE SET name=excluded.name,public=excluded.public,file_size_limit=excluded.file_size_limit,allowed_mime_types=excluded.allowed_mime_types;

INSERT INTO storage.buckets (id,name,public,file_size_limit,allowed_mime_types) VALUES ('school-documents','school-documents','f','20971520','{application/pdf,image/png,image/jpeg,image/webp,application/vnd.openxmlformats-officedocument.wordprocessingml.document}'::text[]) ON CONFLICT (id) DO UPDATE SET name=excluded.name,public=excluded.public,file_size_limit=excluded.file_size_limit,allowed_mime_types=excluded.allowed_mime_types;

CREATE POLICY "Auth Update school-assets" ON storage.objects AS PERMISSIVE FOR UPDATE TO authenticated USING ((bucket_id = ANY (ARRAY['school-assets'::text, 'logos'::text])));

CREATE POLICY "Auth Upload school-assets" ON storage.objects AS PERMISSIVE FOR INSERT TO authenticated WITH CHECK ((bucket_id = ANY (ARRAY['school-assets'::text, 'logos'::text])));

CREATE POLICY "Public Read school-assets" ON storage.objects AS PERMISSIVE FOR SELECT TO PUBLIC USING ((bucket_id = ANY (ARRAY['school-assets'::text, 'logos'::text])));

CREATE POLICY v3_branding_upload ON storage.objects AS PERMISSIVE FOR INSERT TO authenticated WITH CHECK (((bucket_id = 'madrassaos-branding'::text) AND (name ~ '^[a-f0-9-]{36}/[a-f0-9-]{36}[.](png|jpg|jpeg|webp)$'::text) AND v3_branding_can_manage(((storage.foldername(name))[1])::uuid)));

CREATE POLICY v3_legacy_assets_insert_guard ON storage.objects AS RESTRICTIVE FOR INSERT TO authenticated WITH CHECK (((bucket_id <> ALL (ARRAY['school-assets'::text, 'logos'::text])) OR is_platform_admin() OR is_school_owner(((storage.foldername(name))[1])::uuid)));

CREATE POLICY v3_legacy_assets_update_guard ON storage.objects AS RESTRICTIVE FOR UPDATE TO authenticated USING (((bucket_id <> ALL (ARRAY['school-assets'::text, 'logos'::text])) OR is_platform_admin() OR is_school_owner(((storage.foldername(name))[1])::uuid))) WITH CHECK (((bucket_id <> ALL (ARRAY['school-assets'::text, 'logos'::text])) OR is_platform_admin() OR is_school_owner(((storage.foldername(name))[1])::uuid)));

CREATE POLICY v3_massar_imports_access ON storage.objects AS PERMISSIVE FOR ALL TO authenticated USING (((bucket_id = 'massar-imports'::text) AND (is_platform_admin() OR has_school_role(((storage.foldername(name))[1])::uuid, ARRAY['owner'::text, 'director'::text, 'pedagogic_director'::text, 'school_admin'::text])))) WITH CHECK (((bucket_id = 'massar-imports'::text) AND (is_platform_admin() OR has_school_role(((storage.foldername(name))[1])::uuid, ARRAY['owner'::text, 'director'::text, 'pedagogic_director'::text, 'school_admin'::text]))));

CREATE POLICY v3_school_docs_read ON storage.objects AS PERMISSIVE FOR SELECT TO authenticated USING (((bucket_id = 'school-documents'::text) AND (is_platform_admin() OR has_school_membership(((storage.foldername(name))[1])::uuid))));

CREATE POLICY v3_school_docs_write ON storage.objects AS PERMISSIVE FOR INSERT TO authenticated WITH CHECK (((bucket_id = 'school-documents'::text) AND (is_platform_admin() OR has_school_role(((storage.foldername(name))[1])::uuid, ARRAY['owner'::text, 'director'::text, 'pedagogic_director'::text, 'school_admin'::text, 'staff'::text, 'teacher'::text]))));
