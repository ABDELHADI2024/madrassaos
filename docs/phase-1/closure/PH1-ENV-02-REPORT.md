# PH1-ENV-02 D.3 — Rapport officiel (Livrable 3)

Branche : `fix/phase-1-functional-stabilization` — Snapshot de référence :
`supabase/live-baseline/restore-dev-v2.sql` (350 244 o).

## Compte rendu MACV

| Contrôle | Statut | Preuve |
|---|---|---|
| D.3-A Précontrôles (repo propre, branche, HEAD) | PASS (API) | Lectures API GitHub sur la branche ; HEAD/inventaire confirmés au commit `4ff1c86` puis travaux publiés. |
| Autopsie statique du snapshot (structure du fichier) | PASS (partielle) | Fichier présent, restauré avec succès en CI historique (run 48246231868 : restauration PASS). |
| D.3-B Catalogues dynamiques post-restauration | NOT TESTED | Aucun runtime PostgreSQL disponible depuis cet environnement (pas de Docker/psql). |
| D.3-C Réconciliation 120 migrations | PARTIEL | Matrice publiée (Livrable 1) : 22 REPLAY_REQUIRED justifiés statiquement ; 84 NOT_VERIFIED dynamique ; 3 no-op démontrés. |
| D.3-D Collisions de versions | PASS (analyse) | 3 collisions analysées et documentées (commit `c4ec1ac`) ; 1 no-op exclu du plan. |
| D.3-E Dépendances critiques | PARTIEL | Ordre du plan = lexicographique ; dépendances entrantes satisfaites par le snapshot (hypothèse à valider en CI). |
| D.3-F Plan de rejeu | PASS (publication) | `supabase/baseline/verified-post-checkpoint.txt` : 22 lignes, tri strict, fichiers existants non vides, conforme au parseur du workflow. |
| D.3-G Correction du workflow | NOT TESTED (aucune modification requise à ce stade) | Le parseur est satisfait par le plan publié ; toute correction supplémentaire attend les logs CI réels. |
| D.3-H Deux reconstructions vierges | NOT TESTED | Exécution CI/agent local requise. |
| D.3-I Validation structurelle | NOT TESTED | Idem. |
| D.3-J Non-régression applicative | NOT TESTED (cet environnement) | Historique CI : validate PASS sur run 48246231868 (commit `4d32952`) — à rejouer sur le SHA final. |
| D.3-K Publication GitHub | PASS | Commits listés ci-dessous ; CI déclenchée par push. |

## Décisions clés

1. **Plan de rejeu = les 22 migrations NO_NAME_MATCH** (absentes de l'historique DEV ⇒ nécessairement
   absentes du snapshot issu de DEV). Aucune migration EXACT_HISTORY n'est rejouée sans preuve
   dynamique d'absence — l'inverse (les rejouer toutes) violerait l'idempotence et provoquerait des
   collisions d'objets déjà présents.
2. **Découverte** : trois fichiers sont des no-op comment-only (`notif_boundary_owner_fix`,
   `v4_roles_policy_wrapper`, `notif_read_v4`). Les effets DEV enregistrés sous ces deux derniers
   noms n'ont pas de porteur SQL GitHub : seul `notif_owner_policy_fix.sql` porte l'effet, d'où son
   inclusion dans le plan.
3. Aucun stub, aucun `|| true`, aucune migration renommée, aucun contact avec DEV distant ou main.

## Commits

- `c4ec1ac` — analyse des collisions (précédent).
- Commit courant — Livrable 1 (matrice), Livrable 2 (plan), Livrable 3 (rapport).

## Anomalies restantes / risques

- Équivalence SQL des 11 NAME_MATCH restants non démontrée (NOT_VERIFIED).
- Preuve dynamique d'appartenance des 84 EXACT_HISTORY au snapshot non collectée.
- Collisions de préfixe résiduelles pour les futures commandes Supabase CLI.
- CI : le rejeu du plan peut révéler des dépendances manquantes (tables extraites « verbatim »
  sans CREATE TABLE — cf. `docs/LOT-A-BASELINE-DEPENDENCY-MAP.md`) ; corrections à faire en boucle
  sur les logs réels.

## Verdict

**PH1-ENV-02 — PARTIEL / BLOCKED (exécution) — JUSTIFICATION ET PREUVES**

Les livrables statiques (matrice, plan, rapport, collisions) sont publiés avec preuves de fichiers.
Les conditions obligatoires §17 non remplies : deux reconstructions vierges, comparaison de
catalogues, assertions structurelles, tests SQL, CI verte sur le SHA final. Le verdict PASS ne peut
pas être proposé sans ces exécutions réelles.
