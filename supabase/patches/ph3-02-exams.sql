create function public.ph3_create_exam_session(p_school uuid,p_year uuid,p_name text,p_type text,p_level text,p_start date,p_end date) returns uuid language plpgsql security invoker set search_path=public as $$
declare v_id uuid;
begin
 if auth.uid() is null or not coalesce(public.is_platform_admin() or public.has_permission(p_school,'academics.manage'),false) or not coalesce(public.v4_module_enabled(p_school,'M03'),false) then raise exception 'FORBIDDEN'; end if;
 if p_start is null or p_end is null or p_end<p_start or length(trim(coalesce(p_name,''))) not between 2 and 120 or length(trim(coalesce(p_level,''))) not between 1 and 80 or p_type is null or p_type not in ('midterm','final','mock','standardized') then raise exception 'INVALID_SESSION'; end if;
 if not exists(select 1 from public.academic_years where id=p_year and school_id=p_school and p_start>=starts_on and p_end<=ends_on and status<>'closed') then raise exception 'YEAR_SCOPE'; end if;
 insert into public.exam_sessions(school_id,academic_year_id,name,type,level,starts_on,ends_on,created_by) values(p_school,p_year,trim(p_name),p_type,trim(p_level),p_start,p_end,auth.uid()) returning id into v_id;
 return v_id;
end $$;
revoke all on function public.ph3_create_exam_session(uuid,uuid,text,text,text,date,date) from public,anon,authenticated;
grant execute on function public.ph3_create_exam_session(uuid,uuid,text,text,text,date,date) to authenticated;
create function public.ph3_create_exam(p_school uuid,p_session uuid,p_class uuid,p_subject uuid,p_room uuid,p_title text,p_date date,p_start time,p_end time) returns uuid language plpgsql security invoker set search_path=public as $$
declare v_id uuid; v_year uuid;
begin
 if auth.uid() is null or not coalesce(public.is_platform_admin() or public.has_permission(p_school,'academics.manage'),false) or not coalesce(public.v4_module_enabled(p_school,'M03'),false) then raise exception 'FORBIDDEN'; end if;
 if p_date is null or p_start is null or p_end is null or p_end<=p_start or length(trim(coalesce(p_title,''))) not between 2 and 120 then raise exception 'INVALID_EXAM'; end if;
 perform pg_advisory_xact_lock(hashtextextended(p_school::text,3102));
 select academic_year_id into v_year from public.exam_sessions where id=p_session and school_id=p_school and status='planned' and p_date between starts_on and ends_on;
 if v_year is null or not exists(select 1 from public.classes where id=p_class and school_id=p_school and academic_year_id=v_year) or not exists(select 1 from public.subjects where id=p_subject and school_id=p_school and is_active) or not exists(select 1 from public.rooms where id=p_room and school_id=p_school) then raise exception 'EXAM_SCOPE'; end if;
 if exists(select 1 from public.exams where school_id=p_school and exam_date=p_date and status<>'cancelled' and (room_id=p_room or class_id=p_class) and start_time<p_end and end_time>p_start) then raise exception 'EXAM_CONFLICT'; end if;
 insert into public.exams(school_id,exam_session_id,class_id,subject_id,room_id,title,exam_date,start_time,end_time,duration_minutes,created_by) values(p_school,p_session,p_class,p_subject,p_room,trim(p_title),p_date,p_start,p_end,extract(epoch from p_end-p_start)::integer/60,auth.uid()) returning id into v_id;
 return v_id;
end $$;
revoke all on function public.ph3_create_exam(uuid,uuid,uuid,uuid,uuid,text,date,time,time) from public,anon,authenticated;
grant execute on function public.ph3_create_exam(uuid,uuid,uuid,uuid,uuid,text,date,time,time) to authenticated;
