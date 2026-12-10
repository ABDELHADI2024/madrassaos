create table public.ph4_notification_outbox (
 id uuid primary key default gen_random_uuid(), school_id uuid not null references public.schools(id), recipient_user_id uuid not null references auth.users(id), student_id uuid references public.students(id), category text not null check(category in ('info','absence_late','finance_due','payment_receipt','announcement')), event_key text not null, channel text not null check(channel in ('email','sms','push')), status text not null default 'pending' check(status in ('pending','sending','sent','failed','skipped')), attempts integer not null default 0, available_at timestamptz not null default now(), created_at timestamptz not null default now(), unique(school_id,recipient_user_id,event_key,channel)
);
alter table public.ph4_notification_outbox enable row level security;
revoke all on public.ph4_notification_outbox from public,anon,authenticated;
grant select,update on public.ph4_notification_outbox to service_role;
create index ph4_outbox_pending on public.ph4_notification_outbox(available_at) where status='pending';
create function public.ph4_notification_event() returns trigger language plpgsql security definer set search_path='' as $$
declare cat text; sid uuid; eid text; r record;
begin
 eid:=tg_table_name||':'||new.id::text;
 if tg_table_name='attendance_records' then
 if new.status not in ('absent','late') then return new; end if;
 cat:='absence_late'; sid:=new.student_id; eid:=eid||':'||new.status::text;
 elsif tg_table_name='school_invoices' then
 if new.status not in ('issued','paid') then return new; end if;
 cat:=case when new.status='paid' then 'payment_receipt' else 'finance_due' end; sid:=new.student_id; eid:=eid||':'||new.status::text;
 elsif tg_table_name='evaluations' then
 if new.status not in ('published','locked') then return new; end if;
 cat:='info';
 elsif tg_table_name='messages' then
 if not new.is_announcement or new.status<>'published' or new.audience_scope not in ('school','class') then return new; end if;
 cat:='announcement';
 else return new;
 end if;
 for r in
 select distinct u.uid,st.id student_id from public.students st cross join lateral (values(st.user_id),(st.parent_user_id)) u(uid)
 where st.school_id=new.school_id and st.is_active and u.uid is not null and
 (case when tg_table_name='evaluations' then exists(select 1 from public.grades g where g.evaluation_id=new.id and g.school_id=st.school_id and g.student_id=st.id)
 when tg_table_name='messages' then (to_jsonb(new)->>'audience_scope'='school' or exists(select 1 from public.enrollments e where e.student_id=st.id and e.school_id=st.school_id and e.class_id=(to_jsonb(new)->>'target_class_id')::uuid and e.status='enrolled'))
 else st.id=sid end)
 loop
 insert into public.ph4_notification_outbox(school_id,recipient_user_id,student_id,category,event_key,channel)
 select new.school_id,r.uid,r.student_id,cat,eid,c from unnest(array['email','sms','push']) c
 where exists(select 1 from public.notification_preferences p where p.school_id=new.school_id and p.user_id=r.uid and p.category=cat and p.channel=c and p.enabled)
 on conflict do nothing;
 end loop;
 return new;
end $$;
revoke all on function public.ph4_notification_event() from public,anon,authenticated;
create trigger ph4_notify_attendance after insert or update of status on public.attendance_records for each row execute function public.ph4_notification_event();
create trigger ph4_notify_invoice after insert or update of status on public.school_invoices for each row execute function public.ph4_notification_event();
create trigger ph4_notify_evaluation after insert or update of status on public.evaluations for each row execute function public.ph4_notification_event();
create trigger ph4_notify_announcement after insert or update of status on public.messages for each row execute function public.ph4_notification_event();
