# V5 — Horizon Premium, première livraison de refonte
Base : SMS-PRO-V4.zip. Changements réels : page publique, connexion, shell, CSS partagé, dashboard. Le site public ne montre plus la navigation administrative. Les prix et formulaires existants restent reliés à Supabase. L'aperçu commercial est explicitement conceptuel. Les KPI affichent un tiret en cas d'erreur de requête, plutôt qu'un zéro trompeur. Les KPI restent agrégés par établissement, pas par année. Aucun changement SQL, mobile ou de permissions. Le menu reste à adapter aux rôles réels et à la sélection d'établissement. Traduction complète des nouveaux textes non réalisée.

## Validation effectuée
- Analyse syntaxique TypeScript de 108 fichiers TS/TSX : zéro diagnostic de syntaxe. Ce n'est pas un typecheck.
- Script historique check-v2 : 2/3 PASS (244 IDs, 9 pôles/56 modules), 1 FAIL (référence à 0010_v2_security.sql absente de la V4, migrations désormais horodatées). Ne pas réintroduire cette migration obsolète.
- Build, lint, tests authentifiés, contrôle visuel navigateur et mobile : non exécutés. Dépendances non installées dans cet environnement.
- Supabase distant : non contrôlé ni modifié lors de cette livraison.
- Recherche externe de références : non effectuée. Direction artistique originale fondée sur l'identité Horizon existante.

## Intégration
Dans une copie de travail, conserver la configuration locale existante sans l'inclure dans l'archive. Installer avec pnpm install --frozen-lockfile, puis pnpm typecheck, pnpm lint, pnpm test, pnpm build:web et pnpm dev:web. Vérifier le site public, la connexion, le dashboard et la navigation sur 390px, 768px et 1440px. Tester les neuf parcours authentifiés avec comptes de recette autorisés. Ne pas appliquer les migrations historiques en bloc. Corriger le test obsolète en vérifiant les migrations actuelles et leurs politiques effectives.

Verdict : candidat DEV non compilé, pas de validation recette ou production. Les rapports V4 conservés sont historiques.
