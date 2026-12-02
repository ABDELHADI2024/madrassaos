-- Internal notification trigger: no client-supplied recipient or message.
create or replace function public.sms_notify_attendance_late() returns trigger language plpgsql security definer set search_path='' as $$
begin
 if new.status <> 'late' then return new; end if;
 if tg_op='UPDATE' then
 if old.status='late' then return new; end if;
 end if;
 insert into public.notifications_log(school_id,student_id,type,message)
 values(new.school_id,new.student_id,'absence_late','Retard enregistré le '||new.attendance_date::text||' ('||new.late_minutes::text||' min).');
 return new;
end;
$$;
revoke all on function public.sms_notify_attendance_late() from public,anon,authenticated;
drop trigger if exists sms_notify_attendance_late on public.attendance_records;
create trigger sms_notify_attendance_late after insert or update of status on public.attendance_records for each row execute function public.sms_notify_attendance_late();
create policy sms_parent_read_own_attendance_notifications on public.notifications_log for select to authenticated using (type='absence_late' and exists(select 1 from public.students s where s.id=student_id and s.school_id=notifications_log.school_id and public.is_parent_of_student(s.id)));
