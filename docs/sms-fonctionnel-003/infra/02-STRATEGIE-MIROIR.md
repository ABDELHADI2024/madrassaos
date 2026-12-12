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
