# 05 — Baseline de tests (Mission 00, nouveau PC)

Commandes via `npm exec --yes pnpm@11.2.2 -- <script>` (pnpm non installé globalement). Installation : `pnpm install --frozen-lockfile` → **1085 packages, exit 0, 25m45s**.

| Commande | Résultat | Détail |
|---|---|---|
| `pnpm typecheck` | **PASS** (exit 0) | 6/6 projets : types, domain, i18n, ui, mobile, web |
| `pnpm lint` (racine) | **BLOCKED** | Timeout PTY (`next lint` déprécié/interactif sous Next 15) |
| `eslint src` (apps/web, direct) | **PASS avec warnings** | 0 erreur, 91 warnings (unused vars, `any`, `<img>`) — exit 0 |
| `pnpm test` | **PASS** (exit 0) | **228 tests réussis, 0 échec** : types 5, domain 98, i18n 2, mobile 21, web 102 (25 fichiers) |
| `pnpm build:web` | **PASS** (exit 0) | Next.js 15.5.29, toutes routes compilées (dynamiques ƒ), middleware 111 kB, sans variables Supabase |
| Mobile typecheck | Inclus ci-dessus | PASS |
| Export Expo / EAS | NOT TESTED | Aucun build mobile lancé |
| Tests SQL locaux | NOT TESTED | Pas de Docker |
| Tests HTTP authentifiés / navigateur | NOT TESTED | Pas d'accès DEV en M00 |
| `test:routes` / `test:v4` | NOT TESTED | Non lancés en M00 (scripts présents : `scripts/check-v4-routes.mjs`, `test-supabase-integration.mjs`) |

**Limite de preuve** : les tests verts prouvent la logique unitaire/domaine et la compilation, pas les parcours utilisateurs réels contre Supabase DEV.
