# Rapport Tour 13 — Consolidation des permissions, phase 2

**Date :** 2026-12-02 · **Environnement :** sms-pro-dev (Supabase `jnqxiggbzpbrbuydvlwf`) · **Verdict global : NO GO production**

## Verdict du tour : ✅ Livré et prouvé

## Travaux réalisés

### 1. Migration des 14 policies héritées vers le moteur v4 (axe 06, phase 2)
Migration `sms_permissions_policies_migration_tour13` (**DEV 20261202220503**, fichier `supabase/migrations/20261202220503_sms_permissions_policies_migration_tour13.sql`) :

| Table | Policy | Nouveau moteur |
|---|---|---|
| academic_years | v1_membership_read | v4_has_role (school_admin, director, staff, finance) |
| fee_class_prices | v1_finance_role_boundary | v4_has_role (finance, school_admin, director) |
| fee_class_prices | v1_finance_staff_select | v4_has_role (idem) |
| fee_types | v1_finance_role_boundary | v4_has_role (idem) |
| fee_types | v1_finance_staff_select | v4_has_role (idem) |
| guardian_relationships | v1_guardians_own_relationships | v4_is_member |
| invoices | v1_finance_role_boundary | v4_has_role (idem) |
| invoices | v1_finance_staff_select | v4_has_role (idem) |
| payments | v1_finance_role_boundary | v4_has_role (idem) |
| payments | v1_finance_staff_select | v4_has_role (idem) |
| platform_subscriptions | v1_subscription_school_read | v4_has_role (school_admin, director) |
| profiles | v1_profiles_authorized_select | v4_has_role (school_admin, director) |
| schools | v1_schools_authorized_select | v4_is_member(id) |
| v1_grade_revisions | v1_revision_school_management_read | v4_has_role (director, school_admin) |

Aucune policy ne lit plus directement `school_memberships` parmi ces 14 ; jeux de rôles inchangés.

### 2. Correctif découvert par la recette : lecture des factures par le propriétaire
La recette T8 a révélé que le **propriétaire de l'école ne voyait pas les factures** de son école : la policy permissive de lecture `v1_finance_staff_select` (invoices) n'incluait pas le rôle `owner` (résolu depuis `schools.owner_user_id` via `v4_direct_roles`). Correctif : migration `sms_owner_invoice_read_tour13` (**DEV 20261202220653**, fichier `supabase/migrations/20261202220653_sms_owner_invoice_read_tour13.sql`) — le rôle `owner` est ajouté à la liste. La frontière restrictive `v4_tenant_boundary` reste inchangée (aucun élargissement hors membres/admins plateforme).

## Preuve d'exécution (recette T13, transaction rollback, 0 résidu)

**9/9 PASS** :
- T1 finance lit invoices — PASS (seen=1)
- T2 finance lit fee_types — PASS (seen=1)
- T3 finance lit academic_years — PASS (seen=1)
- T4 staff lit academic_years — PASS (seen=1)
- T5 staff refusé sur invoices — PASS (seen=0)
- T6 guardian lit sa propre relation — PASS (seen=1)
- T7 guardian refusé sur fee_types — PASS (seen=0)
- T8 owner lit invoices — PASS (seen=1, après correctif)
- T9 étranger refusé sur profiles de l'école — PASS (seen=0)

Note : la lecture de `schools` par un étranger n'est pas un critère d'échec — le resolver public (établissements en trial/actifs, site public) expose volontairement certaines lignes.

## Propreté de l'environnement
Recette exécutée exclusivement en transaction avec `ROLLBACK` final : aucune fixture résiduelle dans DEV. Aucune donnée réelle manipulée. SOURCE non touchée.

## Écarts restants (P1-P3)
- **BLOQUÉ (Vibe desktop app requis)** : ~29 migrations présentes en DEV mais absentes de main (SQL non récupérable depuis la base) ; BUG-011/012 (frontend), BUG-014 (traductions FR/AR/EN), BUG-015 (régression TypeScript) — nécessitent `pnpm` en local ; PDF factures/reçus ; mobile ; UX/UI.
- Phase 3 consolidation (non démarrée) : ~22 usages `has_school_membership` dans les fonctions à migrer vers les fonctions v4 explicites ; ~17 fonctions `v1_*` branchées sur `school_memberships` ; puis gel des écritures directes sur la table.
- Verdict global inchangé : **NO GO production**.
