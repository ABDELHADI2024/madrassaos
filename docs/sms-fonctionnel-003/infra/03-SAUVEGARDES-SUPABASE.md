# 03 — Sauvegardes Supabase DEV (effectuées en L02)

## Inventaire avant L02
Aucun script de sauvegarde, aucun dossier `supabase/backups/`, aucune sauvegarde de données dans le dépôt (snapshots de schéma `live-baseline/` uniquement). PITR : plan/fréquence/rétention **non vérifiés** dans la documentation du projet.

## Sauvegarde réelle produite en L02 (hors dépôt, jamais commitée)
Emplacement local de l'audit : `…\Temp\opencode\backup-dev-2026-12-12\` (à déplacer par le propriétaire vers un stockage chiffré durable ; **ne jamais mettre dans GitHub**).

| Composant | Méthode | Résultat vérifié |
|---|---|---|
| Données `public` | API Management (SQL lecture seule, `json_agg(to_jsonb)` par table) | **138/138 tables** exportées en JSON (690+ lignes au premier passage, complété table par table ; manifeste avec SHA-256 par table) |
| Fonctions | `pg_get_functiondef` (hors agrégats) | 259 définitions |
| Politiques RLS | `pg_policies` | 451 politiques, 355 KB au total avec les fonctions (`schema-catalogue.sql`, SHA-256 consigné dans le rapport de restauration) |
| Storage | API Storage (clé service, téléchargement HTTP) | 1 objet (`school-documents/…preuve-ui-finale.pdf`, 29 octets = contenu du fichier de recette) |
| Comptes Auth | Les lignes `auth.users`/`auth.identities` sont sensibles : **non exportées** dans cette sauvegarde | Voir restauration ci-dessous |

Limites assumées : ce n'est pas un `pg_dump` (Docker indisponible sur la machine d'audit → la CLI `supabase db dump` échoue). Le DDL des tables/indexes/contraintes n'est que partiellement représenté (catalogue : fonctions + politiques) ; les **151 fichiers de migrations du dépôt restent la source de reconstruction du schéma**, complétée par les 19 versions orphelines à rapatrier (matrice 05).

## Restauration des comptes Auth et dépendances (procédure)
1. Recréer d'abord le schéma (migrations réconciliées, lot L01/L02), jamais l'inverse.
2. Restaurer les données `public` table par table dans l'ordre des clés étrangères (les exports JSON conservent les UUID d'origine).
3. Comptes Auth : recréer les utilisateurs via l'API Admin (service-role côté serveur uniquement) avec les mêmes UUID si possible (`auth.admin.createUser` avec `id` fourni), puis réinjecter `profiles`/`memberships` ; **les mots de passe ne sont jamais sauvegardés** — les utilisateurs redéfinissent le leur par le flux de réinitialisation. Les liens d'identité (`auth.identities.provider_id = user_id`) doivent être cohérents, sinon l'Auth répond « Database error querying schema » (constaté et réparé sur le compte SA de recette pendant SMS-FONCTIONNEL-001).
4. Storage : retéléverser les objets dans les mêmes buckets/chemins après restauration des lignes `storage.objects` (ou laisser Supabase régénérer les métadonnées à l'upload).
5. **Jamais de restauration par-dessus la DEV actuelle** : uniquement vers un projet Supabase neuf/jetable ou un Postgres local isolé (voir 04).

## Addendum clôture L02 — restauration exécutée
Voir le rapport de restauration mis à jour (04) : restauration isolée réelle sur PostgreSQL embarqué local — schéma snapshot appliqué (87 tables/82 fonctions/236 politiques) et données écoles de la sauvegarde DEV chargées (3/4, FK groupe documentée). La restauration complète des 138 tables de la DEV actuelle reste à rejouer sur un snapshot de schéma à jour (celui du dépôt date de la baseline live, 87 tables).
