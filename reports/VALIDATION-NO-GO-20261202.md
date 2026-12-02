# Validation — suite aux points NO GO — 2026-12-02

Branche : `dev/supabase-live-baseline-integration`  
Projet Supabase : `sms-pro-dev` (`jnqxiggbzpbrbuydvlwf`)  
Commit code validé : [`c1ced1f`](https://github.com/ABDELHADI2024/madrassaos/commit/c1ced1f9c04edb86b830815fa5e34d32c2690704)  
Run CI vert : [#84 — fix(hr): type badge variants without widening](https://github.com/ABDELHADI2024/madrassaos/actions/runs/46934343232)

## Verdict

**NO GO pour clôture complète.** La CI et le code sont désormais validés par exécution, mais les essais PostgREST avec des JWT authentifiés n'ont pas été réalisés et le flux de mouvements de caisse n'existe pas dans le code actuel. Les contrôles non exécutés restent non validés.

## Validation CI réelle

Le doute initial sur l'absence de run venait d'une réponse API GitHub en retard. L'interface Actions a montré le run #82 déclenché par push sur `5556c07`. Le workflow est actif, sans filtre `paths`, cible la branche demandée, et ses logs utilisent l'URL de `sms-pro-dev`. Les commits de correction ont également déclenché les runs #83 et #84. Le run #84 est sur le commit de code `c1ced1f`.

| Contrôle dans le run #84 | Résultat | Preuve |
|---|---|---|
| Installation `pnpm install --frozen-lockfile` | PASS | Étape CI terminée avec succès |
| Typecheck monorepo `pnpm typecheck` | PASS | `packages/types`, `packages/domain`, `packages/i18n`, `packages/ui`, `apps/mobile`, `apps/web` terminés |
| Tests existants `pnpm test` | PASS | 70 tests : types 2, i18n 2, domain 35, Web 31; 7 fichiers de tests passés |

Le total réellement observé est de 70 (35 hors domaine + 35 dans le domaine), alors que le bilan historique citait 39 tests unitaires + 35 métier. La commande `pnpm test` actuelle a exécuté tous les tests configurés et ils passent, mais l'écart de comptage de quatre tests unitaires avec ce bilan historique n'est pas expliqué par les artefacts disponibles; le chiffre exact 39+35 est donc **NON VALIDÉ**.
| Build Web `pnpm build:web` | PASS | Next.js production build terminé avec succès, compilation et 36 pages statiques générées |
| Job de validation | PASS | Run #84, job `validate`, conclusion `success` |

Le build a émis des avertissements non bloquants ESLint concernant des imports/variables inutilisés. Aucun `any` forcé ni `@ts-ignore` n'a été ajouté pour résoudre les erreurs remontées au run #82.

Le run #82 sur le commit `5556c07` avait échoué, avant ces corrections, sur cinq diagnostics TS (2 badge variants, 2 props `title` sur icônes Lucide, une valeur nulle incompatible). Ces erreurs ont été corrigées dans :
- [`1b29ca2`](https://github.com/ABDELHADI2024/madrassaos/commit/1b29ca2beec9b29d0c0084537a611c95330240c7)
- [`c1ced1f`](https://github.com/ABDELHADI2024/madrassaos/commit/c1ced1f9c04edb86b830815fa5e34d32c2690704)

## PostgREST HTTP

### RPC financières et rôle `anon`

Les quatre appels anon déjà effectués sur l'URL DEV ont tous renvoyé HTTP 401 et `42501 permission denied for function`. Les corps complets sont les suivants (un corps par RPC; le nom de fonction change) :

```json
{"code":"42501","details":null,"hint":null,"message":"permission denied for function sms_create_school_invoice"}
{"code":"42501","details":null,"hint":null,"message":"permission denied for function sms_record_school_payment"}
{"code":"42501","details":null,"hint":null,"message":"permission denied for function sms_open_school_cash_register"}
{"code":"42501","details":null,"hint":null,"message":"permission denied for function sms_close_school_cash_register"}
```

Ces essais prouvent le refus anon seulement. Les appels erronés sans paramètres ou avec une mauvaise clé ne sont pas retenus comme preuve.

### Rôles authentifiés et écritures directes

| Test demandé | Statut | Motif |
|---|---|---|
| RPC avec JWT `authenticated` | NON VALIDÉ | Aucun compte utilisateur n'existe dans DEV au contrôle (0 `auth.users`, 0 école) et aucun JWT de recette valide n'a été créé. |
| RPC avec JWT `service_role` | NON VALIDÉ | La clé secrète `service_role` n'est pas disponible par les interfaces/outils autorisés de cette session; aucune valeur n'a été extraite ou exposée. |
| POST direct INSERT/UPDATE/DELETE, factures | NON VALIDÉ | Pas de JWT financier ni de fixture école/facture pour le test HTTP. |
| POST direct INSERT/UPDATE/DELETE, paiements | NON VALIDÉ | Pas de JWT financier ni de fixtures pour le test HTTP. |
| POST direct INSERT/UPDATE/DELETE, caisses | NON VALIDÉ | Pas de JWT financier ni de fixture de caisse pour le test HTTP. |

Les contrôles SQL antérieurs sous le rôle PostgreSQL `authenticated` ne sont pas assimilés à des essais HTTP PostgREST.

## Réconciliation du flux de caisse

L'historique du commit [`8f1a484`](https://github.com/ABDELHADI2024/madrassaos/commit/8f1a48411b1499c0a499ab845afec2f33ebfff21) confirme que ce commit a remplacé :
- la création directe de facture par un appel à `sms_create_school_invoice`;
- l'ouverture du registre par `sms_open_school_cash_register`;
- la fermeture du registre par `sms_close_school_cash_register`.

Le fichier actuel `apps/web/src/app/school/finance/cash/page.tsx` lit `school_cash_registers`, affiche les soldes et propose les formulaires d'ouverture et de fermeture. Il n'appelle aucune table/API de mouvements. Contrôle SQL DEV : `school_cash_registers` existe; `cash_movements` n'existe pas; aucune école ni compte de test n'existait au contrôle.

**Conclusion caisse :** `8f1a484` relie bien les opérations d'ouverture et de fermeture aux RPC, mais n'implémente pas les mouvements d'argent pendant une session. Le cycle ouverture → mouvement → fermeture, puis l'immutabilité constatée via l'application, reste **NON VALIDÉ**. Aucune table de mouvement n'a été ajoutée; attendre l'arbitrage demandé avant de concevoir un tel flux.

## Nettoyage

Aucune donnée de recette n'a été créée durant cette validation; aucun nettoyage de fixture n'était donc nécessaire.

## État restant

Pour fermer le NO GO, il faut un mécanisme autorisé et temporaire de création d'utilisateur financier de test et l'accès contrôlé au JWT `service_role`, afin d'exécuter les tests PostgREST puis de supprimer ces fixtures. L'arbitrage reste nécessaire pour décider si le produit doit avoir un vrai registre des mouvements de caisse.