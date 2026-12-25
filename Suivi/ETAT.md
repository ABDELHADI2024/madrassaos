# Suivi mission globale DEV01→DEV14 — ETAT

## Base vérifiée (24/12/2026)

- Dépôt réel : `D:\madrassaos` (remote `https://github.com/ABDELHADI2024/madrassaos.git`), toplevel confirmé par `git rev-parse --show-toplevel`.
- `main` local = `origin/main` après `git fetch origin main` : `894fbcdf343c80ae8dd74e9578573a0972ecffa3` (0 ahead / 0 behind, working tree propre au départ).
- Worktree de travail : `D:\SMS-PRO-V01\madrassaos-travail`, branche locale `dev/dev01-dev14-socle` depuis `894fbcd`. `main` non modifié.
- **Aucun push, aucune PR, aucun déploiement, aucune migration distante** : la mission globale exige une autorisation explicite distincte pour tout push ; elle prime donc sur la règle « push automatique » de AGENTS.md pour cette mission. Commits **locaux uniquement**.
- Références DEV00 lues depuis `D:\SMS-PRO-V01\DEV00-extrait\` (01-Comparaison.csv, 02-Catalogue.csv, 03-Controle-lecture.sql, 04-Plan-146-ecrans.csv, 05-Recette-19.csv, 06-Recette-27-roles.csv, 07-Recette-20-circuits.csv, PROMPT-DEV01.md, SMS-PRO-DEV00.md/.html).
- AUD09 : `SMS-PRO-AUD09.zip` SHA-256 = `ddc94b587a2246864684b48291cd7511451d7da5bd379e6c1bfc20f04cba13c5` — **conforme**. Extrait en lecture séparée dans `DEV00-extrait\aud09-extrait\`.
- `SMS-PRO-DEV01-RETOUR.zip` (Bureau, 53 entrées) examiné comme complément facultatif : **aucun script exécuté, aucune migration appliquée** depuis ce zip.

## Mesures réelles avant / après modification (pnpm 11.2.2 via npx, Node v26.15.0)

| Contrôle | Avant (base 894fbcd) | Après (branche dev01) |
|---|---|---|
| Install `--frozen-lockfile` | OK 1085 paquets | inchangé |
| `pnpm typecheck` | PASS 6/6 | **PASS 6/6** |
| `pnpm test` | PASS 312 (types 5, domain 104, i18n 2, mobile 21, web 180) | **PASS 318** (domain 105, web 185) |
| `pnpm lint` (web) | PASS 0 erreur / 197 warnings | **PASS 0 erreur / 197 warnings** |
| `pnpm build:web` | PASS Next 15.5.29, 94 pages | **PASS, 95 pages** (+ page demandes personnelles) |
| `scripts/check-v4-routes.mjs` (sans session) | 89/94 (5 publics en échec) | **95/95 PASS** après correctifs |

Journaux : `Suivi/test-final.log`, `Suivi/lint-final.log`, `Suivi/build-final.log`, `Suivi/routes-final.log`.

## DEV01 — Réconciliation des 23 écarts (preuve réelle)

- Outil : `scripts/dev01-reconcile-ecarts.mjs` (rejeu statique des migrations locales vs les 69 couples de `03-Controle-lecture.sql`).
- Migrations locales seules : **59/69 couples présents** ; les 10 restants sont les colonnes de base de `schools`/`profiles` définies par le stub baseline CI (`supabase/baseline/00_missing_tables_stub.sql`) — **union = 69/69** après ajout de `schools.city`.
- **Correctif ajouté** : migration `20261224120000_dev01_reconcile_schools_city.sql` (`schools.city`, seul couple absent des migrations **et** du stub ; présent dans le snapshot live-baseline et sélectionné par `/platform/schools`), inscrite au plan vérifié `supabase/baseline/verified-post-checkpoint.txt`.
- **Rejeu réel sur base locale isolée** (PGlite/PostgreSQL WASM, harnais `Suivi/harnais-pglite-replay.mjs`, journal `Suivi/replay-pglite-full.log`) :
  - Restauration du snapshot `restore-dev-v2.sql` : **PASS** (adaptations harnais documentées : rôles Supabase standards, schémas auth/storage minimaux, privilège PG17 `MAINTAIN` retiré des GRANT, extensions pgcrypto/uuid-ossp omises car non utilisées par le dump, extension vector réelle).
  - Plan vérifié (52 migrations d'origine + 2 nouvelles DEV01/DEV02 = 54) : **51/54 PASS**. Échecs : `20261202214806_sms_storage_hardening_tour11.sql`, `20261202221607_sms_bug011_invoice_label_tour15.sql`, `20261203000000_p1_cash_reconciliation.sql` — erreurs internes du moteur WASM (« table index is out of bounds », « Maximum call stack size exceeded ») sur des fichiers SQL simples ; **à confirmer sur PostgreSQL 17 réel (CI `postgres-factory`)** avant de conclure à un défaut des migrations.
  - Contrôle DEV00 (`03-Controle-lecture.sql`) sur la base reconstruite : **0 écart** (`Suivi/dev00-controle-sur-base-reconstruite.json`).
  - Tests RLS fonctionnels du dépôt (`supabase/tests/sec_eleve_functional/` : bootstrap, fixtures, T01–T06, T07–T12, C01–C03, webhook) : **tous PASS** en identité simulée JWT locale, dont les refus inter-écoles (T03 school).
- **Correctif code DEV01** : `apps/web/src/lib/school-context.ts` déterminait le Super Admin par `platform_admins` **ou** `profiles.role === 'super_admin'` (privilège depuis un indicateur de profil, contraire à DEV00). Autorité unique désormais : RPC `is_platform_admin()` (même source que middleware/session-view/group-context). Requête redondante retirée aussi de `mfa-guard.ts`. Test de régression : `school-context.test.ts` (5 tests, dont « profil super_admin sans RPC valide = aucun privilège »).
- **Correctif robustesse (base indisponible)** : `/`, `/auth/accept-invitation`, `/auth/set-password` renvoyaient **500** sans configuration Supabase (création de client non gardée). Désormais : page publique dégradée / redirection login, aucune autorisation implicite. Le script `check-v4-routes.mjs` accepte le 307 des pages d'auth qui redirigent par conception sans session.

## DEV02 — Tranche livrée et prouvée

- Règle de mandat dans `@sms-pro/domain` (`evaluateExpenseApprovalMandate`) + tests : **9 999 MAD admis / 10 000 et 10 001 MAD refusés** (plafond exclusif 1 000 000 centimes, ex. Ahmed), auto-approbation refusée, détenteur finance direct non plafonné. Tests : `finance.test.ts` (8 PASS).
- Migration `20261224121000_dev02_expense_mandate_and_personal.sql` (appliquée PASS sur base reconstruite, inscrite au plan vérifié) :
  - `delegations.max_amount_cents` (plafond exclusif, NULL = sans plafond) ;
  - `sms_approve_school_expense` refuse (`42501`) les montants ≥ plafond pour un approbateur sous délégation sans rôle finance direct — la séparation demandeur/valideur et l'audit existants sont conservés ;
  - `sms_create_personal_school_expense` : dépôt par un membre actif (ex. R21) sans droits finance globaux, `requested_by = auth.uid()` forcé, audit `EXPENSE_CREATED_PERSONAL`.
- UI : page `/school/finance/expenses/personal` (« Mes demandes », liste limitée à `requested_by = utilisateur`) + action serveur `createPersonalExpense`.
- **Non prouvé (honnête)** : la sonde SQL bout-en-bout Ahmed (approbation 9 999 acceptée / 10 000 refusée en base réelle via rôles JWT) est **NON TESTÉE** — limites du harnais PGlite après la phase RLS (registre bootstrap illisible, cf. `Suivi/harnais-pglite-replay.mjs`). CIRC-15 (congés personnels) non traité dans cette tranche.

## Lots DEV03→DEV14 — État réel au terme de cette session

Le dépôt `main@894fbcd` contient déjà l'essentiel des écrans/actions des lots 03→12 (historique des branches lots 03–15 intégrées) : 94 pages compilées, ~185 tests web, 170 migrations. Cette session n'a **pas** rejoué les 27 rôles / 20 circuits / 19 recettes avec de vrais comptes de test (aucun Supabase Auth local : Docker/Supabase CLI absents de la machine), donc ces lots sont classés **partiels, preuves navigateur bout-en-bout NON TESTÉES** — voir `Suivi/couverture.csv` (une ligne par lot DEV00→DEV14, avec preuve et limite).

## Verdicts (séparés)

1. **Couverture fonctionnelle complète : NON.** Preuves partielles seulement (unitaires, rejeu SQL local, routes sans session). Les matrices 27 rôles / 20 circuits / 19 recettes / 146 écrans restent à rejouer avec comptes fictifs locaux.
2. **Version candidate prête : NO GO.** Conditions de levée : (a) autorisation de push explicite + CI `postgres-factory` verte sur PostgreSQL 17 (trancher les 3 migrations en échec harnais) ; (b) Supabase local Docker démarré pour rejouer bootstrap RLS + sonde DEV02 Ahmed + connexions réelles des 27 rôles ; (c) recette navigateur 375 px / clavier / impression (DEV13) ; (d) décisions propriétaire A01/A02 (restées fermées par défaut, conforme).
3. **Mise en production : NON DÉPLOYÉ.** Aucun push, aucune migration distante, aucun déploiement effectué dans cette mission.

## Prochaine action exacte

1. Autoriser (ou non) le push de la branche `dev/dev01-dev14-socle` ; si oui, lancer manuellement le job `postgres-factory` (workflow_dispatch) et joindre le journal.
2. Démarrer Supabase local (Docker), rejouer `supabase/tests/sec_eleve_functional/` + la sonde DEV02, puis la recette 27 rôles.
3. Trancher A01/A02 côté propriétaire avant toute ouverture des réservations anticipées / premier mandat groupe.

## Reprise après correctif reprise.patch (24/12/2026, session 2)

- `reprise.patch` retrouvé dans `D:\SMS-PRO-V01\`, SHA-256 **conforme** (`878489e6…`), `git apply --check` puis `git apply` OK sur `d480c50`, commit local **`61c67e0`**. Contenu : congés/dépenses personnels (migration `20261224130000_personal_requests.sql`, page Mes congés, liens tableau de bord, durcissement décision RH).
- **Rejeu PGlite réel** (`@electric-sql/pglite@0.3.15`, `RUN_RLS=1`, harnais du dépôt) : **83/83 migrations PASS** (plan vérifié complet, `personal_requests.sql` inclus), **contrôle DEV00 = 0 écart**, **RLS sec_eleve PASS** (bootstrap, fixtures, T01–T12, C01–C03, webhook) et **`personal_requests.sql` PASS**. Les 3 migrations en échec sur l'ancien harnais 0.2.17 passent sur 0.3.15 : c'était bien une limite du harnais WASM, pas des migrations.
- **Écrans complétés** : 62 écrans manquants créés (DEV03 SaaS INT1, DEV04 écoles+onglets, DEV07 enseignant, DEV11 groupe, DEV12 portails parent/élève) — commits `d29258c` puis `cd7cdce`. Pages SaaS/groupe/enseignant connectées aux tables Supabase (prospects, plans, abonnements, factures SaaS, écoles) ; pages portails DEV12 en structure de base (données réelles à brancher écran par écran, **NON TESTÉES** en navigation authentifiée). Les 6 onglets école du plan (`?tab=…`) sont réalisés en sous-routes dédiées (`overview/owner/opening/modules/billing/support`).
- **Contrôles finaux** : typecheck **PASS** (6/6), tests **318 PASS**, lint web **0 erreur / 375 warnings**, build **PASS**, routes **159/159 PASS** sans session (`Suivi/routes-final2.log`). Journaux : `typecheck-gen.log`, `test-gen.log`, `build-gen2.log`, `lint-final2.log`.
- **Reste NON TESTÉ** : navigation authentifiée réelle des 27 rôles (pas de Supabase Auth local), branchement données des pages portails squelettiques, recette mobile 375 px/clavier/impression, circuits bout-en-bout avec comptes fictifs. Verdicts inchangés : couverture incomplète, **NO GO** production, **NON DÉPLOYÉ** (aucun push).
