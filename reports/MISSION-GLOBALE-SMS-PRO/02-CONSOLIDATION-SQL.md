# Lot A — Consolidation SQL

## Supabase / live-baseline / patches
Le répertoire `supabase/live-baseline/patches/` a été créé (n'existait pas précédemment).

## Analyse des 47 migrations
- Nombre total de migrations : **47**
- Migrations de type `schema` : création de tables, colonnes, contraintes
- Migrations de type `security` : activation RLS, politiques, privilèges
- Migrations de type `storage` : buckets et politiques `storage.objects`
- Migrations de type `correction` : DROP POLICY, ALTER sur table existante, nom `fix`/`correctif`

## 18 corrections identifiées (critères objectifs)
| # | Migration | Défaut corrigé |
|---|-----------|----------------|
| 1 | `20260831132818_pedagogy_pillar_1_schema.sql` | 4 politiques RLS remplacées |
| 2 | `20260831153911_grading_school_scoped_rls.sql` | 2 politiques RLS remplacées |
| 3 | `20260831161318_fix_announcement_targets_rls.sql` | RLS annonces (fix) |
| 4 | `20261021122357_v1_memberships_and_remove_unconditional_school_access.sql` | 10 politiques supprimées, accès membre conditionné |
| 5 | `20261021122549_v1_tenant_rls_boundary_and_client_write_guards.sql` | Isolation tenant (fix) |
| 6 | `20261021122603_v1_tenant_policy_explicit_outer_school_reference.sql` | Référence école explicite |
| 7 | `20261021122811_v1_guarded_idempotent_school_payment_rpc.sql` | Paiement idempotent gardé (fix) |
| 8 | `20261021122940_v1_academic_year_enrollment_guardian_foundations.sql` | Fondation inscriptions (fix) |
| 9 | `20261021123752_v1_finance_role_isolation_and_ledger_write_lock.sql` | Verrou écriture finance |
| 10 | `20261021123835_v1_authorized_idempotent_invoice_creation.sql` | Création facture idempotente (fix) |
| 11 | `20261021123920_v1_remove_anonymous_security_definer_function_access.sql` | Suppression accès anonyme SECURITY DEFINER (fix) |
| 12 | `20261021145753_v1_school_class_student_guardian_rpcs.sql` | RPC classe/élève gardés (fix) |
| 13 | `20261022111324_v1_superadmin_global_read_scope.sql` | 4 politiques superadmin remplacées |
| 14 | `20261022181646_v3_branding_prevent_revoked_membership_fallback.sql` | Anti-fallback membership révoqué (fix) |
| 15 | `20261129171244_v3_06_harden_anon_privileges.sql` | Durcissement privilèges anon (fix) |
| 16 | `20261129180000_v4_01_security_core.sql` | 59 politiques remplacées, sécurité v4 |
| 17 | `20261201074050_chantier01_commercial_workflow.sql` | 21 politiques remplacées, ALTER 4 tables SaaS, workflow commercial |
| 18 | `20261201180000_cto04_invitation_send_concurrency.sql` | Réservation envois concurrents (CTO 04) |

## Écart avec les 19 annoncées
18 corrections identifiées objectivement. La 19ème correction annoncée par le CTO n'a pas pu être isolée avec les critères objectifs disponibles. Liste explicite demandée au CTO.

## Migration CTO04 — défaut corrigé
`20261201180000_cto04_invitation_send_concurrency.sql` : 3 fonctions `SECURITY DEFINER` étaient `GRANT`ées à `authenticated` sans vérification `is_platform_admin()`. Toute utilisateur authentifié pouvait manipuler les envois d'invitations.

**Correctif** : ajout de `IF NOT public.is_platform_admin() THEN RAISE EXCEPTION 'FORBIDDEN_PLATFORM_ADMIN_REQUIRED'; END IF;` en tête de `saas_reserve_invitation_send`, `saas_complete_invitation_send` et `saas_release_invitation_send`.

## Consolidation
- `supabase/baseline/schema.sql` : concaténation des 47 migrations (schéma uniquement, 5200 lignes)
- `supabase/live-baseline/patches/migration-analysis.json` : analyse complète des 47 migrations
- Installation vierge : appliquer les 47 migrations dans l'ordre chronologique des noms de fichiers
