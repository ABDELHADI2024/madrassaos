-- Remote migration 20261022181748 (v3_branding_verify_logo_object_exists)
-- Source: supabase_migrations.schema_migrations, project zgdjnaycsydohikejskk
-- Extracted verbatim for versioning (V4). Do not edit: already applied remotely.

create or replace function public.v3_branding_validate_logo() returns trigger language plpgsql security definer set search_path='' as $$
declare v_path text;
begin
 v_path:=new.draft->>'logo_path';
 if v_path is not null and v_path<>'' then
  if v_path !~ ('^'||new.school_id::text||'/[a-f0-9-]{36}[.](png|jpg|jpeg|webp)$') then raise exception 'Chemin de logo invalide';end if;
  if not exists(select 1 from storage.objects o where o.bucket_id='madrassaos-branding' and o.name=v_path) then raise exception 'Le fichier du logo est introuvable';end if;
 end if;
 return new;
end $$;
revoke all on function public.v3_branding_validate_logo() from public,anon,authenticated;
create trigger v3_branding_check_uploaded_logo before insert or update of draft on public.school_branding for each row execute function public.v3_branding_validate_logo();
