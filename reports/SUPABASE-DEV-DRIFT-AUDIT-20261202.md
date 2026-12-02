# Audit Supabase DEV — fonctions RPC et dérive de schéma

**Date :** 2 décembre 2026  
**Branche :** `dev/supabase-live-baseline-integration`  
**Projet :** `sms-pro-dev` (`jnqxiggbzpbrbuydvlwf`)  
**Migration corrective :** `20261202181413_harden_admission_attendance_rpcs.sql`  
**Verdict de ce périmètre :** **NO GO — audit exhaustif du schéma non validé**

## Résumé

- Les migrations de la branche et le registre DEV sont synchronisés : **74 fichiers / 74 versions**, aucun écart de version.
- Une migration versionnée a remplacé deux fonctions `SECURITY INVOKER` par des RPC `SECURITY DEFINER`, avec vérification de rôle, d’établissement et de module avant toute écriture.
- Les scénarios synthétiques positifs et négatifs ont été exécutés. Le déclenchement de la notification par le flux normal de présence a été vérifié.
- Les deux RPC corrigées refusent réellement un appel PostgREST anonyme : HTTP **401**, permission refusée.
- Les données synthétiques ont été supprimées et leur absence contrôlée.
- Le dump/comparatif exhaustif objet par objet des tables, colonnes, vues, fonctions, triggers, politiques et index entre l’état final reconstruit des migrations et DEV **n’a pas été réalisé**. Aucun PASS n’est attribué à ce contrôle.

## Pourquoi corriger les deux fonctions

L’inspection des politiques RLS montre que les deux workflows traversent plusieurs tables auxquelles l’interface ne doit pas recevoir d’accès d’écriture direct :

- `sms_convert_admission` écrit dans `students`, `enrollments`, `guardians`, `student_guardians` et `admissions`.
- `sms_review_attendance_justification` modifie `attendance_justifications` et, pour une décision acceptée, `attendance_records`.

Les politiques RLS de ces tables exigent des rôles/responsabilités et l’activation des modules. En mode `INVOKER`, la RPC reste soumise à ces politiques et peut échouer de façon partielle/selon les rôles, alors qu’elle constitue une opération atomique multi-table. La correction utilise donc `SECURITY DEFINER` avec `search_path = ''`, qualification des objets, puis reproduit les contrôles de périmètre dans la fonction elle-même :

- Conversion : rôle établissement parmi owner/director/pedagogic_director/school_admin/secretary/admissions et module M02 actif.
- Justificatif : responsabilité `attendance.justification.review` et module M04 actif.
- Les deux exigent une identité authentifiée et bornent toutes les lectures/écritures au `school_id` et aux identifiants de la demande.
- `PUBLIC` et `anon` sont révoqués ; `authenticated` et `service_role` reçoivent EXECUTE.

La migration contient aussi des assertions qui font échouer son application si le mode SECURITY DEFINER ou les droits attendus ne sont pas présents.

## Synchronisation des migrations

| Contrôle | Résultat |
|---|---:|
| Fichiers `supabase/migrations/*.sql` sur la branche | 74 |
| Entrées dans `supabase_migrations.schema_migrations` | 74 |
| Versions de fichiers absentes de DEV | 0 |
| Versions DEV absentes de la branche | 0 |
| Migration corrective | Appliquée ; version DEV `20261202181413` |

Le fichier a été nommé avec le même timestamp de version que l’entrée créée par l’application de migration. À l’état final, les versions correspondent exactement.

## Vérifications catalogue et exécution des RPC

Les assertions de migration et la lecture de `pg_proc`/ACL ont confirmé :

| Fonction | Définition | anon EXECUTE | authenticated EXECUTE | service_role EXECUTE |
|---|---|---:|---:|---:|
| `sms_record_school_payment` | SECURITY DEFINER | Non | Oui | Oui |
| `sms_convert_admission` | SECURITY DEFINER | Non | Oui | Oui |
| `sms_review_attendance_justification` | SECURITY DEFINER | Non | Oui | Oui |
| `sms_notify_attendance_late` | SECURITY DEFINER, `RETURNS trigger` | Non | Non | Oui |

La notification est une fonction trigger interne, pas une RPC à invoquer directement. Son trigger `sms_notify_attendance_late` est lié à `attendance_records` après insertion ou mise à jour du statut. Il crée une entrée lors d’un passage vers `late` et évite une seconde notification si l’ancienne valeur était déjà `late`.

### Scénarios synthétiques DEV

Le bloc de recette a créé un utilisateur, une école d’essai activée par le parcours d’abonnement d’essai existant, une année scolaire, une classe, un créneau, un élève et les objets métier nécessaires. L’identité a été injectée dans les claims locaux de la session SQL pour traverser les contrôles `auth.uid()` et les helpers d’autorisation. Il ne s’agissait pas d’un appel HTTP authenticated.

| Scénario | Résultat observé |
|---|---|
| Paiement de 400 sur une facture de 1 000 | PASS — paiement enregistré, facture à 400 et statut `partial` |
| Tentative de surpaiement | PASS — refus SQLSTATE `22023` |
| Conversion d’une admission acceptée | PASS — admission `converted`, élève créé, inscription et lien responsable créés |
| Conversion avec classe inexistante | PASS — refus SQLSTATE `22023`, admission reste `accepted` |
| Acceptation d’un justificatif d’absence | PASS — justificatif `accepted`, auteur de revue enregistré, présence `excused` |
| Décision de justificatif invalide | PASS — refus SQLSTATE `22023` |
| Modification présence `present` → `late`, 12 minutes | PASS — trigger exécuté et notification `absence_late` créée avec les minutes |
| Nettoyage des fixtures | PASS — compte, profil, école, élève, admissions, paiement, présences et notification : 0 ligne |

Les écritures ont été vérifiées après les appels, puis supprimées dans un bloc de nettoyage. Les requêtes de contrôle post-nettoyage ont retourné zéro ligne pour les éléments de recette.

## Test HTTP PostgREST anon

Appels POST faits contre `https://jnqxiggbzpbrbuydvlwf.supabase.co/rest/v1/rpc/` avec la clé publishable et sans JWT utilisateur :

| RPC | HTTP | Corps exact |
|---|---:|---|
| `sms_convert_admission` | 401 | `{"code":"42501","details":null,"hint":null,"message":"permission denied for function sms_convert_admission"}` |
| `sms_review_attendance_justification` | 401 | `{"code":"42501","details":null,"hint":null,"message":"permission denied for function sms_review_attendance_justification"}` |

Aucun test HTTP avec JWT financier n’a été réalisé.

## Snapshot du catalogue public DEV

Lecture des catalogues PostgreSQL après application :

| Objet | Nombre observé |
|---|---:|
| Tables | 93 |
| Vues | 0 |
| Fonctions | 202 |
| Triggers utilisateur | 16 |
| Politiques RLS | 354 |
| Index | 210 |

Ce snapshot documente l’état DEV, mais ne constitue pas à lui seul un diff contre une reconstruction complète des 74 migrations.

## Audit exhaustif du schéma

**NON VALIDÉ.** Aucun dump canonique de l’état final des 74 migrations n’a été construit puis comparé au catalogue complet de DEV. Il serait incorrect de déclarer qu’il n’existe aucun écart mineur. Aucun autre écart de schéma n’est donc déclaré « absent » ou corrigé sur la seule base du registre de versions.

## État final

| Contrôle | Statut |
|---|---|
| Migration corrective versionnée et appliquée | PASS |
| Fonctions SECURITY DEFINER et ACL | PASS |
| Succès métier synthétique des trois RPC directes | PASS |
| Cas d’échec des trois RPC directes | PASS |
| Déclenchement fonctionnel du trigger de retard | PASS |
| Suppression des données synthétiques | PASS |
| Refus PostgREST anon des deux RPC corrigées | PASS |
| Synchronisation des versions de migrations (74/74) | PASS |
| Comparaison exhaustive du schéma reconstruit avec DEV | **NON VALIDÉ** |
| Appels HTTP authenticated ou service_role | **NON VALIDÉ — reportés** |
| Volet caisse | **NON TOUCHÉ — reporté** |

**Verdict : NO GO pour la clôture complète du périmètre**, car la comparaison exhaustive demandée n’a pas de preuve d’exécution. Les preuves métier, permissions anon et nettoyage ci-dessus sont exécutées et consignées.
