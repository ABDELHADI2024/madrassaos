-- Harden the two multi-table workflows whose writes cross RLS boundaries.
-- The function bodies explicitly enforce the same tenant, module and responsibility
-- boundaries that their SECURITY INVOKER table policies previously supplied.

create or replace function public.sms_convert_admission(
  p_school uuid,
  p_year uuid,
  p_admission uuid,
  p_class uuid,
  p_student uuid default null
)
returns uuid
language plpgsql
security definer
set search_path = ''
as $$
declare
  a public.admissions%rowtype;
  sid uuid;
  gid uuid;
  matric text;
begin
  if auth.uid() is null
     or not public.v4_has_role(
       p_school,
       array['owner','director','pedagogic_director','school_admin','secretary','admissions']
     )
     or not public.v4_module_enabled(p_school, 'M02') then
    raise exception 'Admission access denied' using errcode = '42501';
  end if;

  select * into a
    from public.admissions
   where id = p_admission
     and school_id = p_school
     and target_academic_year_id = p_year
   for update;
  if not found then raise exception 'Admission unavailable' using errcode = 'P0002'; end if;

  if a.stage = 'converted' then
    if a.converted_student_id is null
       or (p_student is not null and p_student <> a.converted_student_id)
       or not exists (
         select 1 from public.enrollments
          where school_id = p_school
            and student_id = a.converted_student_id
            and academic_year_id = p_year
            and class_id = p_class
       ) then
      raise exception 'Conversion conflict' using errcode = '23505';
    end if;
    return a.converted_student_id;
  end if;

  if a.stage <> 'accepted' then
    raise exception 'Admission not accepted' using errcode = '22023';
  end if;
  if not exists (
    select 1 from public.classes
     where id = p_class and school_id = p_school and academic_year_id = p_year
  ) then raise exception 'Invalid class' using errcode = '22023'; end if;
  if not exists (
    select 1 from public.academic_years
     where id = p_year and school_id = p_school
  ) then raise exception 'Invalid year' using errcode = '22023'; end if;

  if p_student is null then
    matric := 'STU-' || replace(pg_catalog.gen_random_uuid()::text, '-', '');
    insert into public.students(school_id,matricule,student_number,first_name,last_name)
    values(p_school,matric,matric,a.candidate_first_name,a.candidate_last_name)
    returning id into sid;
  else
    select id into sid
      from public.students
     where id = p_student and school_id = p_school
     for update;
    if not found then raise exception 'Student unavailable' using errcode = 'P0002'; end if;
  end if;

  insert into public.enrollments(school_id,student_id,academic_year_id,class_id,status)
  values(p_school,sid,p_year,p_class,'enrolled');

  insert into public.guardians(school_id,full_name,phone,email)
  values(p_school,a.guardian_name,a.guardian_phone,a.guardian_email)
  returning id into gid;

  insert into public.student_guardians(school_id,student_id,guardian_id,is_primary)
  values(p_school,sid,gid,true);

  update public.admissions
     set stage='converted',converted_student_id=sid,updated_at=now()
   where id=a.id and school_id=p_school and stage='accepted';
  if not found then raise exception 'Conversion denied' using errcode = '42501'; end if;

  return sid;
end;
$$;

revoke all on function public.sms_convert_admission(uuid,uuid,uuid,uuid,uuid) from public, anon;
grant execute on function public.sms_convert_admission(uuid,uuid,uuid,uuid,uuid) to authenticated, service_role;

create or replace function public.sms_review_attendance_justification(
  p_school uuid,
  p_year uuid,
  p_id uuid,
  p_status text
)
returns uuid
language plpgsql
security definer
set search_path = ''
as $$
declare
  j public.attendance_justifications%rowtype;
  a public.attendance_records%rowtype;
begin
  if auth.uid() is null
     or not coalesce(public.v4_has_responsibility(p_school,'attendance.justification.review'),false)
     or not public.v4_module_enabled(p_school, 'M04') then
    raise exception 'Justification review access denied' using errcode = '42501';
  end if;
  if p_status is null or p_status not in ('accepted','rejected') then
    raise exception 'Invalid decision' using errcode = '22023';
  end if;

  select * into j
    from public.attendance_justifications
   where id=p_id and school_id=p_school
   for update;
  if not found or j.status <> 'pending' then
    raise exception 'Justification unavailable' using errcode = 'P0002';
  end if;

  select * into a
    from public.attendance_records
   where id=j.attendance_record_id
     and school_id=p_school
     and academic_year_id=p_year
   for update;
  if not found or a.status <> 'absent' then
    raise exception 'Absence unavailable' using errcode = 'P0002';
  end if;

  update public.attendance_justifications
     set status=p_status,reviewed_by=auth.uid(),reviewed_at=now()
   where id=j.id and school_id=p_school and status='pending';
  if not found then raise exception 'Review denied' using errcode = '42501'; end if;

  if p_status='accepted' then
    update public.attendance_records
       set status='excused',late_minutes=0
     where id=a.id and school_id=p_school and status='absent';
    if not found then raise exception 'Attendance update denied' using errcode = '42501'; end if;
  end if;

  return j.id;
end;
$$;

revoke all on function public.sms_review_attendance_justification(uuid,uuid,uuid,text) from public, anon;
grant execute on function public.sms_review_attendance_justification(uuid,uuid,uuid,text) to authenticated, service_role;

do $$
begin
  if not (
    select prosecdef from pg_catalog.pg_proc
     where oid='public.sms_convert_admission(uuid,uuid,uuid,uuid,uuid)'::regprocedure
  ) then raise exception 'sms_convert_admission is not SECURITY DEFINER'; end if;
  if not (
    select prosecdef from pg_catalog.pg_proc
     where oid='public.sms_review_attendance_justification(uuid,uuid,uuid,text)'::regprocedure
  ) then raise exception 'sms_review_attendance_justification is not SECURITY DEFINER'; end if;
  if has_function_privilege('anon','public.sms_convert_admission(uuid,uuid,uuid,uuid,uuid)','EXECUTE')
     or has_function_privilege('anon','public.sms_review_attendance_justification(uuid,uuid,uuid,text)','EXECUTE') then
    raise exception 'Anonymous execution remains enabled';
  end if;
  if not has_function_privilege('authenticated','public.sms_convert_admission(uuid,uuid,uuid,uuid,uuid)','EXECUTE')
     or not has_function_privilege('service_role','public.sms_convert_admission(uuid,uuid,uuid,uuid,uuid)','EXECUTE')
     or not has_function_privilege('authenticated','public.sms_review_attendance_justification(uuid,uuid,uuid,text)','EXECUTE')
     or not has_function_privilege('service_role','public.sms_review_attendance_justification(uuid,uuid,uuid,text)','EXECUTE') then
    raise exception 'Expected execute grants are missing';
  end if;
end;
$$;
