# Plan directeur ajusté — SF003-L01 → L18

Base : `05-PLAN-DIRECTEUR.md` du référentiel, ajusté par l'audit (dépendances et ordre confirmés par le code réel). Prompts exécutables : `../prompts/SF003-Lxx.md`.

## Ordre et dépendances
- **L01 Réconciliation** (cette mission) → fige la matrice 244 + 81 cibles et l'état DEV.
- **L02 Protection GitHub/environnements** avant toute mise à jour risquée : trancher la contradiction CI (règle AGENTS.md « aucun GitHub Actions » vs 5 workflows présents), retirer la clé publiable du `.bak`, protections de branche, miroir de sauvegarde, restauration testée. Décider explicitement du sort de `main` (actuellement branché sur DEV — le requalifier en production est interdit avant bascule).
- **L03 Anomalies fonctionnelles** (page Rôles vide, menus, landing groupe, erreurs génériques, flux e-mail d'invitation de bout en bout).
- **L04 Catalogue/modules** → **L05 Rôles/droits** → **L06 Moteur tâches/circuits** : cœur de la cible, dans cet ordre, sans deuxième système.
- **L07–L15** interfaces : parallélisables uniquement sur périmètres de fichiers disjoints (groupe / établissement-admin / pédagogie / finance-RH-services / portails / communication / mobile). Le mobile (L15) dépend des portails web figés (L11–L13).
- **L16 Recette multi-écoles** avant finalisation Super Admin.
- **L17 Super Admin INT1/INT2** puis **L18 Sécurité avancée** : aucun GO commercial avant L18 (MFA + restauration prouvées).

## Invariants de chantier
Protections essentielles continues (auth, isolation par école/famille/classe, séparation financière) ; migrations expand/contract seulement ; données jetables uniquement pour les tests ; les 3 écoles historiques et la production ne sont jamais touchées ; couleurs inchangées ; chaque lot = branche dédiée + PR + rapport + preuve + verdict avant merge.

## État au terme de l'audit (L01)
Matrice : 244 historiques (168 routes existantes / 14 absentes / 62 sans route) + 81 cibles nouvelles, 0 doublon. Moteur : primitives existantes suffisantes pour un delta minimal (détail `02-ARCHITECTURE-CIBLE.md`). Base DEV : 124 migrations appliquées, dérive bidirectionnelle à réconcilier (19 orphelines en base, 46 fichiers locaux non appliqués) avant tout `db push`. Circuits en données réelles : quasi nuls (`approval_requests`/`delegations`/`notifications_log` à 0 ligne) — la recette des circuits reste à faire aux lots L06+.
