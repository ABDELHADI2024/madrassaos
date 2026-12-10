do $$
declare f regprocedure:='public.ph3_generate_exam_seating(uuid,uuid)'::regprocedure; t text;
begin
 if has_function_privilege('anon',f,'EXECUTE') or not has_function_privilege('authenticated',f,'EXECUTE') or (select prosecdef from pg_proc where oid=f) then raise exception 'RPC ACL'; end if;
 foreach t in array array['exam_summons','exam_seating'] loop
 if has_table_privilege('anon','public.'||t,'SELECT,INSERT,UPDATE,DELETE,TRUNCATE') or has_table_privilege('authenticated','public.'||t,'UPDATE,DELETE,TRUNCATE') then raise exception 'Unsafe ACL %',t; end if;
 if not (select relrowsecurity from pg_class where oid=to_regclass('public.'||t)) then raise exception 'RLS missing'; end if;
 if (select count(*) from pg_policies where schemaname='public' and tablename=t and policyname in ('ph3_exam_read_boundary','ph3_exam_insert_boundary') and permissive='RESTRICTIVE')<>2 then raise exception 'Boundary missing'; end if;
 end loop;
 begin
 perform public.ph3_generate_exam_seating(null,null);
 raise exception 'Unexpected anonymous success';
 exception when raise_exception then if sqlerrm<>'FORBIDDEN' then raise; end if;
 end;
end $$;
