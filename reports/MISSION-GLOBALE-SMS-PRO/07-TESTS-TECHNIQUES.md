# Lot F — Validation technique et fonctionnelle

## Ordre d'exécution respecté
1. `pnpm typecheck`
2. `pnpm lint`
3. `pnpm test`
4. `pnpm test:domain`
5. `pnpm build:web`

## Résultats (exécutés avec `corepack pnpm`)

| Étape | Commande | Durée | Code sortie | Résultat | Preuve |
|-------|----------|-------|-------------|----------|--------|
| Typecheck 6 projets | `corepack pnpm -r typecheck` | 9,255 ms | 0 | PASS | — |
| Lint 6 projets | `corepack pnpm -r lint` | 5,391 ms | 0 | PASS | — |
| Tests tous projets | `corepack pnpm -r test` | 8,453 ms | 0 | PASS | — |
| Tests domaine | `corepack pnpm --filter @sms-pro/domain test` | 2,383 ms | 0 | 35 tests PASS | `01-domain-test.log` |
| Tests web | `corepack pnpm --filter @sms-pro/web test` | 1,72 s | 0 | 20 tests PASS | `02-web-test.log` |
| Build web | `corepack pnpm --filter @sms-pro/web build` | 45,321 ms | 0 | PASS | — |

## Tests unitaires ajoutés (CTO 04)
- `apps/web/src/lib/owner-invitation.test.ts` : 12 tests (null, vide, tableau, inconnu, pending, revoked, expired, erreur RPC, UUID invalide, UUID vide, email absent, accepté)
- `apps/web/src/app/auth/callback/route.test.ts` : 8 tests (code valide, absence code, erreur échange, session absente, redirection externe, UUID invalide, UUID valide, client SSR)

## Tests non exécutés (blocages externes)
- **Tests SQL sur DEV** : BLOCKED — aucune instance PostgreSQL locale, aucun `pg_dump`/`psql`/Supabase CLI, aucun credential
- **Tests RLS** : BLOCKED — nécessite une base vivante
- **Tests d'isolation multi-établissements** : BLOCKED — nécessite une base vivante
- **Tests de concurrence** : BLOCKED — nécessite une base vivante
- **Recette Playwright E2E** : BLOCKED — identifiants `E2E_OWNER_EMAIL`/`E2E_OWNER_PASSWORD` et serveur dev local requis
- **72 contrôles E2E** : BLOCKED — idem
- **21 assertions SQL précédemment réussies** : BLOCKED — nécessite une base DEV

## Régressions introduites
Aucune. Tous les tests existants passent (35 domain + 20 web).

## Scripts de validation préparés
- `scripts/validate-cto04-local.mjs` : exécute typecheck, lint, test, test:domain, build:web séquentiellement avec journalisation
- `scripts/validate-cto04-isolated.mjs` : validation SQL/E2E sur `DATABASE_URL` isolée (BLOCKED sans environnement)

## Conclusion
Toutes les validations locales disponibles sont PASS. Aucune régression. Les seuls blocages sont liés à l'absence d'environnement de base de données.
