# CHANTIER 01 — CORRECTIF CTO 04 — Handover CTO

## État à livrer
Branche : `dev/kilo/chantier-01-cto-04`  
Commit source : `9c8de306667a49b1dca7b7372116c9846fbae6de`  
Verdict : NO GO jusqu’à validation SQL/E2E isolée.

## Fichiers modifiés/ajoutés
- `apps/web/src/app/auth/callback/route.ts` (nouveau)
- `apps/web/src/app/auth/callback/page.tsx` (supprimé)
- `apps/web/src/app/auth/owner-invitation/page.tsx` (redirection canonique)
- `apps/web/src/app/auth/accept-invitation/actions.ts` (codes d’erreur stables)
- `apps/web/src/lib/owner-invitation.ts` (succès uniquement `accepted`)
- `apps/web/src/lib/owner-invitation.test.ts` (12 tests)
- `apps/web/src/app/auth/callback/route.test.ts` (8 tests sécurité)
- `supabase/migrations/20261201180000_cto04_invitation_send_concurrency.sql` (préparé, non appliqué)
- `apps/web/src/app/platform/actions.ts` (envoi d’invitation réservée)
- `scripts/validate-cto04-local.mjs`
- `scripts/validate-cto04-isolated.mjs`
- `reports/CHANTIER-01-CTO-04/`

## Ce qui est vérifié localement
- `corepack pnpm -r typecheck` : succès
- `corepack pnpm -r lint` : succès
- `corepack pnpm -r test` : succès
- `corepack pnpm --filter @sms-pro/domain test` : 35 tests succès
- `corepack pnpm --filter @sms-pro/web test` : 20 tests succès
- `corepack pnpm --filter @sms-pro/web build` : succès

## Ce qui reste à valider avec le CTO
- Instance PostgreSQL locale isolée et `DATABASE_URL` (aucun secret de production).
- Identifiants E2E `E2E_OWNER_EMAIL`, `E2E_OWNER_PASSWORD`, `E2E_BASE_URL` si levée des tests E2E.
- Exécution de `scripts/validate-cto04-isolated.mjs`.
- Revue et autorisation d’application de la migration d’invitation.
- Passage du verdict NO GO à GO après succès SQL/E2E.

## Consignes
- Ne pas fusionner dans `main` sans autorisation CTO.
- Ne pas appliquer la migration sur Supabase distant dans ce correctif.
- Ne pas committer de secrets ni de clés `service_role`.