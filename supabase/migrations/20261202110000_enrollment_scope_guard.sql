create or replace function public.sms_guard_enrollment_scope() returns trigger language plpgsql security invoker set search_path='' as $$
begin
 if tg_op='UPDATE' then
 if (new.school_id,new.student_id,new.academic_year_id) is distinct from (old.school_id,old.student_id,old.academic_year_id) then raise exception 'Enrollment identity immutable' using errcode='23514'; end if;
 end if;
 if not exists(select 1 from public.students where id=new.student_id and school_id=new.school_id) or not exists(select 1 from public.academic_years where id=new.academic_year_id and school_id=new.school_id) or not exists(select 1 from public.classes where id=new.class_id and school_id=new.school_id and academic_year_id=new.academic_year_id) then raise exception 'Enrollment scope mismatch' using errcode='23514'; end if;
 return new;
end;
$$;
drop trigger if exists sms_guard_enrollment_scope on public.enrollments;
create trigger sms_guard_enrollment_scope before insert or update on public.enrollments for each row execute function public.sms_guard_enrollment_scope();
revoke execute on function public.sms_guard_enrollment_scope() from public,anon;
