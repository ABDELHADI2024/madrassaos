alter table public.ph4_notification_outbox add column sandbox_result text;
create function public.ph4_sandbox_process(p_id uuid,p_quiet boolean) returns text language plpgsql security invoker set search_path='' as $$
declare r public.ph4_notification_outbox%rowtype; m public.mobile_notification_preferences%rowtype; outcome text; local_time time;
begin
 select * into r from public.ph4_notification_outbox where id=p_id and status='pending' and available_at<=now() for update skip locked;
 if not found then return 'not_available'; end if;
 select * into m from public.mobile_notification_preferences where school_id=r.school_id and user_id=r.recipient_user_id;
 local_time:=(now() at time zone 'Africa/Casablanca')::time;
 if p_quiet or (m.quiet_hours_start is not null and m.quiet_hours_end is not null and (case when m.quiet_hours_start<m.quiet_hours_end then local_time>=m.quiet_hours_start and local_time<m.quiet_hours_end else local_time>=m.quiet_hours_start or local_time<m.quiet_hours_end end)) then
 update public.ph4_notification_outbox set available_at=now()+interval '15 minutes' where id=r.id; return 'deferred';
 end if;
 if not exists(select 1 from public.notification_preferences p where p.school_id=r.school_id and p.user_id=r.recipient_user_id and p.category=r.category and p.channel=r.channel and p.enabled)
 or not exists(select 1 from public.students s where s.id=r.student_id and s.school_id=r.school_id and s.is_active and r.recipient_user_id in (s.user_id,s.parent_user_id))
 or not coalesce(case r.category when 'info' then m.grades_enabled when 'absence_late' then m.attendance_enabled when 'announcement' then m.messages_enabled else m.finance_enabled end,true) then outcome:='opt_out_or_scope';
 elsif r.channel='push' and not exists(select 1 from public.mobile_push_tokens t where t.school_id=r.school_id and t.user_id=r.recipient_user_id and t.is_active and t.revoked_at is null) then outcome:='no_active_token';
 else outcome:='sandbox_simulated'; end if;
 insert into public.notifications_log(school_id,student_id,recipient_user_id,type,message,channel,delivery_status,retry_count,idempotency_key)
 values(r.school_id,r.student_id,(select id from public.profiles where id=r.recipient_user_id),r.category,'PH4 SANDBOX: '||outcome,r.channel,case when outcome='opt_out_or_scope' then 'suppressed_opt_out' when outcome='no_active_token' then 'failed' else 'queued' end,0,'ph4-sandbox:'||r.id::text);
 update public.ph4_notification_outbox set status='skipped',sandbox_result=outcome,attempts=attempts+1 where id=r.id;
 return outcome;
end $$;
revoke all on function public.ph4_sandbox_process(uuid,boolean) from public,anon,authenticated;
grant execute on function public.ph4_sandbox_process(uuid,boolean) to service_role;
