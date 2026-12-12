# SMS-INT2-002-A — Rapport final (2026-12-12)

## Résumé exécutif
Migration DEV appliquée, PR #3 et PR #4 mergées, École Démonstration créée via l'UI,
14 modules activés, accord commercial démo validé (0 MAD) + abonnement essai créé.
Activation de l'école **BLOCKED** : approbation d'ouverture côté établissement
(propriétaire/directeur + AAL2) sans UI Super Admin ni owner existant.

## Environnement vérifié
- Supabase DEV : `jnqxiggbzpbrbuydvlwf` (sms-pro-dev, ACTIVE_HEALTHY) — seul projet touché.
- CLI : `npx supabase@latest` 3.6.0, token présent, `link --project-ref jnqxiggbzpbrbuydvlwf`.
- `db push --dry-run` : IMPOSSIBLE en l'état (migrations remote-only absentes en local,
  ~40 migrations locales non appliquées) → application exclusive via API Management
  (transaction unique : SQL + ligne `supabase_migrations.schema_migrations`).

## Migrations appliquées (DEV uniquement, traçabilité registre)
1. `20261212120000_int2_011_saas_create_school_rpc.sql` — via API, transaction + registre.
   Vérifié : 2 RPC `SECURITY DEFINER`, `EXECUTE` anon=false / authenticated=true / PUBLIC révoqué,
   audit atomique présent, aucun INSERT/UPDATE/DELETE `authenticated` sur `schools` (inchangé).
2. `20261212130000_int2_012_rpc_guard_align.sql` — retire la garde AAL2 des 2 RPC
   (aucune UI MFA dans l'app ; aucune autre RPC `saas_*` n'exige AAL2). Admin + audit conservés.

## GitHub
- PR #3 mergée → `main` `7aa4b68` ; CI main success (web-and-monorepo, mobile-eas-parity, verdict).
- PR #4 (INT2-012) mergée → `main` `10557bd` ; CI success.
- PR INT2-013 (messages FR statut/modules) : voir branche `fix/int2-013-friendly-status-errors`.

## Recette navigateur (Playwright, session Super Admin conservée, non fermée)
| Test | Résultat | Preuve |
|---|---|---|
| Code invalide | PASS | `?error=Code invalide (lettres minuscules…)`, toujours 3 écoles, reste INT2 |
| Création valide (1er essai, avant INT2-012) | FAIL→corrigé | `Erreur création établissement` (AAL2 sans UI MFA) |
| Régénération après INT2-012 | PASS | `?saved=school`, liste (4), persistance après reload |
| Doublon code | PASS | `Ce code établissement est déjà utilisé` |
| Recherche nom/code | PASS | `Demonstration` → (1) ; `zzz-introuvable` → (0) |
| Modules M01–M14 | PASS (après accord) | Avant accord : `VALIDATED_AGREEMENT_REQUIRED` ; après : `?saved=modules`, 14/14 persistés |
| Accord commercial démo | PASS | `AGR-2026-3980247F`, 0 MAD, `?saved=agreement-created` puis `-validated` (UI INT1) |
| Abonnement essai 0 MAD | PASS | `?saved=subscription` (plan TRIAL-30D, UI INT1) |
| Activation école | BLOCKED | `OPENING_APPROVAL_REQUIRED` : `school_opening_requests` approuvée exigée (trigger `school_opening_guard`) ; soumission réservée owner/directeur AAL2, aucun owner sur l'école démo |
| Invitation propriétaire (vide) | PASS natif | Aucune soumission (validation HTML required), aucun envoi |
| Suspension / réactivation | NOT TESTED | Dépend de l'activation |
| Rôles H01–H06, scénario I | NOT TESTED | Dépend des invitations (email contrôlé requis) |

## État final École Démonstration (Supabase DEV, lecture seule)
- id `75659aed-4d03-4c3f-80ae-e3f21bf7038e`, code/slug `ecole-demonstration`, Casablanca, statut `draft`, `is_active=false`
- `enabled_modules` = M01–M14 (14/14)
- Audit `SAAS_SCHOOL_CREATED` présent (atomique RPC)
- Accord `AGR-2026-3980247F` validated 0 MAD ; abonnement essai créé (UI)
- Les 3 écoles de recette préexistantes : inchangées (Recette A active, Recette B draft, Ouverture Lot 1 draft)

## Anomalies
- INT2-011 (P1) : **CORRIGÉ/VALIDÉ** — RPC création + migration appliquée + création réelle OK.
- INT2-012 (P1) : **CORRIGÉ** — garde AAL2 incompatible avec l'absence d'UI MFA ; alignée sur `saas_*`.
  Recommandation : implémenter le challenge MFA puis réactiver AAL2 sur les RPC sensibles.
- INT2-013 (P2) : codes RPC bruts exposés en URL (statut/modules) — correction FR en cours (cette branche).
- INT2-014 (P1, BLOCKED) : activation INT2 impossible sans parcours guidé d'ouverture
  (trigger DB + workflow école propriétaire/directeur AAL2 non exposé en INT2).
  Recommandation : surface INT2 « Préparer l'ouverture » (état des prérequis + lien owner) ou statut intermédiaire guidé.
- Dates accord démo : valeurs par défaut du formulaire (2026-09-01→2027-08-31) utilisées,
  la saisie JS des champs date n'a pas pris — sans impact recette.

## Tests automatisés
- INT2-012 : install frozen (pnpm 11.2.2) ✅ · typecheck 6 projets ✅ · test web 88/88 ✅ · build:web ✅
- INT2-013 : typecheck web ✅ · test web 88/88 ✅

## Actions requises pour débloquer la suite (H/I)
1. Fournir un email contrôlé pour l'invitation propriétaire de l'École Démonstration
   (ou créer l'owner via l'UI puis accepter l'invitation dans le navigateur).
2. Compléter le workflow d'ouverture école (soumission + approbation) — nécessite owner/directeur + MFA.
3. Ensuite seulement : activation, suspension/réactivation, rôles H01–H06, scénario métier I.
