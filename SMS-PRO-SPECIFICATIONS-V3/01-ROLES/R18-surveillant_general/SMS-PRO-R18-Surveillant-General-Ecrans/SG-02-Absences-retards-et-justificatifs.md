# Absences, retards et justificatifs

<!--ID:SG-02-->
<!--NAV:Pages surveillant général-->

`/school/attendance`

Quels signalements regrouper, quelles pièces vérifier, et comment statuer sans effacer l’initial ?

## Définition et objectif

Instruction des absences et retards : regroupement des signalements (enseignants, surveillants), vérification des justificatifs familiaux, statut justifié ou non justifié selon le règlement, information de la famille et suivi des répétitions.

## Parcours et présentation

Dossiers par élève avec chronologie des signalements et des pièces, demandes de complément datées, décisions motivées.

Recherche et ordre • Répétition décroissante, date.

Informations à afficher • Élève (habilité), signalements, justificatifs, statut, décisions antérieures.

Téléphone • Cartes par dossier.

## Champs et contrôles

| Champ | Requis | Format ou source | Si le contrôle échoue |
|---|---|---|---|
| Signalement | Lecture | Source (enseignant/R19), créneau | Source manquante signalée |
| Justificatif | Si reçu | Pièce et date de réception | Illisible = complément demandé |
| Statut | Décision | Justifié, non justifié, complément demandé | Sans motif refusé |
| Seuil de répétition | Configurable | Événements sur la période | Alerte au seuil nommé |

## Boutons et effets

| Commande | Effet | Conditions et refus |
|---|---|---|
| Regrouper les signalements | Chronologie unique de l’élève | Doublons rapprochés nommément |
| Demander un complément | À la famille avec échéance | Pièces nommées |
| Statuer | Justifié ou non justifié motivé | Initial et correction conservés |
| Saisir la direction | Escalade avec dossier complet | Au-delà du référentiel |

## Règle de décision

Statuer sur justification selon la règle de vie scolaire ; saisir la direction si nécessaire ; actualiser le suivi et informer la famille des prochaines étapes. Une absence contestée garde le signalement initial et la correction.

Habilitation • Instruire et statuer dans le référentiel de l’école.

Destinataires • Famille sur chaque statut ; enseignants et surveillants du dossier.

## Permissions, cumul et délégations

Le R19 signale ; le R18 statue. En cumul, les deux étapes restent tracées.

## Validation directe et par email

Décisions directes tracées ; notifications familiales par les canaux autorisés.

## Variantes selon la taille

Petite école : instruction directe par le R18 unique. Grande école : dossiers par cycle préparés par les R19.

## Exemple de travail

3 semaines d’absences répétées : signalements regroupés, 2 justificatifs valides, 3 jours non justifiés motivés, famille informée du seuil suivant et de l’escalade possible.

## Erreurs, notifications, historique et mobile

Justificatif vague : complément nommé au lieu d’un statut hâtif. Historique complet par élève. Mobile : cartes par dossier.

## Contrôles de recette

1. Statuer sans motif : impossible.
2. Correction d’un statut : initial et correction coexistent.
3. Doublon de signalement rapproché avec la source conservée.
4. Rejouer les cinq essais communs.

## Continuer vers

- SG-03 · Discipline, sanctions et recours

---

