alter table public.exam_summons drop constraint exam_summons_status_check;
alter table public.exam_summons add constraint exam_summons_status_check check(status in ('draft','sent','delivered','failed'));
alter table public.exam_summons alter column status set default 'draft';
do $$ declare t text; begin foreach t in array array['exam_summons','exam_seating'] loop
 execute format('revoke all on public.%I from public,anon',t);
 execute format('revoke update,delete,truncate on public.%I from authenticated',t);
 execute format('create policy ph3_exam_read_boundary on public.%I as restrictive for select to authenticated using (auth.uid() is not null and public.v4_module_enabled(school_id,''M03'') and (public.is_platform_admin() or public.has_permission(school_id,''academics.read'') or public.has_permission(school_id,''academics.manage'')))',t);
 execute format('create policy ph3_exam_insert_boundary on public.%I as restrictive for insert to authenticated with check (auth.uid() is not null and public.v4_module_enabled(school_id,''M03'') and (public.is_platform_admin() or public.has_permission(school_id,''academics.manage'')))',t);
end loop; end $$;
create function public.ph3_generate_exam_seating(p_school uuid,p_exam uuid) returns integer language plpgsql security invoker set search_path=public as $$
declare e record; ids uuid[]; n integer;
begin
 if auth.uid() is null or not coalesce(public.is_platform_admin() or public.has_permission(p_school,'academics.manage'),false) or not coalesce(public.v4_module_enabled(p_school,'M03'),false) then raise exception 'FORBIDDEN'; end if;
 perform pg_advisory_xact_lock(hashtextextended(p_school::text,3102));
 select x.id,x.class_id,x.room_id,s.academic_year_id,r.capacity into strict e from public.exams x join public.exam_sessions s on s.id=x.exam_session_id and s.school_id=p_school join public.rooms r on r.id=x.room_id and r.school_id=p_school join public.academic_years y on y.id=s.academic_year_id and y.school_id=p_school join public.classes c on c.id=x.class_id and c.school_id=p_school and c.academic_year_id=y.id where x.id=p_exam and x.school_id=p_school and x.status='planned' and s.status='planned' and y.status<>'closed';
 if exists(select 1 from public.exam_summons where exam_id=p_exam) or exists(select 1 from public.exam_seating where exam_id=p_exam) then raise exception 'ALREADY_GENERATED'; end if;
 select array_agg(st.id order by st.last_name,st.first_name,st.id) into ids from public.enrollments en join public.students st on st.id=en.student_id and st.school_id=p_school and st.is_active where en.school_id=p_school and en.academic_year_id=e.academic_year_id and en.class_id=e.class_id and en.status='enrolled';
 n:=coalesce(cardinality(ids),0);
 if n=0 or e.capacity is null or n>e.capacity then raise exception 'EMPTY_OR_INSUFFICIENT_CAPACITY'; end if;
 insert into public.exam_seating(school_id,exam_id,room_id,capacity,assigned,status) values(p_school,p_exam,e.room_id,e.capacity,n,'draft');
 insert into public.exam_summons(school_id,exam_id,student_id,room_id,seat_number,status) select p_school,p_exam,u.id,e.room_id,u.pos::text,'draft' from unnest(ids) with ordinality u(id,pos);
 return n;
end $$;
revoke all on function public.ph3_generate_exam_seating(uuid,uuid) from public,anon,authenticated;
grant execute on function public.ph3_generate_exam_seating(uuid,uuid) to authenticated;
