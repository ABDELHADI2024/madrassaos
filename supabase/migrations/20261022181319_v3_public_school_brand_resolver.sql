-- Remote migration 20261022181319 (v3_public_school_brand_resolver)
-- Source: supabase_migrations.schema_migrations, project zgdjnaycsydohikejskk
-- Extracted verbatim for versioning (V4). Do not edit: already applied remotely.

create or replace function public.v3_branding_public(p_school_slug text)
returns jsonb language plpgsql stable security definer set search_path='' as $$
declare v_school public.schools;v_brand jsonb;v_version integer;
begin
 if p_school_slug is null or length(p_school_slug)>80 then return null;end if;
 select * into v_school from public.schools where slug=p_school_slug and is_active=true;
 if not found then return null;end if;
 select published,version into v_brand,v_version from public.school_branding where school_id=v_school.id;
 return jsonb_build_object('school_id',v_school.id,'school_name',v_school.name,'slug',v_school.slug,
   'primary_color',coalesce(v_brand->>'primary_color',v_school.primary_color,'#4165E8'),
   'secondary_color',coalesce(v_brand->>'secondary_color',v_school.secondary_color,'#17A98B'),
   'logo_url',case when nullif(v_brand->>'logo_path','') is not null then 'https://zgdjnaycsydohikejskk.supabase.co/storage/v1/object/public/madrassaos-branding/'||(v_brand->>'logo_path') else v_school.logo_url end,
   'version',coalesce(v_version,0));
end $$;
revoke all on function public.v3_branding_public(text) from public;
grant execute on function public.v3_branding_public(text) to anon,authenticated;
