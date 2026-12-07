create or replace function public.sms_guard_attendance_scope() returns trigger language plpgsql security invoker set search_path='' as $$
begin
 if tg_op='UPDATE' then
  if old.timetable_slot_id is null and new.timetable_slot_id is null and row(new.school_id,new.academic_year_id,new.student_id,new.class_id,new.attendance_date) is not distinct from row(old.school_id,old.academic_year_id,old.student_id,old.class_id,old.attendance_date) then
   if new.status <> 'late' then new.late_minutes:=0; end if;
   return new;
  end if;
 end if;
 if not exists(select 1 from public.enrollments where school_id=new.school_id and academic_year_id=new.academic_year_id and student_id=new.student_id and class_id=new.class_id) then raise exception 'Attendance enrollment mismatch' using errcode='23514'; end if;
 if new.timetable_slot_id is null or not exists(select 1 from public.timetable_slots where id=new.timetable_slot_id and school_id=new.school_id and class_id=new.class_id and academic_year_id=new.academic_year_id and day_of_week=extract(isodow from new.attendance_date)) then raise exception 'Attendance slot mismatch' using errcode='23514'; end if;
 if new.status <> 'late' then new.late_minutes:=0; end if;
 return new;
end;
$$;
create trigger sms_guard_attendance_scope before insert or update of school_id,academic_year_id,student_id,class_id,timetable_slot_id,attendance_date,status,late_minutes on public.attendance_records for each row execute function public.sms_guard_attendance_scope();
revoke execute on function public.sms_guard_attendance_scope() from public,anon;

revoke execute on function public.v4_attendance_for_slot(uuid,uuid) from public,anon;
grant execute on function public.v4_attendance_for_slot(uuid,uuid) to authenticated,service_role;
