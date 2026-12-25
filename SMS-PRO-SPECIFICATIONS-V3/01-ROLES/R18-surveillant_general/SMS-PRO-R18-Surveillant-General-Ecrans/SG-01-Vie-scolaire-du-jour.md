# Vie scolaire du jour

<!--ID:SG-01-->
<!--NAV:Pages surveillant général-->

`/school/attendance`

Où en sont les appels, les absences non justifiées et les incidents ouverts aujourd’hui ?

## Définition et objectif

Pilotage quotidien de la présence : classes appelées ou non, absences et retards du jour, justificatifs en attente, incidents ouverts, secteurs des surveillants.

## Parcours et présentation

Cartes par classe et créneau, files par état (à appeler, à statuer, à instruire), secteurs affichés.

Recherche et ordre • Créneau croissant, gravité.

Informations à afficher • Présences du jour, absences non justifiées, retards, incidents, alertes.

Téléphone • Cartes par classe et créneau.

## Champs et contrôles

| Champ | Requis | Format ou source | Si le contrôle échoue |
|---|---|---|---|
| Classe / créneau | Oui | Planning de l’école | Hors planning signalé |
| Secteur | Lecture | Affectations des R19 | Secteur sans surveillant nommé en alerte |

## Boutons et effets

| Commande | Effet | Conditions et refus |
|---|---|---|
| Ouvrir une classe | Appel et signalements du jour | Selon les droits de présence |
| Statuer un justificatif | Décision motivée | Pièces consultées |
| Instruire un incident | Dossier complet | Mesure selon référentiel |
| Relancer un appel manquant | Au surveillant/enseignant du créneau | Jamais de correction silencieuse |

## Règle de décision

Un appel manquant reste manquant jusqu’à sa saisie par l’habilitation de terrain ; la supervision ne fabrique pas la présence.

Habilitation • Superviser toutes les présences de l’école.

Destinataires • Surveillants et enseignants des créneaux concernés ; familles sur les suites.

## Permissions, cumul et délégations

En cumul R19, les décisions restent tracées en contexte général.

## Validation directe et par email

NON APPLICABLE — pilotage ; les escalades à la direction suivent leurs canaux.

## Variantes selon la taille

Petite école : R18 seul sur le terrain. Grande école : secteurs délégués, synthèse du R18.

## Exemple de travail

À 10 h : 24 classes appelées sur 26, 2 appels manquants relancés, 5 absences du jour dont 2 justificatifs reçus à statuer, 1 incident ouvert dans la cour B.

## Erreurs, notifications, historique et mobile

Appel manquant visible jusqu’à saisie. Notifications aux classes concernées. Historique du jour conservé. Mobile : cartes par créneau.

## Contrôles de recette

1. Appel absent : jamais compté comme présence par la supervision.
2. Justificatif statué : motif et pièces au dossier.
3. Secteur sans surveillant nommé en alerte.
4. Rejouer les cinq essais communs.

## Continuer vers

- SG-02 · Absences, retards et justificatifs
- SG-03 · Discipline, sanctions et recours

---

