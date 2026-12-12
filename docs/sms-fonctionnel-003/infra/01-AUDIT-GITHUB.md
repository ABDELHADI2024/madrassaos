# 01 — Audit GitHub (SF003-L02, lecture seule)

## Dépôt
- `ABDELHADI2024/madrassaos`, remote sans jeton dans l'URL. HEAD `origin/main` = `b407f63…` au moment de l'audit (+ commits de recette poussés ensuite, voir rapport final L02).
- **Aucun tag** avant ce lot ; un tag stable a été créé et poussé en L02 : `stable-2026-12-12-main-b407f63` → `b407f63`.
- ~44 branches distantes (beaucoup de chantiers historiques `cto/*`, `feat/lot-*`, `release/lot-16-final-rc`…) ; la branche locale `main` de la machine d'audit est en retard de 36 commits — **toujours partir de `origin/main`**.
- PR #11 `docs/sms-fonctionnel-003` (HEAD `70f83ac`) : 1 commit d'avance / 0 de retard sur `main` (vérifié par les refs git). Branche d'audit `audit/sms-fonctionnel-003` @ `db56078` basée sur le même `main` + les 8 documents : **aucun conflit probable** (dossiers disjoints `docs/sms-fonctionnel-003/` vs `audit/`+`prompts/`), fusion de la PR #11 et de la branche d'audit à coordonner (les 8 documents existent des deux côtés — fusion = garder une seule copie, celle de la PR #11).

## Protections de branches
Non vérifiables depuis git (réglages GitHub, pas de `gh`/token API dans l'environnement d'audit). **À vérifier dans les réglages du dépôt** (lot L02, action manuelle propriétaire/admin) : protection de `main` (revues, checks requis, interdiction de force-push), protection des tags `stable-*`.

## CI (contradiction à trancher)
5 workflows actifs + 1 `.bak` existent alors qu'`AGENTS.md` énonce « Aucun GitHub Actions ». Seul `web-mobile-dependency-validation.yml` cible `main`. Le `.bak` et `phase-1-validation.yml` contiennent une URL projet + clé anon publiable en clair dans l'`env:` — acceptable pour une clé anon **seulement si** la RLS est parfaite (elle est activée partout en DEV), mais à déplacer vers les secrets GitHub et à supprimer le `.bak` (décision L02, hors audit).

## Ce que L02 a exécuté
- Tag stable poussé (voir ci-dessus). Aucune autre modification GitHub (pas de droits API disponibles dans l'environnement : création de PR, protections et miroir exigent un accès admin — voir 02).

## Addendum clôture L02 (exécuté)
- **Miroir privé créé** : ABDELHADI2024/madrassaos-backup (privé), synchronisé par clone miroir complet depuis l'origine ; vérifié par reclonage + `git fsck` propre (sortie 0), tag stable présent, `main` du miroir = b407f63. Note : le clone local initial était superficiel (objets manquants) — cause des premiers rejets, résolue par un clone miroir complet frais.
- **Protection de `main` appliquée via API** : PR obligatoire (0 approbation requise, contournement admin conservé pour ne pas verrouiller le propriétaire), force-push et suppressions interdits, checks stricts sans contexte requis pour l'instant. Vérifié par la réponse API (PUT 200).
- **PR d'audit ouverte** : #12 https://github.com/ABDELHADI2024/madrassaos/pull/12 (audit/sms-fonctionnel-003 → main). PR #11 confirmée ouverte non fusionnée (API).
- **Restauration isolée réelle** : PostgreSQL embarqué local (npm embedded-postgres, PostgreSQL 19, port 55433, hors DEV). Le snapshot de schéma du dépôt (`restore-dev-v2.sql`) s'y applique après retrait documenté de l'extension vector absente et création de stubs schémas/rôles Supabase : **87 tables, 82 fonctions, 236 politiques**. Données de la sauvegarde DEV : 3 écoles insérées (4e bloquée par FK groupe — ordre de restauration à respecter : groupes avant écoles). Détail et limites dans 04.
- **CI locale** : typecheck web vert, 88/88 tests web verts (pnpm).
