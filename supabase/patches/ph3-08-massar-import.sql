create function public.ph3_massar_import(p_school uuid,p_year uuid,p_rows jsonb,p_preview boolean default true) returns jsonb
language plpgsql security invoker set search_path=public as $$
declare r jsonb; n integer:=0; c uuid; s uuid; errors jsonb:='[]'; seen text[]:='{}'; k text; valid integer:=0; batch uuid;
begin
 if auth.uid() is null or not coalesce(public.has_permission(p_school,'students.write') or public.is_platform_admin(),false) or not coalesce(public.v4_module_enabled(p_school,'M11'),false) then raise exception 'FORBIDDEN'; end if;
 if p_preview is null or jsonb_typeof(p_rows) is distinct from 'array' then raise exception 'INVALID_INPUT'; end if;
 if jsonb_array_length(p_rows) not between 1 and 1000 then raise exception 'INVALID_SIZE'; end if;
 perform pg_advisory_xact_lock(hashtextextended(p_school::text,3108));
 if not exists(select 1 from public.academic_years where id=p_year and school_id=p_school and status<>'closed') then raise exception 'YEAR_SCOPE'; end if;
 for r in select value from jsonb_array_elements(p_rows) loop
 n:=n+1; k:=upper(trim(coalesce(r->>'massarCode','')));
 begin
 if k !~ '^[A-Z0-9]{5,30}$' or length(trim(coalesce(r->>'firstName',''))) not between 1 and 80 or length(trim(coalesce(r->>'lastName',''))) not between 1 and 80 then raise exception 'INVALID_ROW'; end if;
 if k=any(seen) then raise exception 'DUPLICATE_ROW'; end if;
 seen:=array_append(seen,k);
 if exists(select 1 from public.students where school_id=p_school and (upper(massar_code)=k or upper(external_id)=k or upper(matricule)=k)) then raise exception 'EXISTING_IDENTITY'; end if;
 select id into strict c from public.classes where school_id=p_school and academic_year_id=p_year and name=trim(r->>'classCode');
 if not p_preview then
 insert into public.students(school_id,class_id,matricule,external_id,massar_code,first_name,last_name) values(p_school,c,k,k,k,trim(r->>'firstName'),trim(r->>'lastName')) returning id into s;
 insert into public.enrollments(school_id,student_id,academic_year_id,class_id) values(p_school,s,p_year,c);
 end if;
 valid:=valid+1;
 exception when others then
 if not p_preview then raise; end if;
 errors:=errors||jsonb_build_array(jsonb_build_object('row',n+1,'code',case when sqlstate='P0001' then sqlerrm when sqlstate='P0002' or sqlstate='P0003' then 'CLASS_NOT_UNIQUE_OR_MISSING' else 'ROW_REJECTED' end));
 end;
 end loop;
 if not p_preview then
 insert into public.massar_import_batches(school_id,academic_year_id,import_mode,status,total_rows,valid_rows,rejected_rows,errors_summary,created_by) values(p_school,p_year,'strict','committed',n,valid,0,'[]',auth.uid()) returning id into batch;
 end if;
 return jsonb_build_object('valid',valid,'errors',errors,'batch',batch,'preview',p_preview);
end $$;
revoke all on function public.ph3_massar_import(uuid,uuid,jsonb,boolean) from public,anon,authenticated;
grant execute on function public.ph3_massar_import(uuid,uuid,jsonb,boolean) to authenticated;
