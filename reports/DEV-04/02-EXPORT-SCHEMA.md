# DEV-04 — Export du schéma (procédure et résultat)

## Méthode utilisée
Un export `pg_dump --schema-only` du projet Supabase source **n'a pas pu être effectué**, car :
- Aucun binaire `pg_dump` ni `psql` n'est installé sur cette machine.
- Aucun binaire Supabase CLI n'est installé.
- Aucun identifiant de connexion (URL, clé, service_role) n'a été fourni, et aucune demande de credential n'a été effectuée (conformément aux restrictions).

La baseline a donc été **reconstituée à partir des 47 migrations versionnées** dans `supabase/migrations/`, qui constituent la source de vérité du schéma applicatif. Les migrations ont été concaténées dans l'ordre chronologique de leurs noms de fichiers (timestamps) pour produire `supabase/baseline/schema.sql`.

## Artefacts produits
| Fichiel | Contenu | Lignes approx. |
|---|---|---|
| `supabase/baseline/schema.sql` | Schéma applicatif complet (47 migrations concaténées) | 5200 |
| `supabase/baseline/storage.sql` | Buckets + politiques `storage.objects` | 70 |
| `supabase/baseline/migration-manifest.json` | Inventaire des 47 migrations (typologie, tables, fonctions, RLS, storage) | — |
| `supabase/baseline/README.md` | Documentation de la baseline et procédure | — |

## Ce qui est préservé (schéma uniquement)
- Tables, colonnes, types, contraintes (PK, FK, CHECK, UNIQUE)
- Index
- Séquences
- Fonctions (SQL/PL/pgSQL)
- Triggers
- Extensions PostgreSQL
- Permissions et politiques RLS
- Types ENUM

## Ce qui n'est PAS inclus (conformément aux restrictions)
- Aucune donnée de ligne (INSERT de données réelles)
- Aucun utilisateur Auth (`auth.users`)
- Aucun secret, credential, clé API
- Aucune configuration d'environnement (.env)

## Anomalies relevées
- Absence du schéma initial (migration 0000) : la première migration part du principe que des tables existent déjà.
- Première migration modifie des tables préexistantes non définies dans le dépôt.
- L'export est une reconstitution statique, pas un dump produit par `pg_dump` sur une base vivante.
