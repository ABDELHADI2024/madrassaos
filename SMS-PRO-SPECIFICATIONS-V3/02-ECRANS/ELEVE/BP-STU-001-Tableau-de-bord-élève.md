# BP-STU-001 — Tableau de bord élève

BP-STU-001 · /portal/student

> Que doit permettre cet écran ? 

## Définition et objectif

Tableau de bord élève avec emploi du temps.

Informations affichées (source) : voir les indicateurs et colonnes de la liste ci-dessus.

Rôles concernés (source) : voir les dossiers de rôle associés.
## Parcours et présentation


Emplacements des actions : Haut droite.

Contrôle propre à cet écran (source) : Ne montrer que les données de l’élève connecté..

Recherche et ordre : voir les actions de filtrage et les essais ci-dessous ; filtrer avant de paginer, nombre de résultats affiché, retour retrouvant filtres et page (contrat commun, dossier R02).

## Champs et contrôles


NON APPLICABLE — cet écran ne présente pas de formulaire d’écriture dans la fiche source (vue de consultation ou d’action directe) : aucun champ de saisie n’est inventé. Les filtres éventuels sont décrits avec les boutons ci-dessous.

## Boutons et effets


| Commande | Effet au clic | Droit et conditions |
|---|---|---|
| Voir devoirs | Ouvre la liste des devoirs publiés Résultat : Liste affichée / « Accès refusé » Destination : `/portal/student/homework` | `student.dashboard.read` · Activé : Toujours · Confirmation : Non |

## Règle de décision


Règle propre (source) : Ne montrer que les données de l’élève connecté..

Droits cités par les actions : `student.dashboard.read`.

Habilitation • Par action et par rôle selon le tableau Boutons ; le périmètre reste celui des dossiers de rôle cités plus bas.

Destinataires • Voir la colonne Notification des actions et les points de vue par rôle.

## Permissions, cumul et délégations


Rôles associés dans le référentiel : student. Le cumul et les délégations s’appliquent selon les dossiers de ces rôles (séparation des validations incluse) ; aucun droit supplémentaire ne se déduit de la seule présence sur cet écran.

Points de vue par rôle (dossiers V3) :
- R27 — Page STU-01

## Validation directe et par email


NON APPLICABLE — aucune action de cet écran n’est soumise à un visa dans la fiche source : les actions directes sont confirmées dans la page quand elles sont sensibles et tracées au journal.

## Variantes selon la taille


Petite école : les rôles cumulés de l’Owner exercent leurs restrictions propres sur cet écran (voir leurs dossiers). Grande école : le périmètre se borne aux classes, services ou enfants affectés du rôle connecté. Groupe scolaire : chaque école forme un contexte cloisonné dans le même compte ; aucun croisement entre écoles. Le comportement de fond est identique ; seules les habilitations changent.

## Exemple de travail


Exemple le plus précis connu pour cet écran : R27 — « Page STU-01 » (dossier R27).

Contrôle propre rappelé : Ne montrer que les données de l’élève connecté..

## Erreurs, notifications, historique et mobile


Aucun message d’erreur littéral dans la source : appliquer le contrat commun (erreur près du champ, saisie conservée, premier champ fautif indiqué).
Notifications : aucune pour les actions de cet écran dans la source (hors journalisation des accès sensibles selon les règles des dossiers).
Historique : les actions sensibles sont journalisées avec auteur, rôle exercé et résultat (contrat commun). Mobile : lignes en cartes, action principale et retour visibles, erreurs non masquées — rejouer l’essai mobile des essais ci-dessous.

## Contrôles de recette


1. `student` inscrit en `6e A` → Accéder à `/portal/student` → Tableau de bord personnel affiché (cours, devoirs, notes)
2. Devoir publié non rendu → Clic sur « Voir devoirs » (D1) → Redirection vers `/portal/student/homework`
3. `student` de `6e A` → Ouvrir `/portal/student` → Uniquement les données de `6e A` visibles · aucune donnée d'une autre classe
4. Aucune note publiée → Ouvrir `/portal/student` → Le KPI « notes » affiche « — » (aucune donnée) et non 0 · liste vide avec état vide
5. Écran 375 px → Ouvrir `/portal/student` → KPI empilées, cours en cartes, sans débordement horizontal
6. Aucun cours aujourd'hui → Ouvrir `/portal/student` → État vide « Aucun cours aujourd'hui » · aucune donnée d'un autre jour
7. `student` d'un autre établissement → Accès direct à `/portal/student` → Refus serveur · zéro donnée d'un autre établissement ou d'un autre élève
4. Rejouer les cinq essais transversaux du dossier R02.

## Continuer vers


- Circuits associés : CIRC-04, CIRC-06, CIRC-08, CIRC-09, CIRC-18.
- Dossiers de rôle : `student`.
- Modules parents : voir les fiches de pôles en `03-MODULES/` (codes des actions citées).
