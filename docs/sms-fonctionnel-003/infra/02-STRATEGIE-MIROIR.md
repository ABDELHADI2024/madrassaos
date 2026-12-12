# 02 — Stratégie miroir privé `madrassaos-backup`

## État actuel
Aucun dépôt miroir n'existe (vérifié : seul `ABDELHADI2024/madrassaos` est accessible). Aucun tag n'existait avant L02.

## Cible
Un dépôt **privé** `ABDELHADI2024/madrassaos-backup` recevant un `git push --mirror` quotidien (ou à chaque tag stable), conservant branches, tags et historique complets. Un miroir git **ne sauvegarde ni la base, ni Storage, ni les secrets, ni la configuration Vercel/GitHub** — il couvre uniquement le code et l'historique (voir 03 pour les données).

## Ce qui a été fait en L02
- Tag de restauration créé et poussé : `stable-2026-12-12-main-b407f63` (premier point de restauration nommé).
- Procédure documentée ci-dessous ; **la création du dépôt miroir exige un droit que cet environnement n'a pas** (pas d'API GitHub/`gh` authentifié) : soit le propriétaire crée le dépôt vide privé, soit il fournit un jeton fine-grained limité à la création de dépôts/push. Aucun coût : un dépôt privé vide sous GitHub Free suffit.

## Procédure (à automatiser après création du dépôt)
```powershell
# Quotidien ou à chaque tag stable, depuis le clone principal :
git push --mirror https://github.com/ABDELHADI2024/madrassaos-backup.git
# Vérification :
git ls-remote https://github.com/ABDELHADI2024/madrassaos-backup.git | Measure-Object
```
- GitHub Actions (si la contradiction CI est tranchée en faveur de la CI) : workflow programmé `git push --mirror` avec secret `MIRROR_TOKEN` (PAT fine-grained, contenu écriture sur le seul dépôt miroir, expiration 90 j).
- Tags stables : pousser chaque tag `stable-*` des deux côtés ; ne jamais réécrire un historique tagué.
- Restauration code : cloner le miroir, vérifier le tag, repartir de ce commit — testé par construction (miroir = copie conforme), à rejouer après création.

## Hors périmètre du miroir (à sauvegarder séparément, voir 03)
Données Supabase DEV, objets Storage, variables Vercel (noms connus, valeurs = secrets des coffres), réglages GitHub (protections, secrets CI).

## Addendum clôture L02 (exécuté)
- **Miroir privé créé** : ABDELHADI2024/madrassaos-backup (privé), synchronisé par clone miroir complet depuis l'origine ; vérifié par reclonage + `git fsck` propre (sortie 0), tag stable présent, `main` du miroir = b407f63. Note : le clone local initial était superficiel (objets manquants) — cause des premiers rejets, résolue par un clone miroir complet frais.
- **Protection de `main` appliquée via API** : PR obligatoire (0 approbation requise, contournement admin conservé pour ne pas verrouiller le propriétaire), force-push et suppressions interdits, checks stricts sans contexte requis pour l'instant. Vérifié par la réponse API (PUT 200).
- **PR d'audit ouverte** : #12 https://github.com/ABDELHADI2024/madrassaos/pull/12 (audit/sms-fonctionnel-003 → main). PR #11 confirmée ouverte non fusionnée (API).
- **Restauration isolée réelle** : PostgreSQL embarqué local (npm embedded-postgres, PostgreSQL 19, port 55433, hors DEV). Le snapshot de schéma du dépôt (`restore-dev-v2.sql`) s'y applique après retrait documenté de l'extension vector absente et création de stubs schémas/rôles Supabase : **87 tables, 82 fonctions, 236 politiques**. Données de la sauvegarde DEV : 3 écoles insérées (4e bloquée par FK groupe — ordre de restauration à respecter : groupes avant écoles). Détail et limites dans 04.
- **CI locale** : typecheck web vert, 88/88 tests web verts (pnpm).
