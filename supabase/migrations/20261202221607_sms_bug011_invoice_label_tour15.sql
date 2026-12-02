-- Tour 15 - BUG-011 : le libellé saisi sur les factures établissement était perdu.
-- 1) la table school_invoices n'avait pas de colonne label ;
-- 2) sms_create_school_invoice n'acceptait pas de libellé ;
-- 3) le frontend insérait en direct (INSERT révoqué depuis BUG-002) avec des
--    colonnes inexistantes (label, amount_cents au lieu de total_cents).
-- Ajout additif : colonne label + paramètre optionnel p_label sur le RPC.
-- La numérotation via school_invoice_counters est conservée.

alter table public.school_invoices add column if not exists label text;

create or replace function public.sms_create_school_invoice(
  p_school_id uuid,
  p_student_id uuid,
  p_academic_year_id uuid,
  p_amount_cents integer,
  p_due_date date,
  p_label text default null
)
returns uuid
language plpgsql
security definer
set search_path to ''
as $function$
declare
  v_existing_max bigint;
  v_next bigint;
  v_invoice_id uuid;
  v_invoice_number text;
  v_label text;
begin
  if auth.uid() is null
     or not public.v4_has_role(p_school_id, array['owner','director','finance','school_admin'])
     or not public.v4_module_enabled(p_school_id, 'M05') then
    raise exception 'Invoice access denied' using errcode = '42501';
  end if;
  if p_school_id is null or p_student_id is null or p_academic_year_id is null
     or p_amount_cents is null or p_amount_cents <= 0 or p_due_date is null then
    raise exception 'Invalid invoice data' using errcode = '22023';
  end if;
  if not exists (
    select 1 from public.students s
     where s.id = p_student_id and s.school_id = p_school_id
  ) then
    raise exception 'Student does not belong to the school' using errcode = '22023';
  end if;
  if not exists (
    select 1 from public.academic_years ay
     where ay.id = p_academic_year_id and ay.school_id = p_school_id
  ) then
    raise exception 'Academic year does not belong to the school' using errcode = '22023';
  end if;

  v_label := nullif(btrim(coalesce(p_label, '')), '');
  if v_label is not null and length(v_label) > 200 then
    raise exception 'Invalid invoice label' using errcode = '22023';
  end if;

  select coalesce(max(substring(i.invoice_number from '([0-9]+)$')::bigint), 0)
    into v_existing_max
    from public.school_invoices i
   where i.school_id = p_school_id
     and i.invoice_number ~ '-[0-9]+$';

  insert into public.school_invoice_counters as c (school_id, last_number)
  values (p_school_id, v_existing_max + 1)
  on conflict (school_id) do update
     set last_number = greatest(c.last_number, v_existing_max) + 1
  returning last_number into v_next;

  v_invoice_number :=
    'INV-' || pg_catalog.upper(pg_catalog.substr(p_school_id::text, 1, 8))
    || '-' || pg_catalog.lpad(v_next::text, 6, '0');

  insert into public.school_invoices
    (school_id, academic_year_id, student_id, invoice_number, due_date, total_cents, paid_cents, status, label)
  values
    (p_school_id, p_academic_year_id, p_student_id, v_invoice_number, p_due_date, p_amount_cents, 0, 'issued', v_label)
  returning id into v_invoice_id;

  return v_invoice_id;
end;
$function$;
