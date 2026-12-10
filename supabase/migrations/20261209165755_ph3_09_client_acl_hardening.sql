-- PH3-09: remove anonymous and destructive client privileges.
do $$
declare t text; cols text; mutable text;
begin
 foreach t in array array['exam_sessions','exams','massar_import_batches'] loop
 select string_agg(quote_ident(attname),', ' order by attnum),string_agg(quote_ident(attname),', ' order by attnum) filter(where attname<>'school_id' and has_column_privilege('authenticated',attrelid,attnum,'UPDATE')) into cols,mutable from pg_attribute where attrelid=to_regclass('public.'||t) and attnum>0 and not attisdropped;
 execute format('revoke all privileges on table public.%I from public, anon',t);
 execute format('revoke all privileges (%s) on table public.%I from public, anon',cols,t);
 execute format('revoke delete, truncate, update on table public.%I from authenticated',t);
 execute format('revoke update (school_id) on table public.%I from authenticated',t);
 if mutable is not null then execute format('grant update (%s) on table public.%I to authenticated',mutable,t); end if;
 if has_table_privilege('anon','public.'||t,'SELECT,INSERT,UPDATE,DELETE,TRUNCATE,REFERENCES,TRIGGER') or has_any_column_privilege('anon','public.'||t,'SELECT,INSERT,UPDATE,REFERENCES') or has_table_privilege('authenticated','public.'||t,'DELETE,TRUNCATE') or has_column_privilege('authenticated','public.'||t,'school_id','UPDATE') then raise exception 'Residual privilege: %',t; end if;
 end loop;
end $$;
