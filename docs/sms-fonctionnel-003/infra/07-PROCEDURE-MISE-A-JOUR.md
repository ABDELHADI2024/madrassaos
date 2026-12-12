# 07 — Procédure de mise à jour sans interruption évitable

Objectif : « zéro interruption » est un objectif, pas une garantie (04-CONTINUITE). La procédure ci-dessous minimise le risque et garde toujours une porte de sortie (08).

## Séquence (par changement)
1. **Sauvegarde** : export DEV du jour (méthode 03) + tag stable si le changement est majeur. Vérifier le manifeste (SHA-256) avant de continuer.
2. **Branche** : `feat/*` ou `fix/*` issue du HEAD stable (`origin/main` ou `origin/develop` selon la cible 06), jamais de commit direct sur `main`.
3. **Développement** : migrations **expand/contract** uniquement (ajouter, puis retirer dans un lot ultérieur) ; RLS + GRANT sur toute nouvelle table.
4. **Pull Request** : description avec preuves (captures, tests), revues si protection activée.
5. **CI** : typecheck + tests verts obligatoires (workflow `web-mobile-dependency-validation` sur `main` ; l'étendre aux branches de travail tranche la contradiction AGENTS.md/CI en L02).
6. **Déploiement STAGING** : Vercel Preview de la PR aujourd'hui ; projet STAGING dédié quand il existera (06). **Jamais de migration DEV partagée vers un environnement non jetable sans recette.**
7. **Recette fonctionnelle** : parcours du lot rejoués en navigateur sur données jetables ; verdict explicite.
8. **Migrations** : appliquées dans l'ordre, une par une, après sauvegarde (matrice 05 : aucune application massive).
9. **Validation + publication** : merge sur la branche cible, déploiement, **smoke tests** (connexion, dashboard école démo, un parcours du lot).
10. **Surveillance** : logs Vercel (erreurs 5xx/RSC) et Supabase sur les heures suivant la publication.
11. **Retour arrière** : procédure 08 (applicatif d'abord, données seulement si nécessaire et préparé).

## Règles permanentes
- Aucune écriture sur les 3 écoles historiques pendant les tests (données jetables uniquement).
- Aucun secret dans le dépôt, les logs publics ou les captures.
- `main` reste branché sur DEV tant que la bascule production (06) n'est pas validée : toute « publication » y est une publication DEV.
