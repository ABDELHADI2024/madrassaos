-- SMS-FONCTIONNEL-001 (GRP-002) : get_group_consolidated_kpis référençait
-- school_invoices.amount_cents (colonne inexistante ; la colonne réelle est
-- total_cents) → consolidation groupe toujours en erreur 42703.
-- Compte aussi les inscriptions 'enrolled' en plus de 'active'.
create or replace function public.get_group_consolidated_kpis(p_group_id uuid)
returns table(school_id uuid, school_code text, school_name text, school_status text, student_count bigint, active_enrollment_count bigint, attendance_present_count bigint, attendance_total_count bigint, school_invoiced_cents bigint, school_paid_cents bigint)
language plpgsql stable security definer set search_path to ''
as $function$
begin
  if not public.has_group_access(p_group_id) then
    raise exception 'FORBIDDEN_GROUP_ACCESS';
  end if;

  return query
  select
    s.id as school_id,
    s.code as school_code,
    coalesce(s.commercial_name, s.name) as school_name,
    s.status::text as school_status,
    (select count(*) from public.students st where st.school_id = s.id) as student_count,
    (select count(*) from public.enrollments en where en.school_id = s.id and en.status in ('active','enrolled')) as active_enrollment_count,
    (select count(*) from public.attendance_records ar where ar.school_id = s.id and ar.status = 'present') as attendance_present_count,
    (select count(*) from public.attendance_records ar where ar.school_id = s.id) as attendance_total_count,
    coalesce((select sum(si.total_cents)::bigint from public.school_invoices si where si.school_id = s.id), 0::bigint) as school_invoiced_cents,
    coalesce((select sum(si.paid_cents)::bigint from public.school_invoices si where si.school_id = s.id), 0::bigint) as school_paid_cents
  from public.schools s
  where s.group_id = p_group_id
  order by coalesce(s.commercial_name, s.name);
end;
$function$;
