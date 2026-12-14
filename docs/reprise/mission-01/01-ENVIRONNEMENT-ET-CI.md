# Mission 01 — Environnement et CI

## Environnement retenu
- Node : CI épinglé **22** (setup-node) ; PC local Node 26.15.0 — typecheck/tests/build verts sous les deux en M00/M01, mais baseline officielle = Node 22 (engines ≥22). Action : épingler Node 22 localement (nvm-windows/volta) quand autorisé — non installé en M01 (pas de modif système silencieuse).
- pnpm **11.2.2** (`packageManager`, `pnpm/action-setup@v4` en CI) ; local via `npm exec --yes pnpm@11.2.2 -- …`.
- Scripts : clone → Node 22 → pnpm 11.2.2 → `pnpm install --frozen-lockfile` → `.env.local` (NEXT_PUBLIC_SUPABASE_URL/ANON_KEY) → `pnpm dev:web` → `pnpm typecheck && pnpm test && pnpm build:web`.
- Outils non installés en M01 : Docker, gh, Supabase CLI, Vercel CLI (non requis pour les chantiers exécutés ; requis pour SQL local/recette avancée).

## Corrections CI/lint (commit fa32ac3)
1. **Lint web** : `next lint` (déprécié, interactif sous Next 15 → timeout M00) remplacé par `eslint src` dans `apps/web/package.json`. Vérifié : 0 erreur, 91 warnings, exit 0. Aucune exclusion ajoutée.
2. **phase-1-validation.yml** :_triggers étendus à push `main` + branche M01 + PR vers main (+ manuel). Job lourd `postgres-factory` toujours réservé à la branche historique (évite un coût CI sur main à chaque push).
3. **supabase-integration.yml** : ajout push `main`/branche M01, PR→main, workflow_dispatch. Tests HTTP authentifiés déjà conditionnés à 4 secrets `SMS_HTTP_TEST_*` (skip explicite + notice si absents — jamais de secret en dur).

## Workflows inspectés (5)
| Workflow | Déclencheurs (après M01) | Risque écriture/déploiement |
|---|---|---|
| phase-1-validation | push main/M01/historique, PR→main, manuel | Aucun (lecture seule, tests) ; factory SQL isolée réservée branche historique |
| supabase-integration (SMS PRO validation) | push main/M01/historique, PR, manuel | Aucun ; HTTP authentifié read-only si secrets présents |
| web-mobile-dependency-validation | PR, push main, manuel | Aucun |
| phase-1-supabase-preflight | push branche historique, manuel | Préflight uniquement |
| mobile-eas-build | manuel uniquement | Build EAS à la demande (token EXPO_TOKEN) — séparé de la validation |

⚠️ Conflit documenté : AGENTS.md (règle « Aucun GitHub Actions » historique) vs Mission 01 qui autorise explicitement la correction CI. Application de la consigne la plus récente et spécifique (Mission 01 §5/§14) ; à arbitrer par le propriétaire pour pérenniser AGENTS.md.
