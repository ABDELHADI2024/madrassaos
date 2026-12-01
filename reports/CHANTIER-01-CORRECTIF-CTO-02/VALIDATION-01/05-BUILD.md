# 05 — Build Web (`pnpm build:web`)

## Résultat global

- **Commande** : `pnpm build:web` (`pnpm --filter @sms-pro/web build` -> `next build`)
- **Code de sortie** : `0`
- **Durée** : `110 745 ms` (`110,75 s`)
- **Version Next.js** : `15.5.29`
- **Compilation** : réussie en `23,4 s`
- **Pages statiques générées** : `20/20`
- **Erreurs** : `0`

## Avertissements observés

- Détection d'un lockfile parent `C:\Users\A\package-lock.json` en plus de `pnpm-lock.yaml`.
- `[webpack.cache.PackFileCacheStrategy] Serializing big strings (128kiB) impacts deserialization performance`.
- Mêmes `54` avertissements ESLint que lors de `pnpm lint` (sans erreur bloquante).
- First Load JS partagé : `103 kB` ; Middleware : `110 kB` ; `51` entrées de routes compilées (`/` à `/school/year-transition`).
