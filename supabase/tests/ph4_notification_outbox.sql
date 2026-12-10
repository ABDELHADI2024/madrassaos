do $$ begin
if (select count(*) from pg_trigger where tgname in ('ph4_notify_attendance','ph4_notify_invoice','ph4_notify_evaluation','ph4_notify_announcement') and tgenabled='O')<>4 then raise exception 'MISSING_TRIGGER'; end if;
if has_table_privilege('anon','public.ph4_notification_outbox','SELECT') or has_table_privilege('authenticated','public.ph4_notification_outbox','INSERT') or has_function_privilege('authenticated','public.ph4_notification_event()','EXECUTE') then raise exception 'CLIENT_ACCESS'; end if;
if not (select relrowsecurity from pg_class where oid='public.ph4_notification_outbox'::regclass) then raise exception 'RLS_DISABLED'; end if;
end $$;