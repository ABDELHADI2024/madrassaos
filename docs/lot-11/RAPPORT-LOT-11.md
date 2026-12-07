# RAPPORT DE MISSION — LOT-11 (Communication et notifications)

- **Branche** : `feat/lot-11-communication` (worktree isolé `C:\Users\A\Desktop\sms-lot-11`)
- **SHA initial** : `ae97109` (`origin/feat/lot-10-teacher-student-portals`)
- **Projet Supabase DEV cible** : `sms-pro-dev` (`jnqxiggbzpbrbuydvlwf`)
- **Migration créée (à exécuter sur DEV)** : `supabase/migrations/20261207000011_lot11_communication_notifications.sql`

---

## 1. Matrice des corrections (LOT-11-A à F)

| ID officiel | Cause identifiée | Correction implémentée | Migration / Fichier | Test | Résultat |
|---|---|---|---|---|---|
| COM-MSG-01 (P0) | `communication/page.tsx` et `actions.ts` exigeaient `recipient_user_id` pour les annonces et ignoraient `is_announcement` ; `messages/page.tsx` réexportait `page.tsx` | Séparation messages privés vs annonces ciblées (`audience_scope: direct/school/class`), validation `validateMessagePayload`, route dédiée `messages/page.tsx`, `markMessageRead` | `20261207000011_lot11_communication_notifications.sql`, `communication/actions.ts`, `communication/page.tsx`, `messages/page.tsx`, `domain/communication.ts` | `communication.test.ts` (`validateMessagePayload`, `canUserReadMessage`) | PASS (local) / SQL DEV NOT RUN |
| COM-MSG-02 (P0) | RLS `v3_messages_access` ALL trop permissive sans contrôle d'audience classe ou brouillon | Remplacement par politiques granulaires `SELECT`/`INSERT`/`UPDATE` sur `messages` (membre actif, audience école/classe, expiration, brouillons masqués) | `20261207000011_lot11_communication_notifications.sql`, `actions.ts` | `communication.test.ts`, `pnpm typecheck` | PASS (local) / SQL DEV NOT RUN |
| COM-MSG-03 (P1) | Aucun système de signalement ni de modération | Table `message_reports` avec RLS, actions `reportMessage` & `reviewMessageReport`, file de modération direction sur `messages/page.tsx` | `20261207000011_lot11_communication_notifications.sql`, `messages/page.tsx`, `actions.ts` | `pnpm typecheck` | PASS |
| COM-NTF-04 (P1) | `notifications/page.tsx` réexportait `communication/page.tsx`, aucune gestion de préférences ni de consentement | Table `notification_preferences` (canal × catégorie), UI de gestion des préférences sur `notifications/page.tsx`, respect opt-out sauf notifications obligatoires (`absence_late`, `finance_due`) | `20261207000011_lot11_communication_notifications.sql`, `notifications/page.tsx`, `domain/communication.ts` | `communication.test.ts` (`resolveNotificationDelivery`) | PASS (local) / SQL DEV NOT RUN |
| COM-NTF-01/02/05 (P0/P1) | `notifications_log` sans canal, statut de livraison, idempotence ni lecture multi-destinataires | Extension `notifications_log` (`channel`, `delivery_status`, `retry_count`, `idempotency_key`), table `notification_reads`, mode sandbox strict (aucun SMS/email réel), retries bornés | `20261207000011_lot11_communication_notifications.sql`, `notifications/page.tsx`, `actions.ts`, `domain/communication.ts` | `communication.test.ts` (`computeNextRetryState`) | PASS (local) / SQL DEV NOT RUN |

---

## 2. Validations exécutées

- `pnpm typecheck` : **PASS** (6/6 projets).
- `pnpm test` : **PASS** (103 tests : `types` 2, `i18n` 2, `domain` 59 dont 3 nouveaux tests `src/communication.test.ts`, `web` 40).
- `pnpm build` : exécuté après `typecheck`/`test`.
- Exécution SQL / E2E sur Supabase DEV (`jnqxiggbzpbrbuydvlwf`) : **NOT RUN** (migration créée dans `supabase/migrations/20261207000011_lot11_communication_notifications.sql`, à exécuter dans le SQL Editor DEV).

---

## 3. Verdict

- **Code & Build local** : **PASS** (axes B–F implémentés, RBAC `communication.read` / `communication.send`, zéro donnée fictive, mode sandbox sans envoi réel).
- **Mise en service DEV** : **En attente d'application SQL** de `supabase/migrations/20261207000011_lot11_communication_notifications.sql` sur `jnqxiggbzpbrbuydvlwf`.
