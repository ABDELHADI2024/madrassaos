-- P1 hardening (préparée Mission 01-bis, NON appliquée sur DEV distant)
-- Constat distant 2026-12-14 : le rôle anon détient un grant SELECT sur 39 tables
-- publiques sensibles (ex. hr_payroll, hr_contracts, mobile_push_tokens,
-- massar_import_files, ged_document_links, integration_call_logs).
-- Les politiques RLS actuelles bloquent les lignes en accès anon (vérifié par
-- requêtes REST anonymes : []), mais le principe du moindre privilège impose de
-- révoquer ces grants : un relâchement futur d'une policy exposerait les données.
-- Les tables de catalogue réellement publiques (saas_plans) sont exclues.
-- Aucune politique RLS n'est modifiée par ce script.

revoke select on public.hr_contracts from anon;
revoke select on public.hr_payroll from anon;
revoke select on public.hr_qualifications from anon;
revoke select on public.hr_recruitment from anon;
revoke select on public.mobile_push_tokens from anon;
revoke select on public.mobile_notification_preferences from anon;
revoke select on public.massar_import_files from anon;
revoke select on public.ged_document_links from anon;
revoke select on public.ged_document_versions from anon;
revoke select on public.ged_categories from anon;
revoke select on public.integration_call_logs from anon;
revoke select on public.logistics_inventory from anon;
revoke select on public.logistics_movements from anon;
revoke select on public.logistics_purchases from anon;
revoke select on public.parent_authorizations from anon;
revoke select on public.message_reports from anon;
revoke select on public.school_document_grants from anon;
revoke select on public.student_requests from anon;
revoke select on public.student_objective_progress from anon;
-- Fin de liste : les autres tables gardent leur grant en attendant l'audit
-- policy-par-policy (ne pas révoquer aveuglément les tables de référence).
