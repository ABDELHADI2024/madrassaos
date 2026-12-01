# 02 — Typecheck (`pnpm typecheck`)

## Résultat global

- **Commande** : `pnpm typecheck` (`pnpm -r typecheck`)
- **Code de sortie** : `0`
- **Durée** : `65 472 ms` (`65,47 s`)
- **Périmètre** : `6 of 7 workspace projects`
- **Erreurs** : `0`

## Détail par package / application

| Projet | Commande | Statut |
|---|---|---|
| `packages/types` | `tsc --noEmit -p tsconfig.json` | ✅ Done (0 erreur) |
| `packages/domain` | `tsc --noEmit -p tsconfig.json` | ✅ Done (0 erreur) |
| `packages/i18n` | `tsc --noEmit -p tsconfig.json` | ✅ Done (0 erreur) |
| `packages/ui` | `tsc --noEmit -p tsconfig.json` | ✅ Done (0 erreur) |
| `apps/mobile` | `tsc --noEmit` | ✅ Done (0 erreur) |
| `apps/web` | `tsc --noEmit` | ✅ Done (0 erreur) |
