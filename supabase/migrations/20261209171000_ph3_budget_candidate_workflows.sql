alter table public.school_budget_lines add column status text not null default 'draft' check(status in ('draft','approved')), add column approved_by uuid, add column approved_at timestamptz;
create policy ph3_budget_approve on public.school_budget_lines for update to authenticated using (auth.uid() is not null and public.v4_module_enabled(school_id,'M05') and (public.is_platform_admin() or public.has_permission(school_id,'finance.approve'))) with check (auth.uid() is not null and public.v4_module_enabled(school_id,'M05') and (public.is_platform_admin() or public.has_permission(school_id,'finance.approve')));
grant update(status) on public.school_budget_lines to authenticated;
create function public.ph3_budget_guard() returns trigger language plpgsql security invoker set search_path=public as $$
begin
 if auth.uid() is null or not coalesce(public.v4_module_enabled(old.school_id,'M05'),false) or not exists(select 1 from public.academic_years where id=old.academic_year_id and school_id=old.school_id and status<>'closed') then raise exception 'BUDGET_SCOPE'; end if;
 if old.status='approved' then raise exception 'BUDGET_LOCKED'; end if;
 if new.status='approved' then
 if not coalesce(public.is_platform_admin() or public.has_permission(old.school_id,'finance.approve'),false) or new.planned_cents is distinct from old.planned_cents or old.created_by=auth.uid() then raise exception 'APPROVAL_FORBIDDEN'; end if;
 new.approved_by:=auth.uid(); new.approved_at:=now();
 elsif not coalesce(public.is_platform_admin() or public.has_permission(old.school_id,'finance.write'),false) then raise exception 'WRITE_FORBIDDEN';
 end if;
 return new;
end $$;
create trigger ph3_budget_guard before update on public.school_budget_lines for each row execute function public.ph3_budget_guard();
create function public.ph3_candidate_guard() returns trigger language plpgsql security invoker set search_path=public as $$
begin
 if tg_op='INSERT' then if new.status<>'received' then raise exception 'INVALID_INITIAL_STATUS'; end if;
 elsif not ((old.status='received' and new.status='interview') or (old.status='interview' and new.status in ('accepted','rejected'))) then raise exception 'INVALID_TRANSITION'; end if;
 return new;
end $$;
create trigger ph3_candidate_guard before insert or update on public.hr_recruitment_candidates for each row execute function public.ph3_candidate_guard();
revoke all on function public.ph3_budget_guard(),public.ph3_candidate_guard() from public,anon,authenticated;
