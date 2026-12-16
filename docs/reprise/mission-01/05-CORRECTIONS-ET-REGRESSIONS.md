# Mission 01 — Corrections et régressions

| ID | Priorité | Cause | Correction | Test | Commit | Verdict |
|---|---|---|---|---|---|---|
| M01-C01 | P1 | `next lint` déprécié/interactif bloque le lint racine | Script web → `eslint src` (même périmètre `src`, config inchangée) | eslint direct : 0 erreur/91 warnings exit 0 | fa32ac3 | PASS (local) |
| M01-C02 | P1 | CI validation limitée à une branche historique | Triggers main/PR/branche M01 sur 2 workflows ; factory SQL réservée branche historique | À confirmer par run CI après push (BLOCKED auth GitHub) | fa32ac3 | PARTIAL |
| M01-A | P2 | Mémoire M00 non sauvegardée sur GitHub | Branche `fix/mission-01-operational-stabilization`, commit docs | Scan secrets docs : aucun | d2071db | PASS local / BLOCKED push |

## Régression globale M01 (code inchangé hors scripts/CI)
- `pnpm test` : **PASS 228/228** (types 5, domain 98, i18n 2, mobile 21, web 102), exit 0.
- Typecheck 6/6 et build web : PASS en M00 sur le même code applicatif (HEAD f082c02 inchangé côté app) ; non relancés en M01 après les seuls changements scripts/CI.
- ESLint web : 0 erreur, 91 warnings inchangés.
- Aucun test supprimé. Aucun changement de palette/dépendances métier.
