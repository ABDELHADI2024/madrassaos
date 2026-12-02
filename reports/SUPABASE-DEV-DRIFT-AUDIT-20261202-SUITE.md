# Suite audit drift DEV — RPC HTTP et caisse

**Date :** 2 décembre 2026  
**Branche source en lecture seule :** `dev/supabase-live-baseline-integration`  
**Commit audité au démarrage :** `498da1d3a8b10d3adc916e35e5d4aef03be15c29`  
**Projet cible :** `sms-pro-dev` (`jnqxiggbzpbrbuydvlwf`)  
**Rapport précédent :** [SUPABASE-DEV-DRIFT-AUDIT-20261202.md](SUPABASE-DEV-DRIFT-AUDIT-20261202.md)  
**Verdict : NO GO**, limité à l’impossibilité de valider la reconstruction propre et le diff exhaustif du schéma.

## Résumé des contrôles

| Contrôle | Résultat |
|---|---|
| Synchronisation migrations GitHub/DEV | PASS — 74 fichiers / 74 versions, zéro version manquante/en trop |
| Exécution HTTP authenticated : conversion d’admission | PASS — nominal, rôle refusé, établissement étranger refusé |
| Exécution HTTP authenticated : validation justificatif | PASS — nominal, rôle refusé, établissement étranger refusé |
| Exécution HTTP authenticated : paiement scolaire | PASS — nominal, rôle refusé, établissement étranger refusé |
| Ouverture caisse concurrente | PASS — une ouverture acceptée, l’autre refusée |
| Cycle ouverture/fermeture caisse | PASS |
| Immutabilité après fermeture | PASS — UPDATE rejeté, solde inchangé |
| Nettoyage de toutes les données de recette | PASS — vérifications à zéro |
| Reconstruction des 74 migrations sur une base propre et comparaison exhaustive au schéma DEV | **NON VALIDÉ** |

Les contrôles HTTP ont utilisé des comptes temporaires de recette et des JWT obtenus par le flux password grant. Aucun JWT ni mot de passe n’est consigné ici.

## Étape 1 — Comparaison exhaustive du schéma

Le registre des versions a été recomparé au commit audité :

- fichiers `supabase/migrations/*.sql` : **74** ;
- lignes `supabase_migrations.schema_migrations` dans DEV : **74** ;
- version de migration manquante ou en trop : **0**.

Un inventaire du catalogue public DEV établi lors de l’audit précédent comptait 93 tables, 0 vues, 202 fonctions, 16 triggers utilisateur, 354 politiques RLS et 210 index.

**Reconstruction propre : NON VALIDÉE.** L’environnement ne contient ni `psql`, ni `postgres`, ni Docker/Podman, ni Supabase CLI. Aucun moteur PostgreSQL local ne permet de rejouer les migrations. Créer une branche ou un autre projet Supabase aurait touché une ressource hors du projet explicitement autorisé ; cette option n’a pas été prise.

Par conséquent, il n’existe pas de comparaison de définition attendue/observée pour colonnes, contraintes, index, fonctions, search_path, triggers, politiques, grants ou extensions. Aucun écart structurel « zéro » n’est revendiqué à partir du seul ledger.

| Élément | Attendu | Observé / preuve disponible | Sévérité | Correction proposée |
|---|---|---|---|---|
| Versions de migration | 74 versions correspondant exactement aux fichiers | 74/74, aucun écart | Aucune | Aucune |
| Diff exhaustif du schéma reconstruit | Dump complet et comparaison définition par définition | Non exécuté : aucun PostgreSQL local et aucun clone DB autorisé | Bloquant pour GO | Fournir un environnement PostgreSQL éphémère local qui supporte les extensions Supabase, rejouer les 74 migrations, exporter les deux catalogues puis corriger les différences par migrations versionnées |

**Comptage honnête :** 0 écart de version confirmé ; nombre d’écarts structurels non déterminé ; 1 contrôle bloquant non validé.

## Étape 2 — Tests PostgREST authenticated

Endpoint utilisé : `POST https://jnqxiggbzpbrbuydvlwf.supabase.co/rest/v1/rpc/{fonction}`  
En-têtes : `apikey: <publishable key>`, `Authorization: Bearer <JWT de recette>`, `Content-Type: application/json`.

### Conversion d’admission

Payload nominal (et mêmes paramètres pour les contrôles refusés, avec le JWT ou le périmètre indiqué) :

```json
{"p_school":"20000000-0000-0000-0000-000000000001","p_year":"60000000-0000-0000-0000-000000000001","p_admission":"c0000000-0000-0000-0000-000000000001","p_class":"70000000-0000-0000-0000-000000000001","p_student":null}
```

| Cas | JWT / périmètre | HTTP | Réponse |
|---|---|---:|---|
| Nominal | Owner A, école A | 200 | `"ab115a99-9bcb-49a7-902a-fcfaabc44ccb"` |
| Rôle refusé | Enseignant C, école A | 403 | `{"code":"42501","details":null,"hint":null,"message":"Admission access denied"}` |
| Isolation tenant | Owner A cible école B, admission/classe B | 403 | `{"code":"42501","details":null,"hint":null,"message":"Admission access denied"}` |

### Validation d’un justificatif

Payload nominal :

```json
{"p_school":"20000000-0000-0000-0000-000000000001","p_year":"60000000-0000-0000-0000-000000000001","p_id":"e0000000-0000-0000-0000-000000000001","p_status":"accepted"}
```

| Cas | JWT / périmètre | HTTP | Réponse |
|---|---|---:|---|
| Nominal | Owner A, école A | 200 | `"e0000000-0000-0000-0000-000000000001"` |
| Rôle refusé | Enseignant C, école A | 403 | `{"code":"42501","details":null,"hint":null,"message":"Justification review access denied"}` |
| Isolation tenant | Owner A cible école B et le justificatif B | 403 | `{"code":"42501","details":null,"hint":null,"message":"Justification review access denied"}` |

### Paiement scolaire atomique

Payload nominal :

```json
{"p_school_id":"20000000-0000-0000-0000-000000000001","p_year_id":"60000000-0000-0000-0000-000000000001","p_invoice_id":"b0000000-0000-0000-0000-000000000001","p_amount":2500,"p_method":"cash","p_reference":"HTTP audit","p_key":"RPC-HTTP-A-PAY"}
```

| Cas | JWT / périmètre | HTTP | Réponse |
|---|---|---:|---|
| Nominal | Owner A, école A | 200 | `"7181dd72-8bb8-46c6-aec3-de4749abe105"` |
| Rôle refusé | Enseignant C, école A | 403 | `{"code":"42501","details":null,"hint":null,"message":"Payment access denied"}` |
| Isolation tenant | Owner A cible école B et la facture B | 403 | `{"code":"42501","details":null,"hint":null,"message":"Payment access denied"}` |

Les opérations nominales HTTP ont renvoyé des identifiants métier. Les cas de rôle et de tenant échouent au contrôle d’autorisation avant les écritures.

## Étape 3 — Caisse

Lecture du catalogue et des définitions de fonctions DEV :

- RPC `sms_open_school_cash_register(uuid, integer)` et `sms_close_school_cash_register(uuid, uuid, integer)`, toutes deux SECURITY DEFINER ;
- toutes deux contrôlent l’utilisateur authentifié, le rôle financier/administrateur de l’établissement, le module M05 et le montant ;
- `sms_one_open_cash_register` est un index unique partiel sur `school_id` pour `status='open'`, protection concurrente au niveau base ;
- un trigger refuse les modifications d’une ligne dont le statut est déjà `closed`.

### Preuves HTTP / SQL

Deux appels POST simultanés avec le JWT Owner A et le payload identique :

```json
{"p_school_id":"20000000-0000-0000-0000-000000000001","p_opening_balance_cents":5000}
```

| Requête | HTTP | Corps |
|---|---:|---|
| Ouverture concurrente 1 | 409 | `{"code":"23505","details":null,"hint":null,"message":"Register already open"}` |
| Ouverture concurrente 2 | 200 | `"f551f521-ad78-4510-b968-8e68f50f5846"` |

Fermeture par HTTP avec `p_school_id=20000000-0000-0000-0000-000000000001`, `p_register_id=f551f521-ad78-4510-b968-8e68f50f5846`, `p_closing_balance_cents=5000` :

- HTTP **200** ;
- corps : `"f551f521-ad78-4510-b968-8e68f50f5846"`.

Le test SQL de modification après clôture a attendu et reçu SQLSTATE **55000**. L’assertion a confirmé que la caisse était toujours `closed` et que `closing_balance_cents=5000`.

## Propreté finale de DEV

Les deux établissements, trois comptes de recette et leurs fixtures métier ont été supprimés. La requête de vérification post-nettoyage a donné :

| Données de recette contrôlées | Lignes restantes |
|---|---:|
| Écoles | 0 |
| `auth.users` | 0 |
| Profils | 0 |
| Caisses | 0 |
| Paiements scolaires | 0 |
| Factures scolaires | 0 |
| Admissions | 0 |
| Justificatifs | 0 |
| Présences | 0 |
| Notifications | 0 |

Aucune migration n’a été appliquée pendant cette suite ; les modifications se sont limitées à des données synthétiques dans `sms-pro-dev`, toutes supprimées.

## Verdict final

**NO GO conditionnel.** Les tests HTTP authenticated et caisse sont PASS, le registre des migrations est synchronisé et DEV est propre. La comparaison exhaustive du schéma reste le seul contrôle bloquant : sans reconstruction propre des 74 migrations, on ne peut produire un tableau exhaustif attendu/observé ni conclure GO.

La migration RPC corrective reste celle de l’audit précédent : `20261202181413_harden_admission_attendance_rpcs.sql`, commit d’alignement **d7bc41a8a437eacd386225bcaff62d505fd02129**. Aucun correctif de schéma supplémentaire n’a été appliqué dans cette suite.
