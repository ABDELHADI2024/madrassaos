create or replace function public.sms_review_attendance_justification(p_school uuid,p_year uuid,p_id uuid,p_status text)
returns uuid language plpgsql security invoker set search_path='' as $$
declare j public.attendance_justifications%rowtype; a public.attendance_records%rowtype;
begin
 if auth.uid() is null or not coalesce(public.v4_has_responsibility(p_school,'attendance.justification.review'),false) then raise exception 'Authentication required' using errcode='42501'; end if;
 if p_status is null or p_status not in ('accepted','rejected') then raise exception 'Invalid decision' using errcode='22023'; end if;
 select * into j from public.attendance_justifications where id=p_id and school_id=p_school for update;
 if not found or j.status<>'pending' then raise exception 'Justification unavailable'; end if;
 select * into a from public.attendance_records where id=j.attendance_record_id and school_id=p_school and academic_year_id=p_year for update;
 if not found or a.status<>'absent' then raise exception 'Absence unavailable'; end if;
 update public.attendance_justifications set status=p_status,reviewed_by=auth.uid(),reviewed_at=now() where id=j.id and school_id=p_school and status='pending';
 if not found then raise exception 'Review denied' using errcode='42501'; end if;
 if p_status='accepted' then
 update public.attendance_records set status='excused',late_minutes=0 where id=a.id and school_id=p_school and status='absent';
 if not found then raise exception 'Attendance update denied' using errcode='42501'; end if;
 end if;
 return j.id;
end;
$$;
revoke all on function public.sms_review_attendance_justification(uuid,uuid,uuid,text) from public,anon;
grant execute on function public.sms_review_attendance_justification(uuid,uuid,uuid,text) to authenticated;
