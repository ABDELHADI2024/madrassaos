# BP-SCH-001 — Tableau de bord établissement

BP-SCH-001 · /school/dashboard

> Que doit permettre cet écran ? Vue d'ensemble de l'établissement avec indicateurs clés par domaine.

## Définition et objectif


Vue d'ensemble de l'établissement avec indicateurs clés par domaine.

Informations affichées (source) : Année, effectif, absences, résultats, recettes.

Rôles concernés (source) : Propriétaire d'établissement, Directeur d'établissement, Directeur pédagogique, Responsable financier, Administrateur d'établissement, Secrétaire, Responsable admissions, Responsable RH, Responsable communication, Surveillant général, Surveillant, Enseignant, Personnel, Responsable transport, Responsable cantine, Bibliothécaire, Infirmier.

## Parcours et présentation


Emplacements des actions : Ligne du tableau classes, Carte alerte.

Contrôle propre à cet écran (source) : Conserver la même période en ouvrant le détail d’un indicateur..

Recherche et ordre : voir les actions de filtrage et les essais ci-dessous ; filtrer avant de paginer, nombre de résultats affiché, retour retrouvant filtres et page (contrat commun, dossier R02).

## Champs et contrôles


NON APPLICABLE — cet écran ne présente pas de formulaire d’écriture dans la fiche source (vue de consultation ou d’action directe) : aucun champ de saisie n’est inventé. Les filtres éventuels sont décrits avec les boutons ci-dessous.

## Boutons et effets


| Commande | Effet au clic | Droit et conditions |
|---|---|---|
| Voir détail classe | Ouverture du détail de la classe Résultat : Détail classe affiché Destination : `/school/academics/classes/[id]` | school.classes.read · Activé : Classe existe · Confirmation : Non |
| Gérer une alerte | Ouverture du détail de l'alerte Résultat : Détail alerte affiché Destination : `/school/dashboard/alert/[id]` | school.dashboard.read · Activé : Alerte existe · Confirmation : Non |

## Règle de décision


Règle propre (source) : Conserver la même période en ouvrant le détail d’un indicateur..

Droits cités par les actions : school.classes.read, school.dashboard.read.

Habilitation • Par action et par rôle selon le tableau Boutons ; le périmètre reste celui des dossiers de rôle cités plus bas.

Destinataires • Voir la colonne Notification des actions et les points de vue par rôle.

## Permissions, cumul et délégations


Rôles associés dans le référentiel : owner, director, pedagogic_director, finance, school_admin, secretary, admissions, hr, communication, surveillant_general, surveillant, teacher, staff, transport_manager, canteen_manager, librarian, nurse. Le cumul et les délégations s’appliquent selon les dossiers de ces rôles (séparation des validations incluse) ; aucun droit supplémentaire ne se déduit de la seule présence sur cet écran.

Points de vue par rôle (dossiers V3) :
- R09 — Page OW-01 ci-dessus ; lecture transversale et décisions structurantes
- R10 — Page DIR-01 ; files de décision opérationnelles
- R11 — Vues pédagogiques : séries en retard, matières sans enseignant
- R12 — Page FIN-00 ; synthèse financière
- R13 — Page ADM-01 ; vues techniques seulement
- R14 — Page SEC-01 ; files administratives

## Validation directe et par email


NON APPLICABLE — aucune action de cet écran n’est soumise à un visa dans la fiche source : les actions directes sont confirmées dans la page quand elles sont sensibles et tracées au journal.

## Variantes selon la taille


Petite école : les rôles cumulés de l’Owner exercent leurs restrictions propres sur cet écran (voir leurs dossiers). Grande école : le périmètre se borne aux classes, services ou enfants affectés du rôle connecté. Groupe scolaire : aucun accès groupe sur les écrans d’établissement hors points de vue des dossiers R02–R08. Le comportement de fond est identique ; seules les habilitations changent.

## Exemple de travail


Exemple le plus précis connu pour cet écran : R09 — « Page OW-01 ci-dessus ; lecture transversale et décisions structurantes » (dossier R09).

Contrôle propre rappelé : Conserver la même période en ouvrant le détail d’un indicateur..

## Erreurs, notifications, historique et mobile


Aucun message d’erreur littéral dans la source : appliquer le contrat commun (erreur près du champ, saisie conservée, premier champ fautif indiqué).
Notifications : aucune pour les actions de cet écran dans la source (hors journalisation des accès sensibles selon les règles des dossiers).
Historique : les actions sensibles sont journalisées avec auteur, rôle exercé et résultat (contrat commun). Mobile : lignes en cartes, action principale et retour visibles, erreurs non masquées — rejouer l’essai mobile des essais ci-dessous.

## Contrôles de recette


1. `director` connecté, école active → Accéder à `/school/dashboard` → Tableau de bord affiché avec les KPI (élèves, personnel, réussite, facturé, encaissé, présences)
2. `owner`, `director` ou `pedagogic_director` → Clic sur « Voir détail classe » (D1) → Redirection vers `/school/academics/classes/[id]`
3. `owner`, `director` ou `surveillant_general` → Clic sur une alerte (D2) → Redirection vers le détail de l'alerte
4. `teacher` connecté → Accès à `/school/dashboard` → Tableau de bord affiché avec les KPI autorisés pour `teacher` (périmètre de ses classes) · KPI financiers masqués
5. `finance` connecté → Ouvrir `/school/dashboard` → KPI facturé et encaissé affichés en MAD (période visible) · autres KPI pédagogiques masqués si non autorisés
6. Écran 375 px → Ouvrir `/school/dashboard` → KPI empilées, classes en cartes, présences du jour et alertes affichées, actions rapides en bas
7. Aucune classe avec élèves → Ouvrir `/school/dashboard` → Le KPI « réussite » affiche « — » (dénominateur nul) et non 0 % · liste classes vide avec état vide
8. `school_admin` d'une autre école → Accès direct à `/school/dashboard` → Refus serveur · zéro donnée d'une autre école
4. Rejouer les cinq essais transversaux du dossier R02.

## Continuer vers


- Circuits associés : CIRC-02 à CIRC-19 selon l’écran (voir SMS-PRO-20-CIRCUITS-V3.md).
- Dossiers de rôle : `owner`, `director`, `pedagogic_director`, `finance`, `school_admin`, `secretary`, `admissions`, `hr`, `communication`, `surveillant_general`, `surveillant`, `teacher`, `staff`, `transport_manager`, `canteen_manager`, `librarian`, `nurse`.
- Modules parents : voir les fiches de pôles en `03-MODULES/` (codes des actions citées).
