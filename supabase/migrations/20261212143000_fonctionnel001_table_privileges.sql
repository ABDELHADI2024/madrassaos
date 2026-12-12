-- SMS-FONCTIONNEL-001 (FONC-008) : privilèges de table manquants en DEV.
-- Les policies RLS existent (ex. v3_academic_years_manage) mais les GRANT
-- sur les tables du périmètre école sont absents, d'où « permission denied
-- for table academic_years » (42501) sur tout INSERT authentifié.
-- La RLS reste l'unique garde métier ; aucun accès anon n'est ouvert.
do $$
declare t text;
begin
  foreach t in array array[
    'academic_years','classes','subjects','students','enrollments','admissions',
    'guardians','student_guardians','guardian_relationships','teachers','rooms',
    'timetable_slots','evaluations','grade_entries','attendance_records',
    'attendance_justifications','homework_assignments','homework_submissions',
    'report_card_snapshots','school_fee_schedules','school_invoices','school_payments',
    'school_expenses','school_cash_registers','school_documents','messages',
    'parent_authorizations','student_requests','class_subjects','class_subject_coefficients'
  ] loop
    if to_regclass('public.' || t) is not null then
      execute format('grant select, insert, update, delete on public.%I to authenticated', t);
    end if;
  end loop;
end $$;
