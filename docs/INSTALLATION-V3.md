# Guide d'Installation — MadrassaOS / SMS-PRO V3

## Prérequis
- **Node.js** `>= 22.0.0`
- **pnpm** `>= 10.0.0` (testé avec `pnpm@11.2.2`)
- **Projet Supabase Cloud** (recommandé sur poste 4 Go RAM)

## 1. Installation des dépendances
```bash
pnpm install
```

## 2. Configuration des variables d'environnement
Copier `.env.example` vers :
- `apps/web/.env.local`
- `apps/mobile/.env`

Variables requises :
- `NEXT_PUBLIC_SUPABASE_URL` / `EXPO_PUBLIC_SUPABASE_URL`
- `NEXT_PUBLIC_SUPABASE_ANON_KEY` / `EXPO_PUBLIC_SUPABASE_ANON_KEY`
- Ne jamais exposer `SUPABASE_SERVICE_ROLE_KEY` côté client ou mobile.

## 3. Vérifications & Build
```bash
pnpm typecheck
pnpm lint
pnpm test
pnpm build:web
```

## 4. Lancement
- **Web** : `pnpm dev:web` (ou `pnpm --filter @sms-pro/web start` après build)
- **Mobile (Expo)** : `pnpm dev:mobile`
