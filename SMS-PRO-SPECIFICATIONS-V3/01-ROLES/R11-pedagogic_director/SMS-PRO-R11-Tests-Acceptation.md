# SMS-PRO-R11 — Scénarios d’acceptation du Directeur pédagogique

| ID | Scénario | Résultat attendu |
|---|---|---|
| RP-01 | Série avec 2 évaluations manquantes | Validation refusée, manques nommés par matière |
| RP-02 | Coefficient nul sur une matière | Création/modification refusée au champ |
| RP-03 | Correction de note après publication | Nouvelle version datée, v1 conservée, portails basculés ensemble |
| RP-04 | Emploi du temps avec enseignant en double | Publication refusée, conflit nommé (enseignant, créneau, classes) |
| RP-05 | Remplacement d’un enseignant absent | Grille d’origine intacte, remplacement daté et habilité |
| RP-06 | Import Massar avec 4 rejets | Aperçu relu, seules les lignes valides confirmées, doublons rapprochés |
| RP-07 | Export de notes incluant un brouillon | Refus, publications seules |
| RP-08 | Changement de coefficient en cours d’année | Effet à la période suivante, moyennes publiées inchangées |
| RP-09 | R11-enseignant validant ses propres séries | Deux contextes tracés ; visa du directeur si la règle l’exige |
