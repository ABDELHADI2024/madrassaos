# PH3-11 — Rapport de clôture provisoire
Date : 2026-12-09. Branche : feat/phase-3-business-completion.
Verdict : NO GO fusion — développement partiel, validation non terminée.

## Livraisons et écarts
| Mission | Livré | Reste |
|---|---|---|
| 00 | Inventaire 244 sous-modules | Réconciliation fonctionnelle exhaustive |
| 01 | Postes, affectations, migration DEV | Historique exhaustif, suppléances, workflows, tests |
| 02 | Calendrier examens, RPC DEV | Convocations, placement, anonymat, PV, autres écarts pédagogiques |
| 03 | Maintenance installations DEV | Autres écarts logistiques, tests métier |
| 04 | Budget prévisionnel DEV | Approbations, autres écarts financiers |
| 05 | Calendrier interne DEV | Diffusion familles, notifications, autres écarts |
| 06 | Candidatures DEV | Transitions strictes, autres écarts RH |
| 07 | Dashboard annuel, permissions, pagination factures (dd02f87b) | Rapports, objectifs, risques, validation des colonnes et permissions |
| 08 | Import CSV strict, export XLSX paginé, migration DEV 20261209165250 (1b9a41fd) | Aperçu interactif, XLSX import, partiel, GED, tests authentifiés |
| 09 | Contrôles locaux dans les nouvelles migrations | Audit transversal et sécurité fonctionnelle non terminés |
| 10 | Non terminé | Cohérence plateforme/groupe/école/famille et tests |
| 11 | Ce rapport provisoire | Certification finale |

## Preuves
Massar : migration appliquée avec succès sur DEV jnqxiggbzpbrbuydvlwf, test supabase/tests/ph3_08_massar.sql exécuté sans erreur (ACL uniquement). Les tests de catalogue précédents ne prouvent pas les parcours métier.
Dashboard : code publié, pas de nouvelle migration nécessaire.
## Conditions bloquantes
- Typecheck, lint, build, tests unitaires et intégration sur HEAD final : NOT TESTED dans cette intervention.
- Tests SQL métier avec fixtures isolées, HTTP JWT multi-rôles, import atomique, doublons, export >200, isolation, concurrence : NOT TESTED.
- Vérifier droits et colonnes du dashboard, exactitude financière, cohérence annuelle et limites RLS.
- Réconcilier migrations PH1/PH3 et inventaire DEV, vérifier deux reconstructions Factory, vérifier absence de contournement direct des RPC.
- Compléter les écarts du catalogue et PH3-09/10, recette navigateur quatre espaces.
- Ne pas fusionner main ni déployer production avant validation PH1 + PH3 et autorisation.
Aucune certification à 100 %. Aucun changement graphique demandé.

## Contre-audit PH3-09 et PH3-10
DEV : cinq fonctions ph3_* SECURITY INVOKER, aucune exécution anon; trois RPC authentifiées, deux triggers non exécutables directement. Six nouvelles tables RLS actives, aucun privilège table anon, DELETE/TRUNCATE authentifié ou UPDATE school_id constaté. FAIL : exams et exam_sessions ont des privilèges anon et destructifs authentifiés, school_id modifiable; politiques ALL incluent teacher. massar_import_batches : privilèges destructifs authentifiés et school_id modifiable, politique ALL manager/staff, garde module permissive. Risque de contournement RPC, non testé HTTP. Correctifs ACL et invariants SQL à réconcilier avec PH1 avant déploiement.

### Quatre espaces (inspection statique)
- Plateforme : auth.getUser et is_platform_admin avant requêtes; erreurs des requêtes et pagination globale à traiter.
- Groupe : contexte authentifié, RPC consolidation; fallback de lignes à zéro supprimé, alerte ajoutée. Les totaux vides doivent encore être masqués en cas d'erreur; contrôle groupe et refus explicite d'identifiant non autorisé à tester.
- Établissement : /school conserve school/year vers dashboard; vérification des permissions et colonnes du dashboard encore requise.
- Famille/élève : identité et contexte présents; parent paiements/justificatifs filtrés seulement par école, risque de mélange entre enfants; année et fallback classe historique à corriger avec PH1. Élève : année active et classe historique à réconcilier avec PH1. Aucun test navigateur ou JWT exécuté.

PH3-09 : audit catalogue exécuté, FAIL sur trois tables, non clôturé. PH3-10 : inspection statique et correction partielle, non clôturé. PH3-11 : rapport actualisé, NO GO fusion. Aucune écriture DEV dans cette intervention.

## Compléments du 9 décembre — état actualisé (prévaut sur les états précédents)
- PH3-09 : ACL exam_sessions/exams/massar_import_batches durcies sur DEV, migration 20261209165755, tests ACL PASS (f8819982). Contournements INSERT/UPDATE métier restent à traiter.
- PH3-02 : génération transactionnelle de convocations draft et placement dans salle planifiée, migration 20261209170808, actions et UI publiées, test catalogue et rejet sans identité PASS (2257ebd9). Diffusion, multi-salles, anonymat, PV et tests métier restent ouverts.
- PH3-04/06 : migration 20261209171000_ph3_budget_candidate_workflows.sql appliquée DEV (78c7042a), approbation distincte finance.approve, auto-approbation interdite, budget approuvé verrouillé, transitions RH received→interview→accepted/rejected imposées par trigger. Actions budget et interfaces publiées (bdad9f62,33b8400c,6188a11e). Test catalogue triggers/ACL PASS (6a22eab0), transitions réelles et permissions JWT NOT TESTED.
- PH3-10 : parent paiements via school_invoices!inner et justificatifs via attendance_records!inner filtrés école + élève avant pagination (f20f29ed). Pas de colonne student_id directe sur ces deux tables. Recette frères/sœurs, RLS HTTP et autres écarts quatre espaces NOT TESTED.
- PH3-11 : rapport actualisé. Toutes les missions restent partielles sauf livrables ponctuels explicitement validés. NO GO fusion : typecheck/build, tests métier SQL/JWT, recette navigateur, réconciliation PH1 et catalogue complet restent nécessaires. Aucun changement main, PH1, production ou palette.
