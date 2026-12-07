create or replace function public.sms_convert_admission(p_school uuid,p_year uuid,p_admission uuid,p_class uuid,p_student uuid default null)
returns uuid language plpgsql security invoker set search_path='' as $$
declare a public.admissions%rowtype; sid uuid; gid uuid; matric text;
begin
 if auth.uid() is null then raise exception 'Authentication required' using errcode='42501'; end if;
 select * into a from public.admissions where id=p_admission and school_id=p_school and target_academic_year_id=p_year for update;
 if not found then raise exception 'Admission unavailable'; end if;
 if a.stage='converted' then
 if a.converted_student_id is null or (p_student is not null and p_student<>a.converted_student_id) or not exists(select 1 from public.enrollments where school_id=p_school and student_id=a.converted_student_id and academic_year_id=p_year and class_id=p_class) then raise exception 'Conversion conflict'; end if;
 return a.converted_student_id;
 end if;
 if a.stage<>'accepted' then raise exception 'Admission not accepted'; end if;
 if not exists(select 1 from public.classes where id=p_class and school_id=p_school and academic_year_id=p_year) then raise exception 'Invalid class'; end if;
 if not exists(select 1 from public.academic_years where id=p_year and school_id=p_school) then raise exception 'Invalid year'; end if;
 if p_student is null then
 matric := 'STU-'||replace(gen_random_uuid()::text,'-','');
 insert into public.students(school_id,matricule,student_number,first_name,last_name)
 values(p_school,matric,matric,a.candidate_first_name,a.candidate_last_name) returning id into sid;
 else
 select id into sid from public.students where id=p_student and school_id=p_school for update;
 if not found then raise exception 'Student unavailable'; end if;
 end if;
 insert into public.enrollments(school_id,student_id,academic_year_id,class_id,status) values(p_school,sid,p_year,p_class,'enrolled');
 insert into public.guardians(school_id,full_name,phone,email) values(p_school,a.guardian_name,a.guardian_phone,a.guardian_email) returning id into gid;
 insert into public.student_guardians(school_id,student_id,guardian_id,is_primary) values(p_school,sid,gid,true);
 update public.admissions set stage='converted',converted_student_id=sid,updated_at=now() where id=a.id and school_id=p_school and stage='accepted';
 if not found then raise exception 'Conversion denied'; end if;
 return sid;
end;
$$;
revoke all on function public.sms_convert_admission(uuid,uuid,uuid,uuid,uuid) from public,anon;
grant execute on function public.sms_convert_admission(uuid,uuid,uuid,uuid,uuid) to authenticated;
