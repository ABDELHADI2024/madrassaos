# Tableau enseignant, classes et agenda

<!--ID:ENS-01-->
<!--NAV:Pages enseignant-->

`/portal/teacher`

Quelles classes aujourd’hui, quels devoirs à corriger et quelles notes à saisir avant l’échéance ?

## Définition et objectif

Point de départ quotidien : emploi du temps du jour dans ses classes affectées, fils de corrections et de saisies, messages non lus, absences non signalées de ses créneaux.

## Parcours et présentation

Cartes classes du jour avec matières et salles, files devoirs à corriger et notes à saisir par échéance, messages récents.

Recherche et ordre • Horaire croissant ; files par échéance.

Informations à afficher • Mes classes, présences du jour, devoirs à corriger, notes à saisir, messages non lus.

Téléphone • Cartes par classe et créneau.

## Champs et contrôles

| Champ | Requis | Format ou source | Si le contrôle échoue |
|---|---|---|---|
| Classe / créneau | Lecture | Affectations en vigueur | Classe retirée : absente des choix |
| Remplacement | Si désigné | Affectation ponctuelle datée | Hors date : accès refusé |

## Boutons et effets

| Commande | Effet | Conditions et refus |
|---|---|---|
| Ouvrir une classe | Élèves, contenus, devoirs de la classe | Affectée seulement |
| Aller à l’appel | Appel du créneau | Créneau de son emploi du temps |
| Voir les corrections | File des rendus par devoir | Échéances affichées |

## Règle de décision

Un élève hors classe ou une période verrouillée interdit la saisie partout dans le portail.

Habilitation • Ses classes et matières affectées seulement.

Destinataires • Interne ; élèves et parents seulement via publications et messages autorisés.

## Permissions, cumul et délégations

Le remplacement crée une affectation datée aux mêmes frontières ; la fin de l’affectation coupe l’accès.

## Validation directe et par email

NON APPLICABLE — consultation ; les soumissions suivent leurs pages.

## Variantes selon la taille

Petite école : l’enseignant tient tout son emploi du temps. Grande école : remplacements fréquents tracés.

## Exemple de travail

Mardi : 6e A mathématiques à 8 h, 5e B à 10 h ; 14 rendus à corriger pour jeudi, série de notes à saisir pour vendredi ; un message parent non lu dans sa conversation de 6e A.

## Erreurs, notifications, historique et mobile

Classe retirée en cours d’année : disparaît des files dès l’actualisation. Notifications de rendus et de rappels de saisie. Mobile : cartes par créneau.

## Contrôles de recette

1. Classe hors affectation par URL : refus sans aucun élève affiché.
2. Fin de remplacement à minuit : accès coupé au créneau suivant.
3. Files égales aux échéances réelles des devoirs et séries.
4. Rejouer les cinq essais communs.


---

