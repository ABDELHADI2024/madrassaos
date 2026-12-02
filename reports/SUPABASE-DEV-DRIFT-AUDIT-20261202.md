# Audit de synchronisation Supabase DEV — 2026-12-02

**Branche :** `dev/supabase-live-baseline-integration`  
**Projet :** `sms-pro-dev` (`jnqxiggbzpbrbuydvlwf`)  
**Commit audité :** `5e607808ddc1abfdba7d5763fe41865d0623d0ec`  
**Verdict :** **NO GO — contrôles d’exécution et conformité SECURITY DEFINER non validés**

## Résumé

La comparaison des versions de migrations est exacte : 73 fichiers SQL dans `supabase/migrations/` et 73 entrées dans `supabase_migrations.schema_migrations`, avec zéro version manquante ou supplémentaire. Les quatre fonctions signalées sont présentes dans le catalogue DEV. Aucune migration n’a donc été appliquée pendant cet audit.

Cela ne suffit pas à démontrer l’équivalence complète du schéma. L’inventaire exhaustif et la comparaison objet par objet de toutes les tables, colonnes, fonctions, triggers et politiques n’ont pas été exécutés. Les essais métier des fonctions n’ont pas été exécutés non plus. Les vérifications suivantes restent **NON VALIDÉES**.

## Registre des migrations

| Contrôle | Résultat |
|---|---|
| Fichiers SQL sur la branche | 73 |
| Versions enregistrées dans DEV | 73 |
| Fichier sans version DB | Aucun |
| Version DB sans fichier correspondant | Aucune |
| Migrations appliquées pour cet audit | Aucune — ledger déjà synchronisé |

## Fonctions ciblées dans le catalogue DEV

Résultat de lecture de `pg_proc`, `has_function_privilege` et des triggers :

| Fonction | Signature SQL constatée | Présente | SECURITY DEFINER | anon EXECUTE | authenticated EXECUTE | service_role EXECUTE |
|---|---|---:|---:|---:|---:|---:|
| `sms_record_school_payment` | `(uuid, uuid, uuid, integer, payment_method, text, text) RETURNS uuid` | Oui | Oui | Non | Oui | Oui |
| `sms_convert_admission` | `(uuid, uuid, uuid, uuid, uuid) RETURNS uuid` | Oui | **Non** | Non | Oui | Oui |
| `sms_review_attendance_justification` | `(uuid, uuid, uuid, text) RETURNS uuid` | Oui | **Non** | Non | Oui | Oui |
| `sms_notify_attendance_late` | `() RETURNS trigger` | Oui | Oui | Non | Non | Oui |

**Écart confirmé :** les fonctions de conversion d’admission et de validation de justificatif sont `SECURITY INVOKER` dans DEV, alors que la consigne exige `SECURITY DEFINER` pour les quatre fonctions. Les migrations de création correspondantes dans la branche déclarent également ces deux fonctions `SECURITY INVOKER`. Aucune migration corrective de ce défaut n’existe dans les 73 fichiers de la branche auditée. Cet écart n’a pas été modifié.

`sms_notify_attendance_late` est un trigger interne, pas une RPC appelable directement : son type de retour est `trigger`, il est rattaché à `attendance_records`, et l’exécution est retirée à `anon` et `authenticated`. L’essai valide doit passer par l’événement du trigger lors d’une insertion ou mise à jour synthétique. Aucun essai de ce type n’a été réalisé.

## Cohérence SQL / Web

| Appel Web observé | Arguments transmis par le code | Signature SQL constatée | Cohérence statique |
|---|---|---|---|
| `sms_record_school_payment` dans `apps/web/src/app/school/finance/actions.ts` | `p_school_id, p_year_id, p_invoice_id, p_amount, p_method, p_reference, p_key` | 7 arguments ci-dessus | Oui |
| `sms_convert_admission` dans `apps/web/src/app/school/admissions/actions.ts` | `p_school, p_year, p_admission, p_class, p_student` | 5 arguments ci-dessus | Oui |
| `sms_review_attendance_justification` dans `apps/web/src/app/school/attendance/actions.ts` | `p_school, p_year, p_id, p_status` | 4 arguments ci-dessus | Oui |
| `sms_notify_attendance_late` | Aucun appel RPC direct repéré dans les actions auditées ; déclenchement par trigger | Trigger sans argument | Conforme au modèle trigger |

Cette vérification est statique ; les appels Web n’ont pas été exécutés contre DEV.

## Essais d’exécution et données

Le comptage des tables concernées a renvoyé zéro ligne pour `schools`, `auth.users`, `admissions`, `attendance_records`, `attendance_justifications`, `school_invoices` et `school_payments`. Il n’existe donc aucun jeu de données existant pour parcourir les branches métier. Aucun compte, école ou dossier de recette n’a été créé, et aucune donnée n’a été laissée en base.

| Essai demandé | Résultat |
|---|---|
| Exécuter un paiement synthétique via la RPC | NON VALIDÉ |
| Exécuter une conversion d’admission synthétique | NON VALIDÉ |
| Valider un justificatif synthétique | NON VALIDÉ |
| Déclencher la notification via l’événement trigger | NON VALIDÉ |
| Vérifier absence de données de recette résiduelles | PASS — aucun jeu de recette n’a été créé |
| Vérification complète objet par objet de tout le schéma | NON VALIDÉ |

La présence catalogue prouve seulement que les fonctions sont définies ; elle ne prouve pas que leurs chemins d’exécution réussissent avec des fixtures valides.

## Périmètre explicitement reporté

- Aucun changement ni audit fonctionnel approfondi du volet caisse ; aucune table `cash_movements` créée.
- Aucun test HTTP PostgREST authentifié exécuté.
- Aucun schéma ni aucune donnée métier modifiés pendant cet audit.

## Conclusion

**NO GO.** Le registre des migrations est synchronisé et les quatre objets ciblés existent. Cependant, deux fonctions ne satisfont pas l’exigence SECURITY DEFINER, les exécutions avec données synthétiques n’ont pas été validées, et la comparaison exhaustive de tous les objets de schéma reste à faire. Aucun contrôle non exécuté n’est déclaré PASS.
