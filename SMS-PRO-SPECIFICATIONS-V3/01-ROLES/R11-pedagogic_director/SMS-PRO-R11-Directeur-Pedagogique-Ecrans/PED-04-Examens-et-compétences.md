# Examens et compétences

<!--ID:PED-04-->
<!--NAV:Pages pédagogiques-->

`/school/academics/exams` · `/school/academics/competencies`

Le calendrier d’examens est-il cohérent, et les compétences suivies sans notes quand le cycle l’exige ?

## Définition et objectif

Examens (calendrier, convocations, placement en salle, résultats et procès-verbaux) et compétences (référentiels, grilles, progression individuelle, bilans sans notes pour les cycles concernés).

## Parcours et présentation

Calendrier des épreuves par classe, convocations nominatives aux seuls concernés, résultats après validation ; référentiels de compétences par cycle.

Recherche et ordre • Date d’épreuve croissante.

Informations à afficher • Épreuve, date, salle, convoqués, résultats validés ; compétence, niveau, progression.

Téléphone • Cartes par épreuve.

## Champs et contrôles

| Champ | Requis | Format ou source | Si le contrôle échoue |
|---|---|---|---|
| Épreuve | Oui | Classe(s), matière, date, durée | Chevauchement de salle refusé |
| Convocation | Calculée | Élèves des classes concernées | Classe hors épreuve exclue |
| Compétence | Oui (référentiel) | Code, cycle, descripteur | Doublon de code refusé |
| Résultat d’examen | Après validation | Version datée | Publication partielle refusée hors règle |

## Boutons et effets

| Commande | Effet | Conditions et refus |
|---|---|---|
| Planifier | Crée l’épreuve et réserve les salles | Conflits nommés |
| Convoquer | Émet les convocations des classes concernées | Aucun élève hors classe |
| Valider les résultats | Fige le procès-verbal de l’épreuve | Corrections par nouvelle version |
| Publier les bilans de compétences | Rend les bilans des cycles sans notes | Cycles chiffrés exclus par construction |

## Règle de décision

Un résultat d’examen publié ne se réécrit pas : correction = nouvelle version du procès-verbal, notifiée aux concernés.

Habilitation • Planifier et valider : R11 ; surveiller : rôles de vie scolaire selon affectation.

Destinataires • Élèves convoqués, enseignants, portails concernés à la publication des résultats.

## Permissions, cumul et délégations

L’anonymat des copies, quand il est configuré, est levé seulement au moment de la saisie des notes par les personnes habilitées au décodage.

## Validation directe et par email

Validation des résultats directe avec récapitulatif ; publication selon la configuration de l’école.

## Variantes selon la taille

Petite école : poche d’examens simple. Grande école : placements par salle et vagues par cycle.

## Exemple de travail

Examen de mathématiques de 6e le 15/01/2027 : 2 salles réservées sans chevauchement, 58 convoqués des deux classes, procès-verbal validé en v1.

## Erreurs, notifications, historique et mobile

Salle en double bloquante. Notifications aux convoqués et enseignants. Historique des versions. Mobile : cartes par épreuve.

## Contrôles de recette

1. Chevauchement de salle refusé.
2. Convocation d’un élève hors classe impossible.
3. Correction de résultat : v2 datée, v1 retrouvée.
4. Rejouer les cinq essais communs.

## Continuer vers

- PED-03 · Évaluations, notes et bulletins

---

