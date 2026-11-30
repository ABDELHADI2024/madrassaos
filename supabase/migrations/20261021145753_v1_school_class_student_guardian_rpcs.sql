-- Remote migration 20261021145753 (v1_school_class_student_guardian_rpcs)
-- Source: supabase_migrations.schema_migrations, project zgdjnaycsydohikejskk
-- Extracted verbatim for versioning (V4). Do not edit: already applied remotely.


create unique index if not exists v1_students_school_matricule_unique on public.students(school_id,matricule) where school_id is not null;

create or replace function public.v1_create_class(
 p_school_id uuid, p_name text, p_level text, p_year_id uuid, p_capacity integer default null
) returns public.classes
language plpgsql security definer set search_path=''
as $fn$
declare actor uuid := auth.uid(); v_year public.academic_years; result public.classes;
begin
 if actor is null then raise exception 'Authentication required' using errcode='28000'; end if;
 if not exists(select 1 from public.school_memberships m where m.user_id=actor
 and m.school_id=p_school_id and m.role in ('school_admin','director')
 and m.status='active' and m.effective_from<=now()
 and (m.effective_to is null or m.effective_to>now()))
 then raise exception 'Class management denied' using errcode='42501'; end if;
 if p_name is null or btrim(p_name)='' or p_level is null or btrim(p_level)=''
 or p_capacity is not null and (p_capacity<1 or p_capacity>500)
 then raise exception 'Invalid class attributes' using errcode='22023'; end if;
 select * into v_year from public.academic_years
 where id=p_year_id and school_id=p_school_id and status in ('draft','active');
 if not found then raise exception 'Unknown or closed academic year' using errcode='22023'; end if;
 if exists(select 1 from public.classes c
 where c.school_id=p_school_id and c.name=p_name and c.academic_year=v_year.name)
 then raise exception 'Class already exists for this school year' using errcode='23505'; end if;
 insert into public.classes(school_id,name,level,academic_year,max_students)
 values(p_school_id,p_name,p_level,v_year.name,p_capacity) returning * into result;
 return result;
end
$fn$;

create or replace function public.v1_create_student(
 p_school_id uuid, p_matricule text,p_first_name text,p_last_name text,
 p_birth_date date default null,p_gender text default null
) returns public.students
language plpgsql security definer set search_path=''
as $fn$
declare actor uuid:=auth.uid(); result public.students;
begin
 if actor is null then raise exception 'Authentication required' using errcode='28000'; end if;
 if not exists(select 1 from public.school_memberships m where m.user_id=actor
 and m.school_id=p_school_id and m.role in ('school_admin','director','staff')
 and m.status='active' and m.effective_from<=now()
 and (m.effective_to is null or m.effective_to>now()))
 then raise exception 'Student creation denied' using errcode='42501'; end if;
 if p_matricule is null or btrim(p_matricule)='' or p_first_name is null or btrim(p_first_name)=''
 or p_last_name is null or btrim(p_last_name)='' or length(p_matricule)>70
 then raise exception 'Invalid student identity' using errcode='22023'; end if;
 if p_birth_date is not null and p_birth_date>current_date
 then raise exception 'Invalid birth date' using errcode='22023'; end if;
 insert into public.students(school_id,matricule,first_name,last_name,birth_date,gender)
 values(p_school_id,btrim(p_matricule),btrim(p_first_name),btrim(p_last_name),p_birth_date,p_gender)
 returning * into result;
 return result;
end
$fn$;

create or replace function public.v1_link_guardian(
 p_school_id uuid,p_student_id uuid,p_guardian_user_id uuid,
 p_relationship text,p_is_primary boolean default false
) returns public.guardian_relationships
language plpgsql security definer set search_path=''
as $fn$
declare actor uuid:=auth.uid(); result public.guardian_relationships;
begin
 if actor is null then raise exception 'Authentication required' using errcode='28000'; end if;
 if not exists(select 1 from public.school_memberships m where m.user_id=actor
 and m.school_id=p_school_id and m.role in ('school_admin','director','staff')
 and m.status='active' and m.effective_from<=now()
 and (m.effective_to is null or m.effective_to>now()))
 then raise exception 'Guardian linking denied' using errcode='42501'; end if;
 if p_relationship is null or p_relationship not in ('mother','father','legal_guardian','other')
 then raise exception 'Invalid guardian relationship' using errcode='22023'; end if;
 if not exists(select 1 from public.students s where s.id=p_student_id and s.school_id=p_school_id)
 then raise exception 'Student does not belong to school' using errcode='22023'; end if;
 if not exists(select 1 from public.school_memberships m where m.user_id=p_guardian_user_id
 and m.school_id=p_school_id and m.role='parent' and m.status='active'
 and m.effective_from<=now() and (m.effective_to is null or m.effective_to>now()))
 then raise exception 'Guardian must have active parent membership' using errcode='22023'; end if;
 insert into public.guardian_relationships(school_id,student_id,guardian_user_id,relationship,is_primary,is_active)
 values(p_school_id,p_student_id,p_guardian_user_id,p_relationship,coalesce(p_is_primary,false),true)
 on conflict (school_id,student_id,guardian_user_id) do update
 set relationship=excluded.relationship,is_primary=excluded.is_primary,is_active=true
 returning * into result;
 return result;
end
$fn$;

revoke all on function public.v1_create_class(uuid,text,text,uuid,integer) from public,anon;
revoke all on function public.v1_create_student(uuid,text,text,text,date,text) from public,anon;
revoke all on function public.v1_link_guardian(uuid,uuid,uuid,text,boolean) from public,anon;
grant execute on function public.v1_create_class(uuid,text,text,uuid,integer) to authenticated;
grant execute on function public.v1_create_student(uuid,text,text,text,date,text) to authenticated;
grant execute on function public.v1_link_guardian(uuid,uuid,uuid,text,boolean) to authenticated;
