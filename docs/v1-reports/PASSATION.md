# Document de Passation — SMS-PRO-V1

Ce document est destiné à l'équipe ou à l'IA prenant le relais pour vérification, correction, connexion Supabase Cloud DEV et mise en production.

## 1. État du livrable
- Le prototype HTML/JS/localStorage a été reconstruit en un monorepo `pnpm` professionnel (`Next.js 15`, `TypeScript`, `Tailwind CSS`, `Expo React Native`, `Supabase PostgreSQL/RLS`).
- Le prototype original `SMS-Antigravity-V3.2.0-WORK` n'a pas été modifié.

## 2. Prochaines étapes recommandées
1. **Provisionner le projet Supabase Cloud DEV** :
   - Appliquer les migrations `supabase/migrations/0001_*.sql` à `0009_*.sql` via `supabase db push` (uniquement sur DEV).
   - Exécuter `supabase/seed.dev.sql` sur DEV uniquement.
   - Renseigner `apps/web/.env.local` et `apps/mobile/.env` à partir de `.env.example`.
2. **Brancher les Server Actions / Route Handlers Next.js sur Supabase** :
   - Remplacer les jeux de démonstration locaux affichés dans certaines vues (`/platform`, `/school/admissions`, `/school/logistics`, `/portal/*`) par des requêtes `createSupabaseServerClient()` soumises aux politiques RLS déjà en place.
3. **Recette E2E & Mobile** :
   - Ajouter des tests Playwright sur les parcours critiques multi-rôles avec un projet Supabase DEV réel.
   - Tester `apps/mobile` sur simulateur Android/iOS via `pnpm dev:mobile`.
4. **Compléter les sous-modules marqués `partial` ou `planned`** dans `@sms-pro/types` (`catalog.ts`) selon la feuille de route commerciale (connecteurs paiement en ligne, SMS/Email, paie localisée, infirmerie).
