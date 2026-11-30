-- Remote migration 20260831142815 (finance_record_payment_rpc)
-- Source: supabase_migrations.schema_migrations, project zgdjnaycsydohikejskk
-- Extracted verbatim for versioning (V4). Do not edit: already applied remotely.

-- RPC atomique : enregistre un paiement et met à jour la facture dans la même transaction
create or replace function public.record_payment(
  p_school_id uuid,
  p_invoice_id uuid,
  p_amount_paid numeric,
  p_payment_method text,
  p_payment_date date,
  p_reference text,
  p_note text,
  p_recorded_by uuid
) returns jsonb
language plpgsql
security definer
set search_path = public
as $$
declare
  v_invoice invoices%rowtype;
  v_new_paid numeric;
  v_new_status text;
  v_payment_id uuid;
  v_receipt_no text;
  v_payment_count integer;
  v_school_ok boolean;
begin
  -- Vérifie que la facture appartient à l'école
  select exists(
    select 1 from public.invoices i
    where i.id = p_invoice_id and i.school_id = p_school_id
  ) into v_school_ok;

  if not v_school_ok then
    raise exception 'Facture introuvable pour cette école';
  end if;

  select * into v_invoice from public.invoices where id = p_invoice_id for update;

  if v_invoice.amount_paid + p_amount_paid > v_invoice.amount_due + 0.001 then
    raise exception 'Le montant payé dépasse le montant restant dû';
  end if;

  -- Compte les paiements précédents pour le n° de reçu
  select count(*) into v_payment_count
  from public.payments where invoice_id = p_invoice_id;

  v_receipt_no := coalesce(v_invoice.reference, 'INV')
    || '-R' || lpad((v_payment_count + 1)::text, 2, '0');

  -- Insère le paiement
  insert into public.payments (
    school_id, invoice_id, amount_paid, payment_method,
    payment_date, reference, note, recorded_by
  ) values (
    p_school_id, p_invoice_id, p_amount_paid, p_payment_method,
    p_payment_date, coalesce(p_reference, v_receipt_no), p_note, p_recorded_by
  ) returning id into v_payment_id;

  -- Met à jour la facture
  v_new_paid := v_invoice.amount_paid + p_amount_paid;
  v_new_status := public.invoice_status(v_invoice.amount_due, v_new_paid, v_invoice.due_date);

  update public.invoices
    set amount_paid = v_new_paid,
        status = v_new_status
  where id = p_invoice_id;

  return jsonb_build_object(
    'payment_id', v_payment_id,
    'receipt_no', v_receipt_no,
    'invoice_id', p_invoice_id,
    'invoice_reference', v_invoice.reference,
    'amount_paid', v_new_paid,
    'amount_due', v_invoice.amount_due,
    'remaining', greatest(0, v_invoice.amount_due - v_new_paid),
    'status', v_new_status
  );
end;
$$;

revoke all on function public.record_payment(uuid, uuid, numeric, text, date, text, text, uuid) from public;
grant execute on function public.record_payment(uuid, uuid, numeric, text, date, text, text, uuid) to service_role;
