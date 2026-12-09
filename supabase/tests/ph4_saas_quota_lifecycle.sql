do $$ begin
if (select count(*) from pg_trigger where tgname in ('ph4_students_quota','ph4_memberships_quota') and tgenabled='O')<>2 then raise exception 'QUOTA_TRIGGER_MISSING'; end if;
if has_function_privilege('anon','public.ph4_saas_renew(uuid,uuid)','EXECUTE') or has_function_privilege('authenticated','public.ph4_quota_guard()','EXECUTE') then raise exception 'ACL_FAILURE'; end if;
begin perform public.ph4_saas_renew(null,null); raise exception 'EXPECTED_DENIAL'; exception when raise_exception then if sqlerrm<>'FORBIDDEN' then raise; end if; end;
end $$;