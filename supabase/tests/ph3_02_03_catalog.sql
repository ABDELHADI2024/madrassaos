do $$
declare f regprocedure;
begin
 foreach f in array array['public.ph3_create_exam_session(uuid,uuid,text,text,text,date,date)'::regprocedure,'public.ph3_create_exam(uuid,uuid,uuid,uuid,uuid,text,date,time,time)'::regprocedure] loop
 if has_function_privilege('anon',f,'EXECUTE') or not has_function_privilege('authenticated',f,'EXECUTE') or (select prosecdef from pg_proc where oid=f) then raise exception 'Invalid RPC ACL: %',f; end if;
 end loop;
 if not (select relrowsecurity from pg_class where oid='public.facility_maintenance_requests'::regclass) then raise exception 'Missing RLS'; end if;
 if has_table_privilege('anon','public.facility_maintenance_requests','SELECT,INSERT,UPDATE,DELETE,TRUNCATE') or has_table_privilege('authenticated','public.facility_maintenance_requests','DELETE,TRUNCATE') then raise exception 'Invalid maintenance ACL'; end if;
 if not exists(select 1 from pg_trigger where tgrelid='public.facility_maintenance_requests'::regclass and tgname='maintenance_transition' and tgenabled='O') then raise exception 'Missing transition trigger'; end if;
end $$;