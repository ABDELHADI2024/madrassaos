# Installation V4

Prérequis:

- Node.js >=22
- pnpm >=10
- Projet Supabase `zgdjnaycsydohikejskk`

Installation:

```powershell
pnpm install
```

Configuration locale:

Définir `NEXT_PUBLIC_SUPABASE_URL` et `NEXT_PUBLIC_SUPABASE_ANON_KEY` dans l'environnement ou dans `.env.local`. Ne pas ajouter de clé `service_role`.

Démarrage:

```powershell
pnpm dev:web
pnpm test:v4
pnpm test:routes
```
