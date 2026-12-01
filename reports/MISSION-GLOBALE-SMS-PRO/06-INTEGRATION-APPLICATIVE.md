# Lot E — Intégration applicative et qualité

## Structure Next.js App Router
- `apps/web/src/app/` : routes auth, platform, school, group, portal
- Sous-routes métier sous `/school/` : academics, admissions, attendance, catalog, communication, dashboard, discipline, documents, finance, governance, grades, homework, hr, logistics, massar, settings, workspace, year-transition
- Chaque route dispose de `page.tsx` et, quand pertinent, de `actions.ts` (Server Actions)

## Route Handlers
- **Un seul** : `apps/web/src/app/auth/callback/route.ts`
- `apps/web/src/app/auth/callback/page.tsx` **supprimé** (conflit Route Handler / Page)
- Pas de doublon de Route Handlers

## Server Actions
- `apps/web/src/app/platform/actions.ts` : écoles, invitations, prospects, conventions, paiements, modules
- `apps/web/src/app/school/*/actions.ts` : actions métier par domaine (finance, academics, etc.)
- Toutes les Server Actions utilisent `createSupabaseServerClient()` et vérifient `getUser()` + `is_platform_admin()` quand requis

## Appels Supabase
- Client SSR : `@supabase/ssr` avec `cookies.getAll()`/`setAll()`
- Client admin : `@supabase/supabase-js` avec `SUPABASE_SERVICE_ROLE_KEY` (uniquement côté serveur, `persistSession: false`)
- Aucun appel Supabase côté client sans garde d'authentification

## Types de données
- TypeScript strict sur tous les projets (typecheck PASS)
- Zod pour la validation des formulaires (`createSchoolSchema`, etc.)
- Types du catalogue `@sms-pro/types` (9 pôles, 56 modules, 14 switches)

## Formulaires et validations
- Formulaires React avec `FormData` + validation Zod côté serveur
- Messages d'erreur codés (pas de messages SQL bruts dans les URLs)
- Validation `school_id` comme UUID sur les routes d'invitation

## Internationalisation
- FR, AR, EN supportés (packages `@sms-pro/i18n`)
- Routes de portail : `/portal/parent`, `/portal/student`, `/portal/teacher`

## Responsive
- Viewports 320 à 1440 px (Playwright : Desktop 1440x900, Laptop 1366x768, Tablet 768x1024, Mobile 390x844)
- Pas de dépassement horizontal vérifié (`checkNoHorizontalOverflow`)

## Permissions et menus
- Menus affichés selon le rôle (isPlatformAdmin, isSchoolOwner, has_school_role)
- Propriétaire n'a pas accès à `/platform` (vérifié dans les tests de recette)
- Cohérence interface / règles métier / base de données : les gardes RLS et RPC reflètent les contrôles d'interface

## Pas de doublon
Une seule application Next.js. Pas de seconde application concurrente créée.

## Résultat build
`next build` : PASS (45,3s, aucun erreur de compilation)
