-- ============================================================================
-- SMS PRO — Script de réconciliation DEV (CTO 04 — 15 correctifs)
-- À exécuter par le CTO sur Supabase DEV (sms-pro-dev / jnqxiggbzpbrbuydvlwf)
-- UNIQUEMENT sur une instance DEV isolée. NE JAMAIS exécuter sur SOURCE.
-- Ordre d'exécution : dans l'ordre des noms de fichiers (1 à 15).
-- ============================================================================

-- 1/15 : cto04-invitation-policy-fix.sql (remplace 20261201180000_cto04_invitation_send_concurrency.sql)
\ir 20261201180000_cto04_invitation_send_concurrency.sql

-- 2/15 : cto04-invitation-acl-hardening.sql
\ir 20261201180001_cto04_invitation_acl_hardening.sql

-- 3/15 : cto04-invitation-rpc-auth.sql
\ir 20261201180002_cto04_invitation_rpc_auth.sql

-- 4/15 : activation-trial-unassigned-record.sql
\ir 20261201180003_cto04_activation_guard.sql

-- 5/15 : activation-suspension-guard.sql (doublon fonctionnel de 4/15, conservé pour traçabilité)
\ir 20261201180004_cto04_activation_suspension_guard.sql

-- 6/15 : payment-subscription-missing-column.sql
\ir 20261201180005_cto04_payment_subscription.sql

-- 7/15 : invitation-terminal-state-audit.sql
\ir 20261201180006_cto04_invitation_terminal_audit.sql

-- 8/15 : invitation-reservation-mode-and-reconciliation.sql
\ir 20261201180007_cto04_invitation_reservation_mode.sql

-- 9/15 : role-permissions-strict-owner.sql
\ir 20261201180008_cto04_role_permissions_owner.sql

-- 10/15 : school-roles-restrict-system-mutations.sql
\ir 20261201180009_cto04_school_roles_restrict.sql

-- 11/15 : memberships-sensitive-role-guard.sql
\ir 20261201180010_cto04_memberships_role_guard.sql

-- 12/15 : delegation-effective-role-guard.sql
\ir 20261201180011_cto04_delegation_effective_role.sql

-- 13/15 : delegation-write-guards.sql
\ir 20261201180012_cto04_delegation_write_guards.sql

-- 14/15 : delegation-lifecycle.sql
\ir 20261201180013_cto04_delegation_lifecycle.sql

-- 15/15 : platform-admins-write-lock.sql
\ir 20261201180014_cto04_platform_admins_write_lock.sql

-- ============================================================================
-- Vérification post-exécution (à lancer manuellement par le CTO)
-- ============================================================================
-- SELECT count(*) AS tables_sans_rls FROM information_schema.tables
--   WHERE table_schema='public' AND table_type='BASE TABLE'
--   AND NOT EXISTS (SELECT 1 FROM pg_policies WHERE pg_policies.tablename=information_schema.tables.tablename);
-- SELECT proname, prosrc LIKE '%is_platform_admin()%' AS has_admin_guard
--   FROM pg_proc WHERE proname LIKE 'saas_%' OR proname LIKE 'tg_%' OR proname LIKE 'v4_%';
