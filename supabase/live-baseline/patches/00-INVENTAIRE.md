# Lot A — Inventaire des correctifs SQL (live-baseline/patches)

## Contexte
- Dépôt : `ABDELHADI2024/madrassaos`
- Branche : `dev/kilo/chantier-01-cto-04` (commit `7ca67a63a43169d70ce6383606411d4e2d491991`)
- Nombre total de migrations : **47**
- Corrections identifiées (critères objectifs : `DROP POLICY` sur politique existante, `ALTER TABLE` sur table préexistante, ou nom `fix`/`correctif`) : **18**
- Corrections annoncées par le CTO : **19** (écart de 1 à confirmer avec le CTO)

## Critère de qualification d'une « correction »
Une migration est qualifiée de « correction » si elle remplit au moins l'une des conditions suivantes :
1. Contient `DROP POLICY IF EXISTS` sur une politique existante (remplacement/fix de RLS)
2. Contient `ALTER TABLE` sur une table créée par une migration antérieure (modification de schéma existant)
3. Le nom de fichier ou le contenu porte explicitement `fix` / `correctif` / `guard` / `harden` / `prevent` / `revoke` / `idempotent` / `remove_anonymous`

Les seules modifications de privilèges (`REVOKE`/`GRANT` sans autre changement) ne comptent pas comme correction.

## Liste des 18 corrections identifiées

| # | Ordre | Fichier | Type | Preuve (défaut corrigé) |
|---|-------|---------|------|-------------------------|
| 1 | 1 | `20260831132818_pedagogy_pillar_1_schema.sql` | security | 4 politiques RLS supprimées (remplacement) |
| 2 | 6 | `20260831153911_grading_school_scoped_rls.sql` | security | 2 politiques RLS supprimées |
| 3 | 8 | `20260831161318_fix_announcement_targets_rls.sql` | security | 1 politique supprimée + nom `fix` |
| 4 | 10 | `20261021122357_v1_memberships_and_remove_unconditional_school_access.sql` | security | 10 politiques supprimées + REVOKE/GRANT |
| 5 | 11 | `20261021122549_v1_tenant_rls_boundary_and_client_write_guards.sql` | security | 1 politique supprimée + `fix` + REVOKE/GRANT |
| 6 | 12 | `20261021122603_v1_tenant_policy_explicit_outer_school_reference.sql` | security | 1 politique supprimée |
| 7 | 13 | `20261021122811_v1_guarded_idempotent_school_payment_rpc.sql` | correction | nom `fix` + REVOKE/GRANT |
| 8 | 14 | `20261021122940_v1_academic_year_enrollment_guardian_foundations.sql` | correction | nom `fix` + REVOKE/GRANT |
| 9 | 18 | `20261021123752_v1_finance_role_isolation_and_ledger_write_lock.sql` | security | 2 politiques supprimées + REVOKE/GRANT |
| 10 | 19 | `20261021123835_v1_authorized_idempotent_invoice_creation.sql` | correction | nom `fix` + REVOKE/GRANT |
| 11 | 20 | `20261021123920_v1_remove_anonymous_security_definer_function_access.sql` | correction | nom `fix` + REVOKE/GRANT |
| 12 | 22 | `20261021145753_v1_school_class_student_guardian_rpcs.sql` | correction | nom `fix` + REVOKE/GRANT |
| 13 | 26 | `20261022111324_v1_superadmin_global_read_scope.sql` | security | 4 politiques supprimées |
| 14 | 35 | `20261022181646_v3_branding_prevent_revoked_membership_fallback.sql` | correction | nom `fix` |
| 15 | 42 | `20261129171244_v3_06_harden_anon_privileges.sql` | correction | nom `fix` + REVOKE/GRANT |
| 16 | 45 | `20261129180000_v4_01_security_core.sql` | security | 59 politiques supprimées + REVOKE/GRANT |
| 17 | 46 | `20261201074050_chantier01_commercial_workflow.sql` | security | 21 politiques supprimées + ALTER sur 4 tables SaaS + REVOKE/GRANT |
| 18 | 47 | `20261201180000_cto04_invitation_send_concurrency.sql` | security | 3 politiques supprimées + REVOKE/GRANT |

## Migration CTO04 — défaut corrigé
`20261201180000_cto04_invitation_send_concurrency.sql` contenait 3 fonctions `SECURITY DEFINER` (`saas_reserve_invitation_send`, `saas_complete_invitation_send`, `saas_release_invitation_send`) `GRANT`ées à `authenticated` sans vérification `is_platform_admin()`. Toute utilisateur authentifié pouvait manipuler les envois d'invitations.

**Correctif appliqué** : ajout de `IF NOT public.is_platform_admin() THEN RAISE EXCEPTION 'FORBIDDEN_PLATFORM_ADMIN_REQUIRED'; END IF;` en tête de chaque fonction.

## Consolidation
- Les 47 migrations sont encapsulées dans `supabase/baseline/schema.sql` (déjà généré, DEV-04).
- `supabase/live-baseline/patches/migration-analysis.json` contient l'analyse complète.
- Une installation vierge doit appliquer les 47 migrations dans l'ordre chronologique (ordre des noms de fichiers).

## Écart avec les 19 annoncées
18 corrections ont été identifiées de manière objective. La 19ème correction annoncée par le CTO n'a pas pu être isolée avec les critères objectifs disponibles. Elle nécessite une confirmation ou une liste explicite du CTO.
