# 02 — Architecture actuelle (inspectée sur main @ f082c02)

## Arborescence réelle
```
apps/web/      Next.js 15.2 (runtime 15.5.29), React 19 — 92 pages, 4 routes API
apps/mobile/   Expo SDK 52, RN 0.76.9, React 18.3.1
packages/      domain (logique métier), i18n, types (catalogue fonctionnel), ui
supabase/migrations/   164 fichiers SQL
.github/workflows/     5 workflows (+1 .bak) : phase-1-validation, supabase-integration,
                       web-mobile-dependency-validation, mobile-eas-build, phase-1-supabase-preflight
docs/ reports/ catalogue/ scripts/
AGENTS.md      directives agents (existant, complété par docs/reprise/)
```

## Points d'entrée web
- Auth : `apps/web/src/app/auth/{login,callback,continue,set-password,accept-invitation,owner-invitation,logout}`
- Session : `apps/web/src/lib/session-view.ts` — charge profil, `memberships`, écoles, `school_roles`, `group_memberships`, permissions effectives (`rbac.ts`), features désactivées (`school_feature_settings`), puis `landingRoute`.
- Correctif historique `9881740` (« resolve active memberships without embedded PostgREST joins ») : **ancêtre vérifié de HEAD** (`git merge-base --is-ancestor` = 0) ; le principe (requêtes séparées memberships/écoles/rôles) est présent et étendu (SF003 : cumul de rôles, `role_feature_groups`, fail-closed sur erreurs RBAC, jetons périmés → non connecté sans 500).

## Base de données (statique, migrations locales uniquement)
- 164 migrations ; comptages textuels : 385 `CREATE POLICY`, 160 `SECURITY DEFINER`, 77 `enable row level security`.
- Dernières migrations : série `20261212151000→167000_sf003_*` (feature settings, groupes, workflows, permissions spécialistes, discipline).
- Migration webhook `20261209191000_p0_webhook_secret_column_acl_final.sql` présente ; actions `createIntegrationWebhook` / `deleteIntegrationWebhook` / `rotateIntegrationWebhookSecret` présentes dans `apps/web/src/app/school/documents/actions.ts` avec tests (`actions.webhook.test.ts`, `webhook-actions.test.ts`, `page.webhooks.test.tsx`).
- ⚠️ Doublons à inventorier : `check-migrations.js` / `check-schema.js` à la racine, `phase-1-validation.yml.bak`.
- ⚠️ Non vérifié en M00 : registre distant Supabase vs migrations locales, tables sans RLS en base réelle, `search_path` des fonctions DEFINER (analyse SQL statique requise).

## CI/CD
- `phase-1-validation.yml` : déclenché sur `fix/phase-1-functional-stabilization` + manuel — installe pnpm 11.2.2/Node 22, typecheck, lint web, tests, build web. **Ne se déclenche pas sur push `main`** (à corriger en mission autorisée).
- Aucun `AGENTS.md` reconstruit : l'existant fait foi (voir 07-TRAVAUX-RESTANTS).
