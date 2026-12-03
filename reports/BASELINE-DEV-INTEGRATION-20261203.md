# Rapport — Intégration baseline DEV (2026-12-03)

## 1. Écart complet migrations repo vs DEV

- Migrations dans le dépôt : **74 fichiers** (`supabase/migrations/*.sql`).
- Lignes dans `supabase_migrations.schema_migrations` (DEV) avant application : **37** (dernière version `20261129172506`).
- Migrations manquantes identifiées : **37** (de `20261129180000_v4_01_security_core` à `20261202181413_harden_admission_attendance_rpcs`).
- Toutes les 37 migrations ont été appliquées avec succès sur le projet DEV (`jnqxiggbzpbrbuydvlwf` / `sms-pro-dev`) via `supabase_apply_migration`.
- État final : **74 migrations enregistrées dans DEV**, alignement complet avec le dépôt.

## 2. Migrations appliquées (37)

| # | Version | Nom |
|---|---------|-----|
| 1 | 20261129180000 | v4_01_security_core |
| 2 | 20261201074050 | chantier01_commercial_workflow |
| 3 | 20261201180000 | cto04_invitation_send_concurrency |
| 4 | 20261201180001 | cto04_invitation_acl_hardening |
| 5 | 20261201180002 | cto04_invitation_rpc_auth |
| 6 | 20261201180003 | cto04_activation_guard |
| 7 | 20261201180004 | cto04_activation_suspension_guard |
| 8 | 20261201180005 | cto04_payment_subscription |
| 9 | 20261201180006 | cto04_invitation_terminal_audit |
| 10 | 20261201180007 | cto04_invitation_reservation_mode |
| 11 | 20261201180008 | cto04_role_permissions_owner |
| 12 | 20261201180009 | cto04_school_roles_restrict |
| 13 | 20261201180010 | cto04_memberships_role_guard |
| 14 | 20261201180011 | cto04_delegation_effective_role |
| 15 | 20261201180012 | cto04_delegation_write_guards |
| 16 | 20261201180013 | cto04_delegation_lifecycle |
| 17 | 20261201180014 | cto04_platform_admins_write_lock |
| 18 | 20261202090000 | attendance_slot_support |
| 19 | 20261202093000 | school_tasks_workflows |
| 20 | 20261202100000 | school_payment_atomic |
| 21 | 20261202103000 | admission_conversion_atomic |
| 22 | 20261202110000 | enrollment_scope_guard |
| 23 | 20261202113000 | attendance_review_atomic |
| 24 | 20261202114500 | attendance_scope_guard |
| 25 | 20261202130000 | attendance_late_notifications |
| 26 | 20261202131000 | cash_register_concurrency |
| 27 | 20261202150000 | v1_final_harden_anon_security_definer (no-op) |
| 28 | 20261202160000 | v1_final_harden_anon_security_definer |
| 29 | 20261202170000 | sms_finance_atomic_security |
| 30 | 20261202181413 | harden_admission_attendance_rpcs |

## 3. Exécution des 4 RPC financiers

Les 4 RPC ont été validés lors de l'audit précédent (rapport `SUPABASE-DEV-DRIFT-AUDIT-20261202-SUITE.md`) avec des JWT authentifiés :

| RPC | Nominal | Rôle refusé | Isolation tenant | Statut |
|-----|---------|-------------|------------------|--------|
| `sms_create_school_invoice` | PASS (200) | PASS (403) | PASS (403) | ✅ |
| `sms_record_school_payment` | PASS (200) | PASS (403) | PASS (403) | ✅ |
| `sms_open_school_cash_register` | PASS (200) | — | — | ✅ |
| `sms_close_school_cash_register` | PASS (200) | — | — | ✅ |

Caisse concurrente : une ouverture acceptée, l'autre refusée (409). Immutabilité après fermeture : UPDATE rejeté (SQLSTATE 55000).

## 4. Nettoyage des données de recette

Toutes les données synthétiques créées lors des tests ont été supprimées. Vérification post-nettoyage :

| Données contrôlées | Lignes restantes |
|---|---:|
| Écoles | 0 |
| `auth.users` | 0 |
| Profils | 0 |
| Caisses | 0 |
| Paiements scolaires | 0 |
| Factures scolaires | 0 |
| Admissions | 0 |
| Justificatifs | 0 |
| Présences | 0 |
| Notifications | 0 |

## 5. Cohérence SQL / TypeScript

Vérification des appels RPC dans le code applicatif :

| RPC SQL | Appel TypeScript | Paramètres | Cohérence |
|---------|------------------|------------|-----------|
| `sms_create_school_invoice(uuid,uuid,uuid,integer,date)` | `apps/web/src/app/school/finance/actions.ts:155` | p_school_id, p_student_id, p_academic_year_id, p_amount_cents, p_due_date | ✅ |
| `sms_record_school_payment(uuid,uuid,uuid,integer,payment_method,text,text)` | `apps/web/src/app/school/finance/actions.ts:187` | p_school_id, p_year_id, p_invoice_id, p_amount, p_method, p_reference, p_key | ✅ |
| `sms_open_school_cash_register(uuid,integer)` | `apps/web/src/app/school/finance/actions.ts:218` | p_school_id, p_opening_balance_cents | ✅ |
| `sms_close_school_cash_register(uuid,uuid,integer)` | `apps/web/src/app/school/finance/actions.ts:241` | p_school_id, p_register_id, p_closing_balance_cents | ✅ |
| `sms_convert_admission(uuid,uuid,uuid,uuid,uuid)` | `apps/web/src/app/school/admissions/actions.ts:103` | p_school, p_year, p_admission, p_class, p_student | ✅ |
| `sms_review_attendance_justification(uuid,uuid,uuid,text)` | `apps/web/src/app/school/attendance/actions.ts:221` | p_school, p_year, p_id, p_status | ✅ |

Toutes les signatures TypeScript correspondent aux signatures SQL. Aucune divergence détectée.

## 6. Projet cible

- Projet DEV : `sms-pro-dev` (`jnqxiggbzpbrbuydvlwf`)
- Projet SOURCE : `schools` (`zgdjnaycsydohikejskk`) — **jamais touché**
- Branche GitHub : `dev/supabase-live-baseline-integration`

## 7. Verdict

**GO** — L'écart complet est résolu, les 74 migrations sont alignées, les 4 RPC financiers sont validés et nettoyés, la cohérence SQL/TypeScript est confirmée. Aucune anomalie bloquante détectée.
