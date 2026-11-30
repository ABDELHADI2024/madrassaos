-- Remote migration 20261022181311 (v3_branding_draft_publish_rpc)
-- Source: supabase_migrations.schema_migrations, project zgdjnaycsydohikejskk
-- Extracted verbatim for versioning (V4). Do not edit: already applied remotely.

create or replace function public.v3_branding_manage(p_school_id uuid,p_action text,p_brand jsonb default null) returns jsonb language plpgsql security definer set search_path='' as $$
declare v_row public.school_branding;v_brand jsonb;v_logo text;v_primary text;v_secondary text;v_before jsonb;
begin
 if not public.v3_branding_can_manage(p_school_id) then raise exception 'Accès refusé' using errcode='42501';end if;
 if not exists(select 1 from public.schools where id=p_school_id) then raise exception 'École introuvable';end if;
 insert into public.school_branding(school_id) values(p_school_id) on conflict do nothing;
 select * into v_row from public.school_branding where school_id=p_school_id for update;
 if p_action='get' then
   return jsonb_build_object('school_id',p_school_id,'draft',v_row.draft,'published',v_row.published,'version',v_row.version,'published_at',v_row.published_at);
 elsif p_action='save_draft' then
   if jsonb_typeof(p_brand)<>'object' then raise exception 'Configuration invalide';end if;
   if (select count(*) from jsonb_object_keys(p_brand))<>3 or not (p_brand ?& array['primary_color','secondary_color','logo_path']) then raise exception 'Champs inattendus';end if;
   v_primary:=p_brand->>'primary_color';v_secondary:=p_brand->>'secondary_color';v_logo:=p_brand->>'logo_path';
   if v_primary !~ '^#[0-9A-Fa-f]{6}$' or v_secondary !~ '^#[0-9A-Fa-f]{6}$' then raise exception 'Couleurs invalides';end if;
   if v_logo is not null and v_logo<>'' and v_logo !~ ('^'||p_school_id::text||'/[a-f0-9-]{36}[.](png|jpg|jpeg|webp)$') then raise exception 'Logo non autorisé';end if;
   v_brand:=jsonb_build_object('primary_color',upper(v_primary),'secondary_color',upper(v_secondary),'logo_path',coalesce(v_logo,''));
   update public.school_branding set draft=v_brand,updated_at=now(),updated_by=auth.uid() where school_id=p_school_id returning * into v_row;
 elsif p_action='publish' then
   if not (v_row.draft ?& array['primary_color','secondary_color','logo_path']) then raise exception 'Enregistrez le brouillon avant publication';end if;
   v_before:=v_row.published;
   update public.school_branding set published=draft,version=version+1,published_at=now(),updated_at=now(),updated_by=auth.uid() where school_id=p_school_id returning * into v_row;
   update public.schools set primary_color=v_row.published->>'primary_color',secondary_color=v_row.published->>'secondary_color',
     logo_url=case when nullif(v_row.published->>'logo_path','') is null then null else 'https://zgdjnaycsydohikejskk.supabase.co/storage/v1/object/public/madrassaos-branding/'||(v_row.published->>'logo_path') end,updated_at=now()
   where id=p_school_id;
   insert into public.v2_platform_audit(actor_id,action,target_type,target_id,details)
   values(auth.uid(),'branding_publish','school',p_school_id::text,jsonb_build_object('previous',v_before,'published',v_row.published,'version',v_row.version));
 elsif p_action='reset_draft' then
   update public.school_branding set draft=published,updated_at=now(),updated_by=auth.uid() where school_id=p_school_id returning * into v_row;
 else raise exception 'Action inconnue';end if;
 return jsonb_build_object('school_id',p_school_id,'draft',v_row.draft,'published',v_row.published,'version',v_row.version,'published_at',v_row.published_at);
end $$;
revoke all on function public.v3_branding_manage(uuid,text,jsonb) from public,anon;
grant execute on function public.v3_branding_manage(uuid,text,jsonb) to authenticated;
