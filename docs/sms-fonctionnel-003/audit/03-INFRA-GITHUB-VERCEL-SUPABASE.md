# Audit infra — GitHub / Vercel / Supabase / sauvegardes (lecture seule)

## GitHub
- Remote : `github.com/ABDELHADI2024/madrassaos` ; HEAD `origin/main` = `b407f63` (la branche locale `main` de la machine auditée est **36 commits en retard** — toute base de travail doit partir de `origin/main`).
- **Aucun tag** ; ~44 branches distantes (dont de nombreux chantiers historiques non soldés : `cto/*`, `feat/lot-*`, `release/lot-16-final-rc`…).
- PR #11 (`docs/sms-fonctionnel-003`, HEAD `70f83ac`) : 1 commit d'avance sur `main`, aucun retard (vérifié par les refs git ; l'état ouvert/fermé exige l'API GitHub, non disponible sans `gh`).
- Protection de branche : **non vérifiable depuis git** (réglages GitHub) — point ouvert pour L02.
- Workflows présents (5 `.yml` + 1 `.bak`) : `mobile-eas-build`, `phase-1-supabase-preflight`, `phase-1-validation`, `supabase-integration`, `web-mobile-dependency-validation` (seul ce dernier cible `main` en PR/push). **Contradiction à trancher** : `AGENTS.md` interdit GitHub Actions alors que des workflows existent et tournent ; le `.bak` contient en clair une URL projet + clé anon publiable dans son `env:` (à retirer en L02, la clé anon reste applicable mais ne doit pas traîner dans un fichier de sauvegarde versionné).

## Vercel (équipe `legrandeal-5422`)
- Projet `madrassaos` : déploiements Production **Ready** (alias `madrassaos.vercel.app`), builds 1–2 min ; un second projet `school-gestion` dormant (sept. 2026) hors périmètre.
- Variables d'environnement **Production** : 18 noms (`NEXT_PUBLIC_SUPABASE_*`, `SUPABASE_SERVICE_ROLE_KEY`, `POSTGRES_*`, `SUPABASE_JWT_SECRET`, clés publiables/secrètes récentes…). **Aucun scope Development** configuré ; Preview et Production partagent les 3 variables Supabase publiques/service.
- `.vercel/project.json` **absent** du clone audité (non lié) — les commandes exigent `--project madrassaos --scope legrandeal-5422`.
- **Pas de staging** : ni projet Vercel dédié, ni branche `staging`, ni env vars Development. Le plus proche est le déploiement **Preview** par branche/PR, qui partage la même base Supabase que la Production — ce n'est donc pas un staging isolé.

## Sauvegardes
- Aucun script de sauvegarde fonctionnel dans `scripts/` (seul `dump-to-text.mjs`). `supabase/backups/` n'existe pas sur disque ; le fichier `pre_v3_backup_20261129.json` cité dans la documentation est absent.
- Présents : snapshots de **schéma** uniquement (`supabase/live-baseline/` 01–11 + `restore-dev*.sql`, `supabase/baseline/`) — un DDL n'est pas une sauvegarde de données (le dépôt le dit lui-même ; `RESTORE-AUDIT.md` concluait NO GO pour la restauration).
- **PITR non vérifié** : plan fournisseur, fréquence et rétention explicitement « non vérifiés » dans `09-Securite.md` ; routes catalogue SEC-BCP-01/02 sans page.
- Conclusion : **aucune capacité de restauration prouvée**. C'est le risque n°1 avant toute migration du plan directeur ; le lot L02 doit produire une sauvegarde vérifiée + un test de restauration (projet jetable) avant tout changement risqué.

## Supabase DEV (rappel chiffré)
124 migrations appliquées ; 138 tables publiques toutes RLS activées ; dérive bidirectionnelle avec le dépôt (19 versions en base absentes localement, 46 fichiers locaux non appliqués) — aucun `db push` avant réconciliation L01/L02. Détail dans `01-RAPPORT-ECARTS.md` §5.
