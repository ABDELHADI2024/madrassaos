# BP-PRT-001 — Tableau de bord enseignant

BP-PRT-001 · /portal/teacher

> Que doit permettre cet écran ? 

## Définition et objectif

Tableau de bord enseignant avec classes et élèves assignés.

Informations affichées (source) : voir les indicateurs et colonnes de la liste ci-dessus.

Rôles concernés (source) : voir les dossiers de rôle associés.
## Parcours et présentation


Emplacements des actions : Haut droite.

Contrôle propre à cet écran (source) : Donner priorité à la séance en cours..

Recherche et ordre : voir les actions de filtrage et les essais ci-dessous ; filtrer avant de paginer, nombre de résultats affiché, retour retrouvant filtres et page (contrat commun, dossier R02).

## Champs et contrôles


NON APPLICABLE — cet écran ne présente pas de formulaire d’écriture dans la fiche source (vue de consultation ou d’action directe) : aucun champ de saisie n’est inventé. Les filtres éventuels sont décrits avec les boutons ci-dessous.

## Boutons et effets


| Commande | Effet au clic | Droit et conditions |
|---|---|---|
| Faire l'appel | Ouvre la page d’appel sans écrire Résultat : Page d’appel affichée / « Créneau inaccessible » Destination : `/portal/teacher/attendance` | `teacher.dashboard.read` · Activé : Créneau affecté accessible · Confirmation : Non |

## Règle de décision


Règle propre (source) : Donner priorité à la séance en cours..

Droits cités par les actions : `teacher.dashboard.read`.

Habilitation • Par action et par rôle selon le tableau Boutons ; le périmètre reste celui des dossiers de rôle cités plus bas.

Destinataires • Voir la colonne Notification des actions et les points de vue par rôle.

## Permissions, cumul et délégations


Rôles associés dans le référentiel : teacher. Le cumul et les délégations s’appliquent selon les dossiers de ces rôles (séparation des validations incluse) ; aucun droit supplémentaire ne se déduit de la seule présence sur cet écran.

Points de vue par rôle (dossiers V3) :
- R20 — Page ENS-01

## Validation directe et par email


NON APPLICABLE — aucune action de cet écran n’est soumise à un visa dans la fiche source : les actions directes sont confirmées dans la page quand elles sont sensibles et tracées au journal.

## Variantes selon la taille


Petite école : les rôles cumulés de l’Owner exercent leurs restrictions propres sur cet écran (voir leurs dossiers). Grande école : le périmètre se borne aux classes, services ou enfants affectés du rôle connecté. Groupe scolaire : aucun accès groupe sur les écrans d’établissement hors points de vue des dossiers R02–R08. Le comportement de fond est identique ; seules les habilitations changent.

## Exemple de travail


Exemple le plus précis connu pour cet écran : R20 — « Page ENS-01 » (dossier R20).

Contrôle propre rappelé : Donner priorité à la séance en cours..

## Erreurs, notifications, historique et mobile


Aucun message d’erreur littéral dans la source : appliquer le contrat commun (erreur près du champ, saisie conservée, premier champ fautif indiqué).
Notifications : aucune pour les actions de cet écran dans la source (hors journalisation des accès sensibles selon les règles des dossiers).
Historique : les actions sensibles sont journalisées avec auteur, rôle exercé et résultat (contrat commun). Mobile : lignes en cartes, action principale et retour visibles, erreurs non masquées — rejouer l’essai mobile des essais ci-dessous.

## Contrôles de recette


1. `teacher` affecté à `6e A` → Accéder à `/portal/teacher` → Uniquement les données de `6e A` visibles · KPI classes, cours du jour, appels en attente, notes en attente
2. Créneau affecté du jour accessible → Clic sur « Faire l'appel » (D1) → Redirection vers `/portal/teacher/attendance` avec le créneau prérempli, sans écriture
3. `teacher` affecté à `6e A` → Ouvrir `/portal/teacher` → Les créneaux d'autres classes ne sont pas visibles · KPI limitées au périmètre
4. Créneau du jour non fait → Ouvrir `/portal/teacher` → Le KPI « appels en attente » compte `1` · liste « cours du jour » avec action « Faire l'appel »
5. Écran 375 px → Ouvrir `/portal/teacher` → KPI empilées, cours du jour en cartes avec action, sans débordement horizontal
6. Aucun affectation active → Ouvrir `/portal/teacher` → État vide « Aucune classe affectée » · aucune donnée d'une autre classe
7. `teacher` d'une autre école → Accès direct à `/portal/teacher` → Refus serveur · zéro donnée d'une autre école ou classe
4. Rejouer les cinq essais transversaux du dossier R02.

## Continuer vers


- Circuits associés : CIRC-04, CIRC-06, CIRC-07, CIRC-09.
- Dossiers de rôle : `teacher`.
- Modules parents : voir les fiches de pôles en `03-MODULES/` (codes des actions citées).
