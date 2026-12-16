# 07 — Travaux restants (priorisés, après Mission 00)

## P1 — avant toute reprise fonctionnelle
1. **Accès DEV lecture seule confirmé** (projet `jnqxiggbzpbrbuydvlwf`) : registre migrations vs 164 fichiers locaux, inventaire tables/RLS/grants, audit 160 fonctions DEFINER (`search_path`).
2. **Recette navigateur** des parcours critiques : login Super Admin / Propriétaire / Directeur / Élève (régression « Aucune affectation active »), création d'établissement démo, séparation `/platform` vs `/platform/schools`.
3. **CI sur main** : déclencher validation sur push/PR main ; migrer `lint` vers eslint CLI (A-01, A-02).
4. **Épinglage environnement** : Node 22, pnpm global/corepack, Supabase CLI, gh — reproductibilité du poste.

## P2 — consolidation
5. Matrice modules : pour les 92 pages, prouver CRUD réel par module (créer/modifier/supprimer contre DEV) et permissions par rôle ; combler les pages non connectées.
6. Espace Groupe : prouver l'isolation inter-organisations multi-établissements en base réelle.
7. Nettoyage repo : scripts orphelins, `.bak`, harmonisation `check-*.js`.
8. Fusionner la documentation maître (`docs/madrassaos-master-reference`) dans main via PR relue — ne pas écraser `docs/reprise/`.

## P3 — améliorations
9. Résorber 91 warnings ESLint ; `<img>` → `next/image`.
10. Baseline mobile : export EAS local + tests sur émulateur.
11. Tests SQL locaux (Docker) et `test:routes`/`test:v4` dans la baseline.

## Instructions permanentes agents
`AGENTS.md` existant **conservé tel quel** (règles catalogue C01/C05/C06, Massar X1-X8, séparation finance SaaS/scolaire, RLS obligatoire, MFA rôles sensibles, GitHub-first). Complément M00 : commandes locales via `npm exec --yes pnpm@11.2.2 -- …` tant que pnpm global absent ; preuve exigée avant tout `PASS` ; palette brand `#0F4C81/#0F172A/#10B981` à conserver pendant la stabilisation.
