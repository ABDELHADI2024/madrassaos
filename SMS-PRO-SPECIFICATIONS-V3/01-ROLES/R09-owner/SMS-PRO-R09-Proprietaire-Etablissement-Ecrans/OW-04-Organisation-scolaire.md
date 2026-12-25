# Organisation scolaire

<!--ID:OW-04-->
<!--NAV:Pages du propriétaire-->

`/school/academics` (années, classes, salles)

Comment préparer l’année — cycles, niveaux, classes, salles, calendrier — sans conflit avant ouverture ?

## Définition et objectif

Préparation de la structure scolaire : année en cours ou en préparation, cycles et niveaux, classes et capacités, salles, calendrier. Les conflits (capacité dépassée, salle double) sont signalés avant l’ouverture de l’année.

## Parcours et présentation

Assistant de rentrée par étapes : année, cycles/niveaux, classes, salles, calendrier ; contrôles de conflits en continu.

Recherche et ordre • Étapes par dépendance / anomalies en tête.

Informations à afficher • Année, cycles, classes, effectifs prévus, capacités, salles, conflits.

Téléphone • Étapes empilées, anomalies toujours visibles.

## Champs et contrôles

| Champ | Requis | Format ou source | Si le contrôle échoue |
|---|---|---|---|
| Année scolaire | Oui | Libellé et dates de début/fin | Dates incohérentes refusées |
| Cycle / niveau | Oui | Référentiel de l’école | Doublon de niveau refusé |
| Classe | Oui | Nom, niveau, capacité > 0 | Capacité nulle refusée |
| Salle | Non | Sites de l’école | Salle d’un autre site signalée |
| Calendrier | Oui pour ouvrir | Périodes et vacances déclarées | Chevauchement de périodes refusé |

## Boutons et effets

| Commande | Effet | Conditions et refus |
|---|---|---|
| Préparer l’année suivante | Copie la structure en brouillon daté | L’année en cours n’est jamais réécrite |
| Vérifier les conflits | Liste capacités, salles et chevauchements | Bloquant ou avertissement nommé |
| Ouvrir l’année | Rend la structure opposable | Conflits bloquants levés exigés |

## Règle de décision

Une année ouverte ne se modifie qu’en nouvelle version datée ; les affectations d’élèves déjà réalisées ne sont pas déplacées silencieusement.

Habilitation • Préparer et ouvrir par l’Owner ou le directeur pédagogique selon les mandats ; l’ouverture annuelle est un visa structurant.

Destinataires • Équipe pédagogique à l’ouverture ; familles sur les changements qui les concernent.

## Permissions, cumul et délégations

L’Owner peut tout préparer seul ; la préparation déléguée au R11 reste sans ouverture automatique.

## Validation directe et par email

Ouverture d’année : confirmation directe avec récapitulatif des conflits levés ; visa email seulement si la politique de l’école l’impose.

## Variantes selon la taille

Petite école : une année, peu de classes, préparation par l’Owner. Grande école : cycles et sites multiples, conflits vérifiés par site.

## Exemple de travail

Rentrée 2027-2028 préparée à partir de 2026-2027 : la 6e A affiche 32 élèves prévus pour une capacité de 30 — conflit bloquant nommé avant ouverture.

## Erreurs, notifications, historique et mobile

Capacité dépassée et salle en double nommées ligne par ligne. Historique des ouvertures conservé. Mobile : anomalies en tête sur chaque étape.

## Contrôles de recette

1. Ouvrir avec un conflit bloquant : refus avec la ligne fautive.
2. Copie d’année : l’année source inchangée.
3. Modification après ouverture : nouvelle version datée.
4. Rejouer les cinq essais communs.

## Continuer vers

- OW-05 · Organigramme et nominations
- OW-14 · Pilotage pédagogique

---

