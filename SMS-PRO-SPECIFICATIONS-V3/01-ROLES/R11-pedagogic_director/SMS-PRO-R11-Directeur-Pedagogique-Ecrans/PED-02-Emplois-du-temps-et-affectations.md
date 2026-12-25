# Emplois du temps et affectations

<!--ID:PED-02-->
<!--NAV:Pages pédagogiques-->

`/school/timetable`

Chaque enseignant, classe et salle est-il libre au même moment — et qui remplace une absence ?

## Définition et objectif

Construction des emplois du temps sans conflit d’enseignant, de classe ou de salle ; affectation des enseignants aux classes et matières ; remplacements ponctuels tracés.

## Parcours et présentation

Grille par classe et par enseignant avec conflits surlignés textuellement (pas seulement en couleur), génération assistée puis validation humaine.

Recherche et ordre • Conflits en tête, classe.

Informations à afficher • Créneau, classe, matière, enseignant, salle, conflit éventuel.

Téléphone • Liste des créneaux et conflits en cartes (la grille complète reste desktop).

## Champs et contrôles

| Champ | Requis | Format ou source | Si le contrôle échoue |
|---|---|---|---|
| Créneau | Oui | Jour et horaires du calendrier | Hors calendrier refusé |
| Enseignant | Oui | Affecté à la matière de la classe | Non affecté : conflit nommé |
| Salle | Selon la matière | Salle du site avec capacité | Capacité insuffisante signalée |
| Remplacement | Si absence | Remplaçant habilité à la matière | Remplaçant non habilité refusé |

## Boutons et effets

| Commande | Effet | Conditions et refus |
|---|---|---|
| Générer sans conflits | Propose une grille respectant les contraintes | Unions de créneaux existants signalées |
| Valider et publier | Rend la grille opposable aux portails concernés | Conflits bloquants levés exigés |
| Affecter un remplaçant | Remplace un créneau daté | Historique du titulaire conservé |
| Exporter | Grilles datées par classe/enseignant | Droit d’export des emplois publiés |

## Règle de décision

Aucun doublon d’enseignant, de classe ou de salle au même créneau dans une version publiée. Un remplacement ne réécrit jamais la grille d’origine.

Habilitation • Construire et valider : R11 ; publier : selon la règle de l’école.

Destinataires • Enseignants et classes concernés ; familles pour les changements publiés.

## Permissions, cumul et délégations

Disponibilités déclarées par les enseignants ; le R11 arbitre les conflits, jamais en supprimant silencieusement un cours.

## Validation directe et par email

Publication directe après récapitulatif des conflits levés ; versioning à chaque republication.

## Variantes selon la taille

Petite école : grilles manuelles simples. Grande école : génération assistée par cycle, validations par niveau.

## Exemple de travail

Conflit détecté : l’enseignant de mathématiques est affecté à 6e A et 5e B le mardi 10 h. La grille n’est pas publiable tant que le conflit n’est pas levé par réaffectation datée.

## Erreurs, notifications, historique et mobile

Conflits nommés texte + couleur. Notifications aux enseignants concernés à la publication et aux remplacements. Historique des versions. Mobile : conflits et créneaux en cartes.

## Contrôles de recette

1. Publier avec un conflit bloquant : refus avec les trois ressources en conflit nommées.
2. Remplacer un enseignant absent : grille d’origine intacte, remplacement daté visible.
3. Double publication de la même version : aucun doublon de créneau côté portails.
4. Rejouer les cinq essais communs.

## Continuer vers

- PED-03 · Évaluations, notes et bulletins
- PED-04 · Examens et compétences

---

