# MadrassaOS V5 — Horizon Ultra, itération de design
Base : SMS-PRO-V5-FULL.zip. Aucun changement SQL ni compte distant créé.

## Changements
- Couche CSS Horizon : hero, grille décorative, profondeur, focus existant, cartes, tableaux, boutons, responsive et réduction du mouvement.
- Navigation : recherche locale des libellés, état actif, fermeture Escape, verrouillage du scroll, retour du focus, position logique RTL. Ne change pas les permissions.
- Site commercial : simplification du vocabulaire technique, conservation des offres et formulaire existants.
- Tableaux : état vide illustré, alignement logique, sémantique native.
- Expo : cartes et onglets améliorés, état sélectionné accessible, suppression de la note de démonstration fictive.

## Vérifications exécutées
- 49 page.tsx conservées.
- Analyse syntaxique TypeScript : 109 fichiers, 0 diagnostic de parsing (pas un typecheck).
- node --test scripts/check-v2.mjs : 3/3.
- Archive : exclusions des fichiers environnement, dépendances, caches, captures, rapports Playwright, sauvegardes et archives imbriquées.

## Limites
Pas de compilation Next.js, lint, tests navigateur, validation sur appareil, ni recette authentifiée dans cette session. Les dépendances ne sont pas installées. La recherche de navigation ne constitue pas un filtrage des permissions. Le tiroir mobile n'a pas de piège de focus complet. Les comptes de recette, la validation RLS métier, la localisation intégrale et les fonctionnalités manquantes restent à traiter. Ne pas considérer cette itération comme une validation commerciale.

## Intégration
Restaurer localement les variables publiques Supabase dans apps/web/.env.local, sans les inclure dans les archives. Exécuter pnpm install, pnpm typecheck, pnpm lint, pnpm test, pnpm build:web puis Playwright sur les écrans réels. Ne pas appliquer les migrations historiques automatiquement.
