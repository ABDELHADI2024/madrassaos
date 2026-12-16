# M01-05 — Corrections développées en M01

Branche : `feat/m01-super-admin-completion` (depuis main `f082c02`, rapports arch-027 récupérés sans le correctif MFA PR #29).

| # | Élément | Fichiers | Validation |
|---|---------|----------|------------|
| 1 | **M01-A Navigation INT1/INT2** : composant `PlatformNav` (libellés « Interface 1 — Console plateforme » / « Interface 2 — Établissements », `aria-current`), inséré sur INT1, INT2 et la fiche ; lien « Fiche établissement → » sur chaque carte INT2 | `components/platform-nav.tsx`, `platform/page.tsx`, `platform/schools/page.tsx` | Typecheck ✅ · Chromium local : nav visible sur INT1/fiche ✅ |
| 2 | **INT2-03 Fiche établissement** `/platform/schools/[id]` : en-tête (4 états, alertes), 6 onglets (vue d'ensemble, propriétaire & accès, préparation & ouverture, modules, abonnement & factures, support & historique), fil d'Ariane | `platform/schools/[id]/page.tsx` (nouveau) | Build ✅ · Chromium local : 6/6 onglets rendus, captures `recette-027/m01/` |
| 3 | **M01-D Examen d'ouverture** : demande de complément (catégories RPC exactes) + Approuver et activer (atomique), erreurs explicites (MFA, version changée, snapshot modifié, bloqueurs) | `platform/schools/[id]/actions.ts` (nouveau) | Typecheck ✅ · revu en code ; exécution réelle sur l'école « Recette Ouverture » : NOT TESTED (impact données, à faire en recette dédiée) |
| 4 | **M01-H Statut avec motif** : suspension/réactivation/archivage depuis la fiche (motif ≥3 car. pour suspendre/archiver, confirmation, audit) | même actions.ts | Typecheck ✅ ; effet runtime sur comptes école : NOT TESTED |
| 5 | **Modules depuis la fiche** : réutilise `saas_update_school_modules` + normalisation dépendances serveur (aucune duplication moteur) | même actions.ts | Typecheck ✅ |

## M01-BIS (même branche, PR #30)

| # | Élément | Fichiers | Validation |
|---|---------|----------|------------|
| 6 | **T08 Rate-limit 429** : `session-view` ne crashe plus en 500 — dégradation gracieuse (retour null → login) sur 429, prédicat `isAuthRateLimit` testé. (Tentatives retirées après régression mesurée : retry immédiat = course de rotation ; `cache()` React = client figé entre requêtes ; middleware claims-first = tempêtes `refresh_token_already_used` — toutes retirées, middleware restauré à l'original) | `lib/session-view.ts`, `lib/session-view.test.ts` (nouveau) | Typecheck ✅ · Tests 106/106 ✅ (dont 4 nouveaux 429) · Build ✅ |
| 7 | **T02 Formulaire de création complet** : adresse, pays ISO, téléphone, nom commercial (INT1 + INT2) + schéma Zod + RPC étendue | `supabase/migrations/20261215170000_arch027_extend_create_school.sql` (appliquée DEV), `platform/actions.ts`, `platform/page.tsx`, `platform/schools/page.tsx` | Runtime : école créée, champs persistés, doublon refusé (SQL) |
| 8 | **T01 INT1-11 Paramètres** : section lecture seule (admins plateforme réels, offres SaaS, langues, sécurité) | `platform/page.tsx` | Build ✅ ; visibilité runtime perturbée par rate-limit |
| 9 | **T05 Mandats (fiche)** : proposer (agent directeur membre, anti-auto-mandat, insertion service-role) / révoquer (client utilisateur) | `schools/[id]/actions.ts`, `schools/[id]/page.tsx` | Cycle complet runtime prouvé (voir 04-) |
| 10 | **Grant RLS `v4_direct_roles`** : EXECUTE manquant pour `authenticated` (policies delegations en permission denied) — migration minimale alignée sur les fonctions `v4_*` sœurs | `supabase/migrations/20261215173000_arch027_grant_v4_direct_roles.sql` (appliquée DEV) | `has_function_privilege=true` vérifié ; approbation mandat débloquée |

Migrations M01-BIS appliquées sur **DEV uniquement** : `20261215170000` (extension création école), `20261215173000` (grant). Aucun design/couleur modifié. Aucun secret dans le code (scripts de test runtime locaux supprimés/nettoyés).
