# Mission 7 — Registre des anomalies

| ID | Mission | Anomalie | Statut | Détail |
|----|---------|----------|--------|--------|
| A-01 | M1/M2 | 19ème correction SQL non identifiée | NOT_IMPLEMENTED | 18 identifiées objectivement, 1 en attente de liste explicite du CTO |
| A-02 | M4 | 8 fonctions SECURITY DEFINER sur `anon` déclarées par le CTO | NOT_VERIFIED | 2 trouvées dans les migrations, 6 peut-être dans schéma préexistant |
| A-03 | M6 | Couverture faible HR / PIL / DOC | PARTIAL | HR: 2 routes, PIL: 1 route, DOC: 1 route |
| A-04 | M5 | Validation SQL/E2E bloquée | BLOCKED | Aucun accès CLI/credential DEV, aucun identifiant E2E |
| A-05 | M6 | Schéma initial (migration 0000) absent | PARTIAL | Tables présumées préexistantes, non versionnées |
| A-06 | M2 | Patches #4 et #5 en doublon | PARTIAL | Même contenu `tg_guard_school_activation`, un seul à appliquer |

## Anomalies critiques résiduelles
- A-04 : pas de validation SQL/E2E sur DEV (environnement externe requis)
- A-01 : 19ème correction non confirmée

## Aucune donnée réelle, aucun secret dans ce registre.
