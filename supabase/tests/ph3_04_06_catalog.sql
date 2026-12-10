do $$
declare t text;
begin
 foreach t in array array['school_budget_lines','school_calendar_events','hr_recruitment_candidates'] loop
 if not exists(select 1 from pg_class where oid=to_regclass('public.'||t) and relrowsecurity) then raise exception 'Missing RLS %',t; end if;
 if has_table_privilege('anon','public.'||t,'SELECT,INSERT,UPDATE,DELETE,TRUNCATE') or has_table_privilege('authenticated','public.'||t,'DELETE,TRUNCATE') then raise exception 'Invalid ACL %',t; end if;
 if has_column_privilege('authenticated','public.'||t,'school_id','UPDATE') or has_column_privilege('authenticated','public.'||t,'created_by','INSERT,UPDATE') then raise exception 'Identity mutable %',t; end if;
 if (select count(*) from pg_policy where polrelid=to_regclass('public.'||t))<>3 then raise exception 'Invalid policies %',t; end if;
 end loop;
end $$;