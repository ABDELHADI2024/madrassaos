# SMS-PRO-R17 — Scénarios d’acceptation du Responsable communication

| ID | Scénario | Résultat attendu |
|---|---|---|
| RC-01 | Changement d’horaire pour 3 classes, 96 destinataires comptés | Envoi aux seules classes confirmées, preuve par destinataire |
| RC-02 | Classe retirée avant l’heure programmée | Aucune réception pour cette classe, exclusion journalisée |
| RC-03 | 2 échecs email sur 96 | Relance des 2 seuls, aucun doublon chez les 94 joints |
| RC-04 | Contenu métier sans le visa requis | Envoi bloqué jusqu’au visa du rôle compétent |
| RC-05 | Bulletin individuel joint à une annonce collective | Refus avec l’alternative nominative |
| RC-06 | Canal sans consentement pour un destinataire | Exclusion nommée au récapitulatif |
| RC-07 | Enquête avec cellule sous le seuil d’anonymisation | Cellule masquée, aucune réponse individuelle lisible |
| RC-08 | Événement passé | Inscriptions closes nommément |
