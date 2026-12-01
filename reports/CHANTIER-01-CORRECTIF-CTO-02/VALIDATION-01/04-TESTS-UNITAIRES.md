# 04 — Tests unitaires (`pnpm test` & `pnpm test:domain`)

## 1. Synthèse (sans double comptabilisation)

- **Total attendu** : `39`
- **Total réel exécuté** : `39`
- **Réussis (PASS)** : `39`
- **Échoués (FAIL)** : `0`

## 2. Exécution 1 : `pnpm test` (`pnpm -r test`)

- **Code de sortie** : `0`
- **Durée** : `25 069 ms` (`25,07 s`)
- **Runner** : `Vitest v3.2.7`

| Package | Fichier de test | Tests réussis | Tests échoués |
|---|---|---|---|
| `packages/types` | `src/catalog.test.ts` | `2` | `0` |
| `packages/i18n` | `src/i18n.test.ts` | `2` | `0` |
| `packages/domain` | `src/saas.test.ts` | `24` | `0` |
| `packages/domain` | `src/domain.test.ts` | `11` | `0` |
| **Total unique** | **4 fichiers** | **39** | **0** |

## 3. Exécution 2 : `pnpm test:domain` (`pnpm --filter @sms-pro/domain test`)

- **Code de sortie** : `0`
- **Durée** : `6 168 ms` (`6,17 s`)
- **Résultat** : `35` réussis (`src/saas.test.ts` : `24`, `src/domain.test.ts` : `11`), `0` échoué.
- *Note* : ces `35` tests sont déjà inclus dans le total unique de `39` tests ci-dessus et ne sont pas comptés deux fois.
