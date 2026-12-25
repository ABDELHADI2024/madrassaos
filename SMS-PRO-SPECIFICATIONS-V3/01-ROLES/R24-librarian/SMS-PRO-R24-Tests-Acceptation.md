# SMS-PRO-R24 — Scénarios d’acceptation du Bibliothécaire

| ID | Scénario | Résultat attendu |
|---|---|---|
| BI-01 | Prêt de EX-000412 puis nouveau prêt du même code | Refus avec échéance en cours affichée |
| BI-02 | Retour avant échéance avec réservataire | Exemplaire disponible, réservataire averti le jour même |
| BI-03 | Retard de 3 jours | Relance tracée, état toujours « prêté en retard » jusqu’au retour |
| BI-04 | Perte consignée | Prêt clos sans suppression, frais transmis si configurés |
| BI-05 | Code exemplaire en double à la création | Refus du second |
| BI-06 | Inventaire avec 3 écarts | Validation seulement après constats ligne par ligne |
