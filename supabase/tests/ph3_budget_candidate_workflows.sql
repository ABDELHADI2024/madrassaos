do $$ begin
if (select count(*) from pg_trigger where not tgisinternal and tgenabled='O' and tgname in ('ph3_budget_guard','ph3_candidate_guard'))<>2 then raise exception 'Missing workflow triggers'; end if;
if has_function_privilege('anon','public.ph3_budget_guard()','execute') or has_function_privilege('authenticated','public.ph3_candidate_guard()','execute') then raise exception 'Trigger ACL'; end if;
if not has_column_privilege('authenticated','public.school_budget_lines','status','UPDATE') or has_column_privilege('authenticated','public.school_budget_lines','approved_by','UPDATE') then raise exception 'Budget ACL'; end if;
end $$;