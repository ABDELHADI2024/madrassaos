-- Migration: invoice_status + 'overdue' and overdue marking RPC (tour 8)
-- Appliquee en DEV le 2026-12-02 (names: invoice_status_add_overdue, sms_mark_overdue_v2)
-- NOTE: ALTER TYPE ... ADD VALUE ne peut pas etre utilisee dans la meme transaction
-- que la nouvelle valeur : appliquer en deux temps si le type n'a pas encore 'overdue'.

DO $$ BEGIN
  IF NOT EXISTS (SELECT 1 FROM pg_enum e JOIN pg_type t ON t.oid=e.enumtypid
                 WHERE t.typname='invoice_status' AND e.enumlabel='overdue') THEN
    ALTER TYPE public.invoice_status ADD VALUE 'overdue';
  END IF;
END $$;

CREATE OR REPLACE FUNCTION public.sms_mark_overdue_school_invoices(p_school_id uuid, p_year_id uuid)
 RETURNS integer
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO ''
AS $function$
DECLARE
  v_count integer := 0;
  v_row record;
BEGIN
  IF auth.uid() IS NULL
     OR NOT public.v4_has_role(p_school_id, ARRAY['owner','director','finance','school_admin','secretary'])
     OR NOT public.v4_module_enabled(p_school_id, 'M05') THEN
    RAISE EXCEPTION 'Overdue access denied' USING ERRCODE = '42501';
  END IF;

  UPDATE public.school_invoices
     SET status = 'overdue'
   WHERE school_id = p_school_id
     AND academic_year_id = p_year_id
     AND status IN ('issued','partial')
     AND due_date < CURRENT_DATE;
  GET DIAGNOSTICS v_count = ROW_COUNT;

  FOR v_row IN
    SELECT i.id AS invoice_id, i.student_id, i.invoice_number, i.total_cents - i.paid_cents AS remaining_cents
      FROM public.school_invoices i
     WHERE i.school_id = p_school_id
       AND i.academic_year_id = p_year_id
       AND i.status = 'overdue'
       AND NOT EXISTS (
         SELECT 1 FROM public.notifications_log nl
          WHERE nl.school_id = i.school_id
            AND nl.student_id = i.student_id
            AND nl.type = 'finance_due'
            AND nl.message LIKE '%(' || i.invoice_number || ')%'
       )
  LOOP
    INSERT INTO public.notifications_log (id, school_id, student_id, type, message)
    VALUES (gen_random_uuid(), p_school_id, v_row.student_id, 'finance_due',
            'Relance: facture ' || v_row.invoice_number || ' echue, solde ' || v_row.remaining_cents || ' centimes. (' || v_row.invoice_number || ')');
  END LOOP;

  RETURN v_count;
END;
$function$;
