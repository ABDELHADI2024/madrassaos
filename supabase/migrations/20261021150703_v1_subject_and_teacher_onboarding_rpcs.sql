-- Remote migration 20261021150703 (v1_subject_and_teacher_onboarding_rpcs)
-- Source: supabase_migrations.schema_migrations, project zgdjnaycsydohikejskk
-- Extracted verbatim for versioning (V4). Do not edit: already applied remotely.


create or replace function public.v1_create_subject(
 p_school_id uuid,p_name text,p_code text default null,p_coefficient numeric default 1
) returns public.subjects
language plpgsql security definer set search_path=''
as $fn$
declare actor uuid:=auth.uid(); result public.subjects;
begin
 if actor is null then raise exception 'Authentication required' using errcode='28000'; end if;
 if not exists(select 1 from public.school_memberships m where m.user_id=actor
  and m.school_id=p_school_id and m.role in ('school_admin','director')
  and m.status='active' and m.effective_from<=now()
  and (m.effective_to is null or m.effective_to>now()))
 then raise exception 'Subject management denied' using errcode='42501'; end if;
 if p_name is null or btrim(p_name)='' or p_coefficient is null or p_coefficient<=0
 then raise exception 'Invalid subject attributes' using errcode='22023'; end if;
 if p_code is not null and exists(select 1 from public.subjects s where s.school_id=p_school_id
  and s.code=p_code) then raise exception 'Subject code already used' using errcode='23505'; end if;
 insert into public.subjects(school_id,name,code,coefficient)
 values (p_school_id,btrim(p_name),nullif(btrim(p_code),''),p_coefficient)
 returning * into result;
 return result;
end
$fn$;
create unique index if not exists v1_subject_school_code_unique
 on public.subjects(school_id,code) where code is not null;

create or replace function public.v1_register_teacher(
 p_school_id uuid,p_user_id uuid,p_first_name text,p_last_name text,
 p_specialty text default null
) returns public.teachers
language plpgsql security definer set search_path=''
as $fn$
declare actor uuid:=auth.uid(); result public.teachers;
begin
 if actor is null then raise exception 'Authentication required' using errcode='28000'; end if;
 if not exists(select 1 from public.school_memberships m where m.user_id=actor and m.school_id=p_school_id
  and m.role in ('school_admin','director') and m.status='active'
  and m.effective_from<=now() and (m.effective_to is null or m.effective_to>now()))
 then raise exception 'Teacher registration denied' using errcode='42501'; end if;
 if p_first_name is null or btrim(p_first_name)='' or p_last_name is null or btrim(p_last_name)=''
 then raise exception 'Invalid teacher name' using errcode='22023'; end if;
 if not exists(select 1 from public.school_memberships m where m.user_id=p_user_id
  and m.school_id=p_school_id and m.role='teacher' and m.status='active'
  and m.effective_from<=now() and (m.effective_to is null or m.effective_to>now()))
 then raise exception 'Teacher requires active school membership' using errcode='22023'; end if;
 insert into public.teachers(school_id,user_id,first_name,last_name,specialty)
 values (p_school_id,p_user_id,btrim(p_first_name),btrim(p_last_name),p_specialty)
 on conflict(school_id,user_id) where user_id is not null
 do update set first_name=excluded.first_name,last_name=excluded.last_name,specialty=excluded.specialty
 returning * into result;
 return result;
end
$fn$;
revoke all on function public.v1_create_subject(uuid,text,text,numeric) from public,anon;
revoke all on function public.v1_register_teacher(uuid,uuid,text,text,text) from public,anon;
grant execute on function public.v1_create_subject(uuid,text,text,numeric) to authenticated;
grant execute on function public.v1_register_teacher(uuid,uuid,text,text,text) to authenticated;
revoke insert,update,delete on public.teachers,public.subjects from authenticated;
