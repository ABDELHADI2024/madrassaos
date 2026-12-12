# 06 — Environnements techniques (cible et état réel)

## État réel audité
| Axe | Existant | Écart à la cible |
|---|---|---|
| GitHub | `main` (pointe sur DEV) + branches de travail ; pas de `develop`/`staging` | Créer `develop` (intégration) puis `staging` (recette) quand L02 sera validé |
| Vercel | 1 projet `madrassaos` : Production (= DEV Supabase !) + Preview par branche partageant les mêmes variables Supabase | Cible : 3 projets ou 3 domaines — DEV (branche dev), STAGING, PROD — chacun avec ses variables |
| Supabase | 1 projet DEV (`jnqx…`) servant tout (main, previews, recette) | Cible : projets DEV / STAGING / PROD séparés, **à créer uniquement après validation des coûts/plans** (aucune création en L02) |

⚠️ **Point critique** : l'environnement de production Vercel actuel lit la base **DEV**. Ne jamais le requalifier « production » en paroles sans bascule explicite (nouveau projet Supabase prod + variables + rejeu des migrations réconciliées + recette). L'étiquette Vercel « Production » ne doit pas faire croire que les données sont en production.

## Cible proposée (à valider avant toute création)
- **GitHub** : `main` (stable, protégée) ← `staging` (recette) ← `develop` (intégration) ← branches `feat/*`, `fix/*`, `audit/*`, `docs/*`.
- **Vercel** : projet `madrassaos-dev` (domaine dev, branche develop), `madrassaos-staging` (branche staging), `madrassaos` (PROD, branche main) — ou un projet unique à domaines par branche si les coûts/quotas le préfèrent.
- **Supabase** : 3 projets séparés (DEV/STAGING/PROD), même schéma via migrations versionnées réconciliées (matrice 05), sauvegardes indépendantes (03).
- **Secrets** : par environnement, jamais dans le dépôt ; les variables publiques (URL, clé anon/publishable) restent publiques par conception, les clés service/secret uniquement côté serveur de chaque environnement.

## Coûts et autorisations (à vérifier avant création — aucune dépense engagée en L02)
- Plans Supabase de l'organisation (projets gratuits limités en nombre/taille/suspension d'inactivité) : vérifier dans le tableau de bord avant de demander la création de STAGING/PROD.
- Droits nécessaires : admin de l'organisation Vercel (créer des projets), admin de l'organisation Supabase (créer des projets), admin GitHub (protections de branches, dépôt miroir `madrassaos-backup`).
- Tant que ces vérifications ne sont pas faites, les previews Vercel restent le filet « staging » — avec la limite connue : **même base DEV** (données de recette jetables uniquement).
