# Installation locale — MadrassaOS / SMS PRO

Point d'entrée pour un poste de développement. Les fichiers `README.md` et `PROJECT-STATUS.md` sont historiques : le code actuel a 94 pages Next.js et 170 migrations.

## Prérequis

- Node.js >= 22
- pnpm 11.2.2 (`packageManager` du dépôt)
- Aucun secret réel n'est requis pour installer, typer, tester ou compiler

## Démarrage sans base distante

```bash
pnpm install --frozen-lockfile
pnpm setup:local
pnpm typecheck
pnpm lint
pnpm test
pnpm build:web
```

`pnpm setup:local` copie les fichiers d'exemple vers `apps/web/.env.local` et `apps/mobile/.env` s'ils n'existent pas. Les valeurs restent factices tant que vous ne les remplacez pas localement.

Sans URL et clé publique valides, le middleware renvoie les espaces privés vers `/auth/login`, et la page de connexion affiche que la configuration Supabase est requise.

## Variables

| Fichier | Rôle |
|---|---|
| `.env.example` | Liste racine, valeurs factices |
| `apps/web/.env.example` | Next.js |
| `apps/mobile/.env.example` | Expo |
| `apps/web/.env.test.local.example` | Playwright |

Ne jamais committer `.env.local`, un mot de passe, ni `SUPABASE_SERVICE_ROLE_KEY`.

## Schémas distincts

- Application Next.js : projet distinct, tables `memberships`, `school_roles`, `schools.enabled_modules`.
- Prototype HTML : projet `kvncfhvalheiyahyrlzd`, tables `school_memberships`, `schools.active_modules`.
- Ne pas appliquer les migrations Next.js au projet HTML.
- Ne pas écrire sur un projet étiqueté PRODUCTION.

## Données de démonstration locales

1. `supabase/seed.dev.sql` : trois offres SaaS uniquement.
2. `supabase/seed.local.sql` : deux écoles fictives, année, classes, élèves, responsables, candidatures. Aucun compte Auth, aucun mot de passe.

Ces scripts ne doivent être exécutés que sur une base locale jetable, après application du schéma. Ils ne créent pas de session : les portails parent / enseignant / élève exigent encore des comptes Auth liés.

## Serveur web

```bash
pnpm dev:web
```

Puis ouvrir `http://localhost:3000`. La recette authentifiée reste bloquée sans comptes fournis hors dépôt.
