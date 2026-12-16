# Mission 01 — Audit sécurité et isolation

## Prouvé en M01
- Accès anon refusé (401/42501) sur `profiles` et `schools` du DEV confirmé : l'anon ne lit pas ces tables métier.
- Chaîne de session statique inchangée (fail-closed, correctif 9881740 ancêtre de HEAD) ; tests web/rbac verts (102 tests web).

## BLOCKED / NOT TESTED
- Isolation inter-écoles/groupes/parents/élèves par rôles : **NOT TESTED** (comptes + accès authentifié requis, M01-F04/G).
- Privilèges effectifs webhook (anon/authenticated/service_role sur colonne secret) : **BLOCKED** sans accès DB ; migration locale `20261209191000` présente et actions applicatives testées unitairement.
- Fonctions DEFINER `search_path`, grants PUBLIC, tables sans RLS en base réelle : **BLOCKED** (analyse statique M00 conservée comme hypothèses P1, non promues en FAIL prouvé).

## Aucun P0 prouvé en M01. Aucune migration corrective préparée faute de preuve distante.
