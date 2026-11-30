-- Remote migration 20261021123654 (v1_academic_year_and_enrollment_rpcs)
-- Source: supabase_migrations.schema_migrations, project zgdjnaycsydohikejskk
-- Extracted verbatim for versioning (V4). Do not edit: already applied remotely.


create or replace function public.v1_manage_academic_year(
 p_school_id uuid,p_name text,p_starts_on date,p_ends_on date,p_status text default 'draft'
) returns public.academic_years
language plpgsql security definer set search_path=''
as $fn$
declare actor uuid := auth.uid(); output public.academic_years;
begin
 if actor is null then raise exception 'Authentication required' using errcode='28000'; end if;
 if not exists (select 1 from public.school_memberships m
  where m.user_id=actor and m.school_id=p_school_id and m.role in ('school_admin','director')
   and m.status='active' and m.effective_from<=now() and (m.effective_to is null or m.effective_to>now()))
 then raise exception 'Academic year access denied' using errcode='42501'; end if;
 if p_name is null or btrim(p_name)='' or p_starts_on is null or p_ends_on is null or p_starts_on>=p_ends_on
  or p_status is null or p_status not in ('draft','active','closed')
 then raise exception 'Invalid academic year data' using errcode='22023'; end if;
 if p_status='active' and exists(select 1 from public.academic_years y
    where y.school_id=p_school_id and y.status='active' and y.name<>p_name)
 then raise exception 'Another academic year is already active' using errcode='23505'; end if;
 insert into public.academic_years(school_id,name,starts_on,ends_on,status)
 values (p_school_id,p_name,p_starts_on,p_ends_on,p_status)
 on conflict (school_id,name) do update set
   starts_on=excluded.starts_on,ends_on=excluded.ends_on,status=excluded.status
 returning * into output;
 return output;
end
$fn$;
create unique index if not exists academic_year_one_active_school
  on public.academic_years (school_id) where status='active';

create or replace function public.v1_enroll_student(
 p_school_id uuid,p_student_id uuid,p_year_id uuid,p_class_id uuid,p_enrolled_on date default current_date
) returns public.student_enrollments
language plpgsql security definer set search_path=''
as $fn$
declare actor uuid := auth.uid(); output public.student_enrollments;
begin
 if actor is null then raise exception 'Authentication required' using errcode='28000'; end if;
 if not exists(select 1 from public.school_memberships m
  where m.user_id=actor and m.school_id=p_school_id and m.role in ('school_admin','director','staff')
   and m.status='active' and m.effective_from<=now() and (m.effective_to is null or m.effective_to>now()))
 then raise exception 'Enrollment access denied' using errcode='42501'; end if;
 if not exists(select 1 from public.academic_years y where y.id=p_year_id and y.school_id=p_school_id and y.status in ('draft','active')
    and p_enrolled_on between y.starts_on and y.ends_on)
 then raise exception 'Academic year does not allow enrollment on that date' using errcode='22023'; end if;
 if not exists(select 1 from public.students s where s.id=p_student_id and s.school_id=p_school_id)
    or not exists(select 1 from public.classes c where c.id=p_class_id and c.school_id=p_school_id)
 then raise exception 'Student and class must belong to this school' using errcode='22023'; end if;
 insert into public.student_enrollments(school_id,student_id,academic_year_id,class_id,enrolled_on)
 values(p_school_id,p_student_id,p_year_id,p_class_id,p_enrolled_on)
 on conflict (student_id,academic_year_id) do update set
   class_id=excluded.class_id,status='active',enrolled_on=excluded.enrolled_on
 returning * into output;
 return output;
end
$fn$;
revoke all on function public.v1_manage_academic_year(uuid,text,date,date,text) from public,anon;
grant execute on function public.v1_manage_academic_year(uuid,text,date,date,text) to authenticated;
revoke all on function public.v1_enroll_student(uuid,uuid,uuid,uuid,date) from public,anon;
grant execute on function public.v1_enroll_student(uuid,uuid,uuid,uuid,date) to authenticated;
