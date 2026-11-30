-- Remote migration 20261022151241 (v1_platform_school_crud_audited)
-- Source: supabase_migrations.schema_migrations, project zgdjnaycsydohikejskk
-- Extracted verbatim for versioning (V4). Do not edit: already applied remotely.

create table if not exists public.v1_platform_school_audit(
 id uuid primary key default gen_random_uuid(),
 school_id uuid not null references public.schools(id),
 actor_id uuid not null references auth.users(id),
 action text not null,
 before_data jsonb,
 after_data jsonb,
 created_at timestamptz not null default now()
);
alter table public.v1_platform_school_audit enable row level security;
revoke all on public.v1_platform_school_audit from public,anon,authenticated;
create or replace function public.v1_platform_manage_school(
 p_action text,p_school_id uuid default null,p_name text default null,
 p_slug text default null,p_city text default null,p_email text default null,
 p_phone text default null,p_address text default null,p_is_active boolean default null
) returns public.schools language plpgsql security definer set search_path = ''
as $$
declare v_actor uuid;v_before public.schools;v_after public.schools;v_slug text;
begin
 v_actor:=auth.uid();
 if v_actor is null or not public.is_super_admin() then raise exception 'Accès Super Admin requis' using errcode='42501'; end if;
 if p_action not in ('create','update','set_status') then raise exception 'Action invalide';end if;
 if p_action='create' then
  if p_name is null or length(btrim(p_name))<3 or length(btrim(p_name))>150 then raise exception 'Nom invalide (3 à 150 caractères)';end if;
  v_slug:=lower(btrim(coalesce(p_slug,'')));
  if v_slug !~ '^[a-z0-9]+(-[a-z0-9]+)*$' or length(v_slug)>80 then raise exception 'Slug invalide';end if;
  if p_email is not null and p_email<>'' and p_email !~* '^[^@ ]+@[^@ ]+[.][^@ ]+$' then raise exception 'Email invalide';end if;
  insert into public.schools(name,slug,city,email,phone,address,is_active)
  values(btrim(p_name),v_slug,nullif(btrim(p_city),''),nullif(btrim(p_email),''),nullif(btrim(p_phone),''),nullif(btrim(p_address),''),true)
  returning * into v_after;
 else
  if p_school_id is null then raise exception 'Identifiant école requis';end if;
  select * into v_before from public.schools where id=p_school_id for update;
  if not found then raise exception 'École introuvable';end if;
  if p_action='set_status' then
   if p_is_active is null then raise exception 'Statut requis';end if;
   update public.schools set is_active=p_is_active,updated_at=now() where id=p_school_id returning * into v_after;
  else
   if p_name is null or length(btrim(p_name))<3 or length(btrim(p_name))>150 then raise exception 'Nom invalide';end if;
   v_slug:=lower(btrim(coalesce(p_slug,'')));
   if v_slug !~ '^[a-z0-9]+(-[a-z0-9]+)*$' or length(v_slug)>80 then raise exception 'Slug invalide';end if;
   if p_email is not null and p_email<>'' and p_email !~* '^[^@ ]+@[^@ ]+[.][^@ ]+$' then raise exception 'Email invalide';end if;
   update public.schools set name=btrim(p_name),slug=v_slug,city=nullif(btrim(p_city),''),email=nullif(btrim(p_email),''),
   phone=nullif(btrim(p_phone),''),address=nullif(btrim(p_address),''),updated_at=now()
   where id=p_school_id returning * into v_after;
  end if;
 end if;
 insert into public.v1_platform_school_audit(school_id,actor_id,action,before_data,after_data)
 values(v_after.id,v_actor,p_action,to_jsonb(v_before),to_jsonb(v_after));
 return v_after;
end $$;
revoke all on function public.v1_platform_manage_school(text,uuid,text,text,text,text,text,text,boolean) from public,anon;
grant execute on function public.v1_platform_manage_school(text,uuid,text,text,text,text,text,text,boolean) to authenticated;
revoke insert,update,delete on public.schools from authenticated,anon;
