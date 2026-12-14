# RAPPORT DE CLÔTURE — Mission 01 / 01-bis (2026-12-14)

- SHA initial (main) : `f082c02a500300cf77c27d8349dcb328d91c76cf` (inchangé, vérifié par fetch).
- SHA final (branche `fix/mission-01-operational-stabilization`) : `5b2707b7ff2ecce4f4e0502914cf160d931561fb` **publié et identique local/distante** (push réussi après ajout du scope `workflow` au token `gh`).
- Commits publiés : `d2071db` docs M00 · `fa32ac3` lint+CI · `664a0d3` docs M01 · `359a872` arbitrage AGENTS.md/CI + factory SQL en PR · `5b2707b` clôture 01-bis — aucun reset/force-push.
- Lien PR : https://github.com/ABDELHADI2024/madrassaos/pull/28 (ouverte, **non mergée**).
- CI sur SHA `5b2707b` — toutes **success** : SMS PRO validation (push) run 49288756181 https://github.com/ABDELHADI2024/madrassaos/actions/runs/49288756181 (validate ✓ 1m30s, mobile ✓ 1m36s) ; Phase 1 validation (PR) run 49288781507 ✓ ; Web+Mobile dependency validation (PR) run 49288781475 ✓ ; SMS PRO validation (PR) run 49288781602 — voir PR #28 pour le détail. HTTP authentifié skippé en CI (secrets `SMS_HTTP_TEST_*` non configurés, notice explicite du workflow).

## Résultats prouvés
- Tests : 228/228 PASS (M01, exit 0) ; typecheck 6/6 et build web PASS (M00, code applicatif inchangé) ; ESLint web 0 erreur/91 warnings.
- Serveur local : `next dev -p 3100` avec `apps/web/.env.local` (URL DEV `jnqxiggbzpbrbuydvlwf` + clé publishable publique, fichier **vérifié ignoré par Git**) → `GET /auth/login 200`, page de connexion servie, aucun crash SSR observé.
- Supabase DEV : `/auth/v1/health` 200 ; anon refusé (401/42501) sur profiles/schools (M01).

## BLOCKED (actions propriétaire indispensables)
1. **GitHub** : installation GitHub CLI via winget en cours (MSI actif, UAC à accepter si demandé) ; puis `gh auth login --hostname github.com --git-protocol https --web` + validation navigateur par le propriétaire ; ensuite `git push -u origin fix/mission-01-operational-stabilization`, PR vers main (non mergée), runs CI à vérifier sur le SHA final.
2. **Supabase** : `npx supabase login` (navigateur du propriétaire) puis accès lecture seule au registre `schema_migrations`/catalogues pour réconciliation (164 migrations locales) — aucun `db push/reset/repair`, aucune migration distante.
3. **Recette rôles** : comptes de recette (directeur/comptable/prof/parent/eleve@alamal-demo.ma, Super Admin, groupe) — mots de passe par canal privé du propriétaire uniquement ; aucun fourni en M01-BIS → matrice rôles toujours BLOCKED, `/auth/continue` non retesté en navigateur authentifié.

## Anomalies P0/P1
Aucun P0 prouvé. P1 restants : couverture CI distante non prouvée (push bloqué), réconciliation/RLS distants non prouvés (accès bloqué), recette authentifiée non exécutée.

## Corrections effectuées (01-bis)
- AGENTS.md : GitHub Actions autorisé pour contrôles techniques ; déploiements/migrations distantes interdits sans autorisation (décision pilote).
- Workflow : job SQL isolé `postgres-factory` déclenchable aussi en PR même-dépôt et dispatch (plus seulement branche historique).
- `.env.local` web préparé (public DEV uniquement, ignoré par Git) ; service_role jamais en variable publique, absent localement.

## Mise à jour 01-bis (fin)
- GitHub : authentifié (`gh` 2.106.1, compte ABDELHADI2024, scopes repo+workflow), branche publiée (SHA local = distant = `5b2707b`), PR #28 ouverte non mergée, CI verte sur le SHA publié (runs ci-dessus).
- Supabase CLI : `login` exécuté par le propriétaire dans son terminal (token local présent, jamais partagé). `projects list` confirme le DEV `jnqxiggbzpbrbuydvlwf` ACTIVE_HEALTHY (PostgreSQL 17, eu-west-1) parmi 3 projets — seul ce ref utilisé. Accès SQL lecture seule via API de gestion prouvé.

### Réconciliation migrations (2026-12-14, lecture seule)
- Registre distant `supabase_migrations.schema_migrations` : **138 versions**.
- Dépôt local : **164 fichiers / 160 versions uniques** (4 doublons de version : 20261203000000, 20261203013000, 20261207000013, 20261209190000).
- Communes : 118. **Locales absentes du registre : 42 versions uniques** (familles 20261202xx→20261212xx, dont la série P0 webhooks de décembre — objets présents en base : correctifs appliqués hors registre ou via baseline, à ne pas réappliquer aveuglément). **Distantes absentes du dépôt : 20 versions** (séries 2026120221xxxx, 2026120620xxxx, 2026121111xxxx, 20261212168000) : migrations distantes non versionnées dans Git = divergence réelle à résorber avant tout `db push` futur.
- Aucune réparation de registre effectuée (interdite en cette mission).

### Inventaire réel distant (public)
143 tables · 0 vue · **RLS activée sur 143/143 tables (0 sans RLS)** · 475 politiques · 56 triggers · 358 index · 264 fonctions (118 SECURITY DEFINER, **0 sans `search_path`**) · 5 buckets Storage.
- Webhooks : colonne `secret` de `integration_webhooks` **sans aucun grant anon/authenticated** (postgres/service_role uniquement) → PASS.
- Anon détient un grant SELECT sur 39 tables sensibles (hr_payroll, mobile_push_tokens, massar_import_files…) mais les requêtes REST anonymes renvoient `[]` (RLS effective) ; `saas_plans` renvoie le catalogue public (voulu). **P1 durcissement** : migration préparée `20261214120000_p1_revoke_anon_sensitive_grants.sql`, **non appliquée**.
- REST anon sur `profiles`/`schools` : 401 (42501) — aucun grant.

### Comptes de recette (lecture seule)
6 comptes `@alamal-demo.ma` confirmés, chacun avec 1 membership active : directeur (school_admin), proprietaire (school_admin, 1 école), comptable (staff), prof (teacher), parent (parent), eleve (student). 1 profil `super_admin`, 7 `group_memberships` actives. **Mots de passe inconnus** (non réinitialisés, interdit) → recette navigateur authentifiée et isolation par sessions réelles toujours **BLOCKED** ; `/auth/continue` non retesté en navigateur authentifié.

## Verdict
**MISSION 01 VALIDÉE AVEC RÉSERVES** (01-bis) : GitHub authentifié ✓, branche publiée ✓, CI réelle verte sur SHA final ✓, lint/typecheck/tests/build ✓, `.env.local` DEV préparée ✓, **réconciliation Supabase effectuée** (138 distantes vs 164 locales/160 uniques, inventaire réel, webhook PASS, 0 table sans RLS). Réserves restantes : (1) recette navigateur authentifiée multi-rôles BLOCKED (mots de passe des 6 comptes de recette inconnus — canal privé requis) ; (2) 20 migrations distantes non versionnées dans Git + P1 grants anon à traiter par décision du pilote (migration préparée non appliquée). Aucun P0 prouvé. PR #28 laissée ouverte pour validation du pilote — non mergée, aucun déploiement.
