# Rapport de recette E2E « École Démo » — SMS PRO / MadrassaOS

## 1. Contexte

- Dépôt : https://github.com/ABDELHADI2024/madrassaos (origin)
- Dossier local : `C:\Users\A\Desktop\sms dev` (déjà cloné, non re-cloné)
- Branche de référence connue : `dev/supabase-live-baseline-integration`
- SHA de référence vérifié : `5d7b64ca2335783ccb6a86538803104a47a1b38b`
- Branche de recette : `qa/ecole-demo-e2e` (créée depuis `origin/dev/supabase-live-baseline-integration`)
- Commit testé : `5d7b64ca2335783ccb6a86538803104a47a1b38b` — `fix(mobile): use Expo SDK 52 Metro monorepo defaults` (2026-12-03)
- Supabase DEV autorisé : `sms-pro-dev` (`jnqxiggbzpbrbuydvlwf`) ; projet SOURCE `schools` jamais touché.

Choix de branche : `git fetch origin --prune` exécuté. `origin/dev/supabase-live-baseline-integration` existe et pointe exactement sur le SHA de référence `5d7b64c` (0 ahead / 0 behind). La branche locale `qa/ecole-demo-e2e` est identique à ce SHA. `main` n'a pas été utilisée (écart constaté : `main` = 21 commits, intégration = 199 commits, divergence à 2026-12-01 ; l'intégration est la branche de référence documentée dans `PROJECT-STATUS.md`, et le rapport d'alignement DEV indique 74 puis 76 migrations appliquées sur `sms-pro-dev`). Aucun reset ni merge vers `main`/`dev`.

## 2. Environnement

- Node : v24.21.0 (>= 22 OK)
- pnpm : 11.2.2 (>= 10 OK ; packageManager 11.2.2)
- `pnpm install --frozen-lockfile` : OK (1084 packages, lockfile à jour)
- `pnpm typecheck` : 6/6 projets PASS, 0 erreurs
- Playwright : navigateurs installés (chromium, firefox, webkit)
- Serveur web local : `http://localhost:3000` (Next.js dev), démarré pour les vérifications, puis arrêté

## 3. Configuration Supabase DEV confirmée

- `NEXT_PUBLIC_SUPABASE_URL` (fichier local `apps/web/.env.local`, ignoré par Git, jamais affiché) pointe sur l'hôte `jnqxiggbzpbrbuydvlwf.supabase.co` = projet DEV `sms-pro-dev` attendu.
- Clé publique `anon` présente ; aucune clé `service_role` ; aucune écriture directe en base ; aucun contournement d'authentification.
- Connectivité vérifiée en lecture publique (`/rest/v1/saas_plans` : 200).
- Aucun secret, clé, token ou valeur de credential n'est affiché ni journalisé dans ce rapport.

## 4. Session authentifiée — BLOQUÉE

Aucun fichier de session disponible :
- `apps/web/.env.test.local` : absent
- `apps/web/playwright/.auth/owner.json` : absent
- `apps/web/tests/.auth/owner-state.json` : absent

Les tests E2E propriétaires (`owner-recette.spec.ts`, `e2e-owner-authenticated.spec.ts`, `global-setup.ts`) requièrent `E2E_OWNER_EMAIL` + `E2E_OWNER_PASSWORD` et s'auto-skipent en leur absence.

Conformément à la mission : aucun compte créé, aucun mot de passe réinitialisé, aucun contournement d'accès, aucune clé `service_role`, aucun email/SMS réel, aucune donnée personnelle saisie. La recette authentifiée est **BLOQUÉE** en attente d'une connexion manuelle du propriétaire du compte DEV (ou d'un flux d'invitation autorisé depuis `/platform`, qui déclenche un email externe — décision humaine requise, règle 7).

## 5. Carte du parcours (inspection statique, lecture seule)

| Étape | Route | Rôle requis | Données lues/écrites | Contrôle d'accès | Test existant | Statut automatisation | Verdict |
|---|---|---|---|---|---|---|---|
| Accueil public | `/` | public | lecture `saas_plans` | rendu serveur | — | réalisé (capture) | PASS |
| Login public | `/auth/login` | public | aucun (formulaire vide) | — | — | réalisé (capture) | PASS |
| Redirections auth | `/school/dashboard`, `/platform`, `/school/academics/years`, `/school/academics/classes`, `/school/admissions`, `/school/students`, `/school/finance/invoices`, `/school/finance/payments`, `/portal/parent`, `/portal/student`, `/portal/teacher` | authentifié | redirection vers `/auth/login` | middleware + `redirect()` server | — | réalisé (11/11) | PASS |
| Groupe scolaire | `/group` | public (mock) | aucune lecture Supabase | aucun | — | non automatisé | NOT IMPLEMENTED |
| Dashboard école | `/school/dashboard` | owner/autres | lecture élèves, classes, évaluations, justificatifs, factures, audit_logs | `requireSchoolContext` | `owner-recette.spec.ts` (visite + captures) | SKIP sans session | BLOCKED |
| Année scolaire | `/school/academics/years` | owner | lecture/écriture `academic_years` | `owner_user_id === user.id` | `phase-b-metier.spec.ts` (visite seule) | — | BLOCKED sans session |
| Classes | `/school/academics/classes` | owner (année active) | lecture/écriture `classes` | `requireSchoolContext` | `phase-b-metier.spec.ts` (visite seule) | — | BLOCKED sans session |
| Élèves | `/school/students` | authentifié | lecture `students` + `student_guardians` (compteur) | lecture réelle | `phase-b-metier.spec.ts` (visite seule) | écriture non testée | BLOCKED sans session |
| Admissions | `/school/admissions` | authentifié | lecture/écriture `admissions` | — | — | — | BLOCKED |
| Inscriptions | `/school/admissions/enrollments` | authentifié | lecture/écriture `enrollments` | — | — | — | BLOCKED |
| Factures | `/school/finance/invoices` | authentifié | lecture/écriture `school_invoices` (`createInvoice`) | RLS école | — | — | BLOCKED sans session |
| Paiements | `/school/finance/payments` | authentifié | lecture/écriture `school_payments` (`recordPayment`, clé idempotence) | RLS école | — | — | BLOCKED sans session (mode "en ligne" non déclenché) |
| Portail parent | `/portal/parent` | parent | MOCKÉ (Youssef/Sara Alami en dur) | aucune lecture Supabase | — | — | NOT IMPLEMENTED (mock) |
| Portail élève | `/portal/student` | élève (`user_id` lié) | lecture réelle (`students`, `homework_assignments`, `grade_entries`, `attendance_records`) | — | — | requiert relation valide existante | NOT TESTED |
| Portail enseignant | `/portal/teacher` | enseignant (`teacher_user_id`) | lecture réelle `timetable_slots` | — | — | requiert session enseignant | NOT TESTED |
| Platform Super Admin | `/platform` | `is_platform_admin === true` | lecture/écriture écoles, abonnements SaaS, invitations propriétaire | `rpc is_platform_admin` | — | — | BLOCKED (pas de session Super Admin ; `sendOwnerInvitation` = email externe) |

Détail des pages simulées :
- `/school/finance` (racine) : état client simulé uniquement (facture `inv-2026-001` en dur, aucun appel Supabase).
- `/group` : cartes en dur (École Al Madina, Lycée Horizon) — pas de lecture Supabase, pas de modèle d'adhésion/groupe réel.
- `/portal/parent` : données de démonstration en dur — ne compte pas comme validation live de Supabase.

## 6. Matrice des verdicts

| Scénario | Verdict | Motif |
|---|---|---|
| Contrôle d'accès non authentifié (redirections) | PASS | 11/11 routes protégées redirigent vers `/auth/login` (capture `03-redirects-login.png`) |
| Pages publiques (accueil, login) | PASS | Accessibles, aucun secret saisi (captures `01-landing-public.png`, `02-login-public.png`) |
| Page `/group` | NOT IMPLEMENTED | Données en dur, pas de lecture Supabase (capture `04-group-mock.png`) |
| Page `/school/finance` racine | NOT IMPLEMENTED | État client simulé (facture en dur) |
| Portail parent | NOT IMPLEMENTED | Données de démonstration en dur |
| Parcours propriétaire authentifié (année, classe, élève, facture, paiement) | BLOCKED | Aucune session propriétaire DEV disponible ; création de compte interdite |
| Portails élève / enseignant | NOT TESTED | Requèrent des relations élèves/enseignants existantes et valides |
| Platform / création « École Démo » | BLOCKED | Requiert session Super Admin ; `sendOwnerInvitation` déclenche un email externe (décision humaine, règle 7) ; aucun compte/API directe |

## 7. Données de recette créées

Aucune. Aucun compte « École Démo » n'a été créé dans Supabase DEV (aucune session propriétaire liée à l'école ; la vérification d'un éventuel doublon est impossible sans session). Aucune donnée personnelle n'a été saisie.

## 8. Preuves (captures expurgées)

Dossier : `reports/recette/ecole-demo/preuves/`
- `01-landing-public.png` — page d'accueil publique
- `02-login-public.png` — page de login (formulaire vide, aucune saisie)
- `03-redirects-login.png` — redirection des routes protégées vers `/auth/login`
- `04-group-mock.png` — page `/group` (cartes de démonstration en dur)

Aucune capture ne contient de secret, token, email personnel ou donnée personnelle.

## 9. Résumé

- PASS : 2 (contrôle d'accès non authentifié, pages publiques)
- NOT IMPLEMENTED : 3 (`/group`, `/school/finance` racine, `/portal/parent` — données mockées, pas de Supabase live)
- BLOCKED : 4 (parcours propriétaire, création « École Démo » via Platform, portails élève/enseignant sans relations valides, accès Platform)
- Aucune modification de code applicatif, migrations, permissions ou RLS n'a été effectuée. Aucune migration lancée.
- La recette authentifiée sur `sms-pro-dev` ne peut pas être exécutée tant qu'une session propriétaire DEV valide n'est pas disponible (connexion manuelle du propriétaire du compte, hors de ce rapport).
