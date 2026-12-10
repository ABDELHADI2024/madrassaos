# LOT D — Consommateurs applicatifs du secret des webhooks

## Méthode

Recherche code-search `integration_webhooks` sous `apps/web` puis lecture des
occurrences, croisées avec les fonctions SQL des migrations.

## Consommateurs TypeScript (branch fix/phase-1-functional-stabilization)

| Fichier | Usage | Lecture du secret ? |
| --- | --- | --- |
| `apps/web/src/app/school/documents/actions.ts` | Création de webhook (action serveur, ~l.320-351) : validation de la force du secret (>= 16 caractères), puis `INSERT`. | **Non** — commentaire explicite : « Insert only — never select secret back into application memory after write ». Aucun `.select()` n'inclut `secret`. |

Aucun composant, page ou client ne lit `integration_webhooks.secret`.

## Fonctions SQL concernées

- `20261207000013_lot13_documents_massar_ged.sql` crée `integration_webhooks`
  (colonne `secret TEXT NOT NULL`) et ses politiques RLS. Aucune fonction SQL
  de ce fichier ne fait de `SELECT ... FROM integration_webhooks`.
- `20261208120000_p0_webhook_secret_column_acl.sql` (lot P0) retire le
  `SELECT(secret)` à `anon`/`authenticated`, le donne à `service_role`, et
  remplace la politique large « School members can read » par une lecture
  staff restreinte.

## Test livré

`supabase/tests/rbac_matrix/05_webhook_rpc_access.sql` (4 assertions) :
1. ACL colonne : aucun privilege SELECT/UPDATE `secret` pour anon/authenticated.
2. `service_role` conserve `SELECT`.
3. Aucune fonction `public` dont le corps associe `integration_webhooks`,
   `secret` et `SELECT` (scan `pg_proc.prosrc`).
4. L'ancienne politique large est absente de `pg_policies`.

## Note d'exécution

Ces assertions doivent tourner dans le job CI `postgres-factory` (LOT J)
après application de la migration candidate — exécution réelle non possible
depuis l'environnement de production du présent code (voir rapport global).
