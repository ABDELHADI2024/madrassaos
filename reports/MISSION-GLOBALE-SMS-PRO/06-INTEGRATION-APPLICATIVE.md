# Mission 4 — Intégration applicative et qualité

## Structure Next.js App Router (inchangée, cohérente)
- `apps/web/src/app/` : auth, platform, school, group, portal
- Sous-routes métier sous `/school/` : academics, admissions, attendance, catalog, communication, dashboard, discipline, documents, finance, governance, grades, homework, hr, logistics, massar, settings, workspace, year-transition
- 54 routes avec `page.tsx`

## Route Handlers
- **Un seul** : `apps/web/src/app/auth/callback/route.ts`
- `apps/web/src/app/auth/callback/page.tsx` supprimé (conflit Route Handler / Page)
- Gère les deux flux : PKCE (`code`/`exchangeCodeForSession`) et invitation (`token_hash`/`verifyOtp`)

## Server Actions
- `apps/web/src/app/platform/actions.ts` : écoles, invitations, prospects, conventions, paiements, modules
- `apps/web/src/app/school/*/actions.ts` : actions métier par domaine
- Cohérent avec les patches DEV (is_resend, mode checking, reservation/release/complete)

## Appels Supabase
- Client SSR : `@supabase/ssr` avec `cookies.getAll()`/`setAll()`
- Client admin : `@supabase/supabase-js` avec `SUPABASE_SERVICE_ROLE_KEY` (côté serveur uniquement)
- `inviteUserByEmail` pour l'envoi d'invitations (pas de PKCE sur ce flux)
- `verifyOtp({ token_hash, type: 'invite' })` pour l'acceptation d'invitation

## Types de données
- TypeScript strict sur tous les projets (typecheck PASS)
- Zod pour la validation des formulaires
- Types du catalogue `@sms-pro/types`

## Internationalisation
- FR, AR, EN supportés

## Responsive
- Viewports 320 à 1440 px

## Permissions et menus
- Menus affichés selon le rôle (platformAdmin, schoolOwner, has_school_role)
- Propriétaire n'a pas accès à `/platform`

## Pas de doublon
Une seule application Next.js. Aucune seconde application concurrente créée.

## Verdict
✅ PASS — Structure cohérente, pas de doublon, callback gère les deux flux Auth.
