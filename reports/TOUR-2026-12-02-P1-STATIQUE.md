# RAPPORT DE TOUR — 2026-12-02 — Priorité 1 (statique)

## Verdict : **NO GO production** (inchangé)

## Travaux réalisés (preuves)
- Commit de ce rapport sur `main` (voir SHA du commit ci-dessous, daté 2026-12-02).
- Audit statique de la chaîne de migrations `supabase/migrations` (46 fichiers) effectuée depuis le dépôt GitHub `ABDELHADI2024/madrassaos`, branche `main`.

### Axe 02 — Fonctions SECURITY DEFINER accessibles à anon (audit statique)
Périmètre analysé :
- `20261129171204_v3_04_security_rls_and_functions.sql` : 7 helpers SECURITY DEFINER (`is_platform_admin`, `is_aal2_verified`, `has_school_membership`, `is_school_owner`, `has_school_role`, `is_parent_of_student`, `is_student_self`), `search_path = public`.
- `20261129171244_v3_06_harden_anon_privileges.sql` : `REVOKE ALL ON ALL TABLES FROM anon`, SELECT public limité à `saas_plans`, et REVOKE EXECUTE anon sur les 7 helpers ci-dessus.
- `20261129180000_v4_01_security_core.sql` : 12 helpers `v4_*` SECURITY DEFINER avec `search_path = ''` (bonne pratique), revocation `FROM PUBLIC, anon, authenticated` puis GRANT à `authenticated` via boucle dynamique.
- `20261201074050_chantier01_commercial_workflow.sql` : 5 RPC métier (`saas_transition_school_status`, `saas_record_payment`, `saas_create_subscription_with_invoice`, `saas_convert_prospect_to_school`, `saas_manage_owner_invitation`) SECURITY DEFINER, REVOKE PUBLIC + GRANT authenticated uniquement.

**Conclusion statique** : aucune fonction SECURITY DEFINER n'est exécutable par `anon`/`public` dans la chaîne de migrations. ⚠️ Réserves :
1. La revocation V4 repose sur une liste dynamique (format string) : la couverture exacte doit être vérifiée **en base**, pas seulement dans le SQL.
2. `20261201074050_chantier01_commercial_workflow.sql` est **présent dans GitHub mais NON appliquée à sms-pro-dev** (confirmé par PROJECT-STATUS.md). Les RPC saas_* du chantier 01 n'existent donc pas encore en DEV.

### Axes 01, 03, 04 — Statut : **BLOQUÉS (accès base manquant)**
- **Axe 01** : comparaison schéma migrations vs sms-pro-dev impossible sans accès à la base. Le dépôt contient déjà des scripts d'aide (`check-schema.js`, `check-migrations.js`) et une branche `dev/supabase-live-baseline`, mais l'état live de DEV n'est pas vérifiable depuis ici.
- **Axe 03** : tests HTTP authentifiés des RPC (conversion admission, validation justificatif, paiement scolaire) impossibles sans URL + clé (service_role pour setup) et comptes de recette.
- **Axe 04** : cycle ouverture/fermeture caisse sur DEV impossible sans accès base.

## Blocage à lever (P1)
Fournir l'un des accès suivants pour sms-pro-dev :
- URL projet + clé `service_role` (usage script uniquement, jamais commitée), ou
- connecteur Supabase, ou
- exécution des requêtes de contrôle fournies par l'agent puis copie des sorties.

## Écarts restants
- P1 : 01/03/04 bloqués (accès base).
- P1 : migration chantier 01 non appliquée en DEV.
- P2 : audit "présence GitHub ≠ appliqué en DEV" pour les 45 autres migrations (nécessite accès base).

## Commit du rapport
Fichier : `reports/TOUR-2026-12-02-P1-STATIQUE.md`
