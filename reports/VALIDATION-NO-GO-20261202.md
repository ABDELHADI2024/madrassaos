# Validation des trois points NO GO — 2026-12-02

Branche : `dev/supabase-live-baseline-integration`  
Projet attendu : `sms-pro-dev` (`jnqxiggbzpbrbuydvlwf`)  
Commit évalué : `ec545a99b83dde56d8899be026b63b03d30b0921`

## Verdict

**NO GO — exécution de validation incomplète.** Aucun contrôle non exécuté n'est marqué PASS.

## Résultats

| Contrôle | Statut | Preuve d'exécution |
|---|---|---|
| Typecheck monorepo au commit évalué | NON VALIDÉ | Aucun run Actions associé à `ec545a99...` au moment du rapport. |
| Build Web au commit évalué | NON VALIDÉ | Aucun run associé au commit évalué. |
| Tests unitaires/métier (39 + 35) au commit évalué | NON VALIDÉ | Aucun run associé au commit évalué. |
| Workflow configuré pour le bon projet | PASS (configuration) | Le fichier `.github/workflows/supabase-integration.yml` contient `https://jnqxiggbzpbrbuydvlwf.supabase.co` et la clé publique `sb_publishable_...`. La clé est une clé client publique, non un secret d'administration. |
| Workflow exécuté sur commit évalué | FAIL | API GitHub Actions : liste des runs pour le SHA `ec545a99...` vide. |
| Ancien run CI | FAIL (ancien commit) | Run #61, SHA `cd21899bf0cda69e0c4e89084ff1f04fb3e9a25c`, échec de `pnpm test:v4` durant `pnpm -r typecheck`; erreurs TS1382 `payroll/page.tsx:336`, TS1003 `qualifications/page.tsx:242`. Ses logs utilisent encore l'ancienne URL `zgdjnaycsydohikejskk` et aucune clé. Ce run ne prouve rien sur le commit évalué. |
| RPC financières refusées à anon via HTTP | PASS | Quatre POST PostgREST avec la clé publishable, arguments nuls, ont reçu HTTP 401 et `{"code":"42501","details":null,"hint":null,"message":"permission denied for function <nom>"}` pour chacune des RPC listées ci-dessous. |
| RPC accessibles par authenticated/service_role via HTTP | NON VALIDÉ | Aucun JWT de test authenticated ou service_role utilisé par HTTP. |
| INSERT/UPDATE/DELETE authentifiés via PostgREST sur factures/paiements/caisses | NON VALIDÉ | Aucun JWT d'utilisateur financier de test disponible/utilisé; les contrôles sous rôle SQL ne remplacent pas ce test HTTP. |
| Table et flux de mouvements de caisse | PASS (audit du code) | L'audit précédent de `apps/web/src/app/school/finance/cash/page.tsx` a trouvé l'ouverture/fermeture de session, mais aucune table/API `cash_movements` ni écriture de ligne de mouvement. Aucun objet fantôme n'a été créé. |
| Cycle réel caisse ouverture → mouvement → fermeture → immutabilité | NON VALIDÉ | Pas de table ni de flux de mouvement à exercer; l'absence de mouvement est documentée. Les ouvertures/fermetures seules ne constituent pas le test demandé. |
| Données de recette ajoutées durant ces vérifications | PASS | Aucune donnée de recette supplémentaire créée pendant ce passage. |

## Réponses PostgREST anon observées

Endpoint : `POST https://jnqxiggbzpbrbuydvlwf.supabase.co/rest/v1/rpc/<rpc>`  
En-têtes : `apikey: <clé publishable>`, `Content-Type: application/json`, aucun JWT utilisateur.  
Pour éviter d'appeler une création valide, chaque fonction a reçu des arguments `null`.

| RPC | Corps de requête | HTTP | Corps de réponse |
|---|---|---:|---|
| `sms_create_school_invoice` | `{"p_school_id":null,"p_student_id":null,"p_academic_year_id":null,"p_amount_cents":null,"p_due_date":null}` | 401 | `{"code":"42501","details":null,"hint":null,"message":"permission denied for function sms_create_school_invoice"}` |
| `sms_record_school_payment` | `{"p_school_id":null,"p_year_id":null,"p_invoice_id":null,"p_amount":null,"p_method":null,"p_reference":null,"p_key":null}` | 401 | `{"code":"42501","details":null,"hint":null,"message":"permission denied for function sms_record_school_payment"}` |
| `sms_open_school_cash_register` | `{"p_school_id":null,"p_opening_balance_cents":null}` | 401 | `{"code":"42501","details":null,"hint":null,"message":"permission denied for function sms_open_school_cash_register"}` |
| `sms_close_school_cash_register` | `{"p_school_id":null,"p_register_id":null,"p_closing_balance_cents":null}` | 401 | `{"code":"42501","details":null,"hint":null,"message":"permission denied for function sms_close_school_cash_register"}` |

Les appels avec une clé erronée ou des paramètres absents ne sont pas comptabilisés comme preuves.

## Conclusion opérationnelle

La configuration actuelle cible le projet attendu, mais l'exécution du workflow sur le commit courant et les essais HTTP avec identités authentifiées restent requis. Les tests métier, le build et le typecheck du SHA courant ne sont pas démontrés. Le flux de mouvements de caisse n'existe pas côté application actuellement; l'ajout d'une table serait une nouvelle fonctionnalité hors du périmètre de cette validation.
