do $$
declare t text;
begin
 foreach t in array array['exam_sessions','exams','massar_import_batches'] loop
 if not (select relrowsecurity from pg_class where oid=to_regclass('public.'||t)) then raise exception 'RLS missing %',t; end if;
 if has_table_privilege('anon','public.'||t,'SELECT,INSERT,UPDATE,DELETE,TRUNCATE,REFERENCES,TRIGGER') or has_any_column_privilege('anon','public.'||t,'SELECT,INSERT,UPDATE,REFERENCES') then raise exception 'Anonymous access %',t; end if;
 if has_table_privilege('authenticated','public.'||t,'DELETE,TRUNCATE') or has_column_privilege('authenticated','public.'||t,'school_id','UPDATE') then raise exception 'Unsafe mutation %',t; end if;
 if not has_table_privilege('authenticated','public.'||t,'SELECT') or not has_table_privilege('authenticated','public.'||t,'INSERT') then raise exception 'RPC prerequisite lost %',t; end if;
 end loop;
end $$;
