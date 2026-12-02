-- supabase/audits/rpc_recette_tests.sql
-- Tests authentifies des RPC metier sur sms-pro-dev (axes 03/04 + axe 07).
-- Usage : SQL Editor ou execute_sql. Impersonation via request.jwt.claims.
-- Resultat : table temporaire results(label, pass, detail). 18/18 attendus.
-- Nettoyage : voir bloc final du rapport TOUR-2026-12-02-T4.

-- Fixtures de recette (a conserver, comptes de test uniquement) :
--   owner-a@recette.test (super_admin plateforme, owner ecole A) / Recette!2026
--   owner-b@recette.test (owner ecole B)                     / Recette!2026
--   Ecole Recette A (draft) + Ecole Recette B (draft) + annee 2026-2027

-- 1) contexte anon : prospect
SELECT public.v3_submit_saas_prospect('Ecole Recette T','Contact T','prospect@recette.test','0601010101','Casablanca');

-- 2) basculer en authenticated (owner A) puis enchainer :
SET LOCAL ROLE authenticated;
SELECT set_config('request.jwt.claims', '{"sub":"11111111-1111-4111-8111-111111111111","role":"authenticated"}', true);
SELECT set_config('request.jwt.claim.sub', '11111111-1111-4111-8111-111111111111', true);

-- conversions et workflows (sequence validee) :
--   saas_convert_prospect_to_school(prospect, 'Ecole Recette T','EPT','Casablanca')
--   saas_create_subscription_with_invoice(school, plan TRIAL-30D, current_date, current_date+30)
--   saas_transition_school_status(school, 'trial', 'Recette')   -- facture 0 MAD autorisee en trial
--   sms_open_school_cash_register(school, 10000)                -- 2e ouverture -> 'Register already open'
--   sms_create_school_invoice(school, student, year, 15000, due)  -- ordre: school, student, year !
--   sms_record_school_payment(school, year, invoice, 15000, 'cash', 'ESP-1', 'key') -- idempotent
--   sms_record_school_payment(... overpayment) -> 'Overpayment rejected'
--   sms_convert_admission(school, year, admission, class, NULL) x2 -> meme student_id
--   sms_review_attendance_justification(school, year, just, 'accepted') -> accepted/excused
--   u1 sur ecole B -> 'Cash register access denied' (isolation OK)
--   sms_close_school_cash_register(school, register, 10000) -> 'closed'
