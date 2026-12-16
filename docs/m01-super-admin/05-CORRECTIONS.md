# M01-05 — Corrections développées en M01

Branche : `feat/m01-super-admin-completion` (depuis main `f082c02`, rapports arch-027 récupérés sans le correctif MFA PR #29).

| # | Élément | Fichiers | Validation |
|---|---------|----------|------------|
| 1 | **M01-A Navigation INT1/INT2** : composant `PlatformNav` (libellés « Interface 1 — Console plateforme » / « Interface 2 — Établissements », `aria-current`), inséré sur INT1, INT2 et la fiche ; lien « Fiche établissement → » sur chaque carte INT2 | `components/platform-nav.tsx`, `platform/page.tsx`, `platform/schools/page.tsx` | Typecheck ✅ · Chromium local : nav visible sur INT1/fiche ✅ |
| 2 | **INT2-03 Fiche établissement** `/platform/schools/[id]` : en-tête (4 états, alertes), 6 onglets (vue d'ensemble, propriétaire & accès, préparation & ouverture, modules, abonnement & factures, support & historique), fil d'Ariane | `platform/schools/[id]/page.tsx` (nouveau) | Build ✅ · Chromium local : 6/6 onglets rendus, captures `recette-027/m01/` |
| 3 | **M01-D Examen d'ouverture** : demande de complément (catégories RPC exactes) + Approuver et activer (atomique), erreurs explicites (MFA, version changée, snapshot modifié, bloqueurs) | `platform/schools/[id]/actions.ts` (nouveau) | Typecheck ✅ · revu en code ; exécution réelle sur l'école « Recette Ouverture » : NOT TESTED (impact données, à faire en recette dédiée) |
| 4 | **M01-H Statut avec motif** : suspension/réactivation/archivage depuis la fiche (motif ≥3 car. pour suspendre/archiver, confirmation, audit) | même actions.ts | Typecheck ✅ ; effet runtime sur comptes école : NOT TESTED |
| 5 | **Modules depuis la fiche** : réutilise `saas_update_school_modules` + normalisation dépendances serveur (aucune duplication moteur) | même actions.ts | Typecheck ✅ |

Aucune migration SQL en M01 (RPC/tables existantes réutilisées). Aucun design/couleur modifié (classes Horizon existantes réutilisées). Aucun secret dans le code.
Tests : `pnpm typecheck` ✅ · `pnpm test` web 102/102 ✅ · `pnpm build:web` ✅ (route `/platform/schools/[id]` présente au manifest).
