# Rapport de Tests et Vérifications — SMS-PRO-V1

Date d'exécution : **29 novembre 2026**

## 1. Tests unitaires exécutés (`pnpm test` via Vitest v3.2.7)

| Package | Fichier de test | Résultat | Couverture vérifiée |
|---|---|---|---|
| `@sms-pro/types` | `packages/types/src/catalog.test.ts` | **2 / 2 réussis** | Exactitude du catalogue canonique (9 pôles, 56 modules, 244 sous-modules, 14 interrupteurs `M01`–`M14`), unicité des IDs et validité des références. |
| `@sms-pro/i18n` | `packages/i18n/src/i18n.test.ts` | **2 / 2 réussis** | Direction RTL (`ar`) / LTR (`fr`, `en`) et symétrie complète des clés de traduction sur les 3 langues. |
| `@sms-pro/domain` | `packages/domain/src/domain.test.ts` | **11 / 11 réussis** | RBAC & isolation multi-tenant, dépendances `M01`–`M14`, anti-escalade de délégation, séparation des tâches à 3 acteurs (`FIN-PAY-05`), renommage stable de fonction (`C01`), calcul de notes `/20` au quart de point (`C05`), distinction `0` réel vs `absent`/formatif, classement `1224`, préparation rentrée `N+1` (`C06`), paiements en centimes/idempotence/anti-sur-encaissement, garde-fou Essai à zéro (`C04`), neutralisation de formules `=+-@`, export minimisé 7 colonnes (`C06-2C V2`), blocage parent divergent Massar (`C06-2B`). |

**Total tests unitaires exécutés : 15 réussis, 0 échec, 0 ignoré.**

## 2. Contrôle TypeScript global (`pnpm typecheck`)

Exécuté sur les 6 projets applicatifs et bibliothèques du monorepo :
- `@sms-pro/types` : **OK**
- `@sms-pro/domain` : **OK**
- `@sms-pro/i18n` : **OK**
- `@sms-pro/ui` : **OK**
- `@sms-pro/mobile` : **OK**
- `@sms-pro/web` : **OK**

## 3. Build de production Web (`pnpm --filter @sms-pro/web build`)

- **Next.js 15.5.29** : compilation réussie en 72s, vérification des types et lint OK, génération de **18/18 pages statiques** + Middleware (`94.9 kB`).

## 4. Non exécuté / À tester lors du branchement environnement

- **Supabase Cloud DEV** : les 9 migrations SQL (`0001` à `0009`) et politiques RLS n'ont pas été appliquées sur une instance PostgreSQL distante (aucune ressource cloud créée sans autorisation).
- **Recette navigateur E2E (Playwright)** et **simulateur mobile Expo Android/iOS** : non exécutés dans cette passe.
