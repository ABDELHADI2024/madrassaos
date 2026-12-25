# BP-PRT-003 — Emploi du temps enseignant

BP-PRT-003 · /portal/teacher/timetable

> Que doit permettre cet écran ? 

## Définition et objectif

Fiche élève avec suivi pédagogique complet.

Informations affichées (source) : voir les indicateurs et colonnes de la liste ci-dessus.

Rôles concernés (source) : voir les dossiers de rôle associés.
## Parcours et présentation


Emplacements des actions : Haut droite.

Contrôle propre à cet écran (source) : Signaler la collision entre deux affectations du professeur..

Recherche et ordre : voir les actions de filtrage et les essais ci-dessous ; filtrer avant de paginer, nombre de résultats affiché, retour retrouvant filtres et page (contrat commun, dossier R02).

## Champs et contrôles


NON APPLICABLE — cet écran ne présente pas de formulaire d’écriture dans la fiche source (vue de consultation ou d’action directe) : aucun champ de saisie n’est inventé. Les filtres éventuels sont décrits avec les boutons ci-dessous.

## Boutons et effets


| Commande | Effet au clic | Droit et conditions |
|---|---|---|
| Exporter PDF | Télécharge l'emploi du temps PDF Résultat : « Enregistrement effectué » Destination : Recharge page | `teacher.timetable.read` · Activé : Formulaire valide · Confirmation : Non |

## Règle de décision


Règle propre (source) : Signaler la collision entre deux affectations du professeur..

Droits cités par les actions : `teacher.timetable.read`.

Habilitation • Par action et par rôle selon le tableau Boutons ; le périmètre reste celui des dossiers de rôle cités plus bas.

Destinataires • Voir la colonne Notification des actions et les points de vue par rôle.

## Permissions, cumul et délégations


Rôles associés dans le référentiel : teacher. Le cumul et les délégations s’appliquent selon les dossiers de ces rôles (séparation des validations incluse) ; aucun droit supplémentaire ne se déduit de la seule présence sur cet écran.

Points de vue par rôle (dossiers V3) :
- R20 — Ses créneaux et remplacements datés

## Validation directe et par email


NON APPLICABLE — aucune action de cet écran n’est soumise à un visa dans la fiche source : les actions directes sont confirmées dans la page quand elles sont sensibles et tracées au journal.

## Variantes selon la taille


Petite école : les rôles cumulés de l’Owner exercent leurs restrictions propres sur cet écran (voir leurs dossiers). Grande école : le périmètre se borne aux classes, services ou enfants affectés du rôle connecté. Groupe scolaire : aucun accès groupe sur les écrans d’établissement hors points de vue des dossiers R02–R08. Le comportement de fond est identique ; seules les habilitations changent.

## Exemple de travail


Exemple le plus précis connu pour cet écran : R20 — « Ses créneaux et remplacements datés » (dossier R20).

Contrôle propre rappelé : Signaler la collision entre deux affectations du professeur..

## Erreurs, notifications, historique et mobile


Aucun message d’erreur littéral dans la source : appliquer le contrat commun (erreur près du champ, saisie conservée, premier champ fautif indiqué).
Notifications : aucune pour les actions de cet écran dans la source (hors journalisation des accès sensibles selon les règles des dossiers).
Historique : les actions sensibles sont journalisées avec auteur, rôle exercé et résultat (contrat commun). Mobile : lignes en cartes, action principale et retour visibles, erreurs non masquées — rejouer l’essai mobile des essais ci-dessous.

## Contrôles de recette


1. `teacher` affecté à `6e A` → Ouvrir `/portal/teacher/timetable` → Uniquement les données de `6e A` visibles
2. Saisie valide sur `6e A` → Exporter l'emploi du temps → Enregistrement persisté, audit créé
3. Emploi du temps enseignant : action « Exporter PDF » disponible pour le rôle autorisé → Déclencher « Exporter PDF »  → L'action s'exécute dans le périmètre de l'écran · résultat persistant après rechargement · audit présent · aucune donnée hors périmètre
4. Emploi du temps enseignant : règle métier violée → Soumettre une donnée invalide déclenchant l'erreur métier → Refus avec le message d'erreur métier correspondant à la règle violée · aucune écriture partielle · saisie conservée si formulaire
5. Emploi du temps enseignant : utilisateur d'un autre rôle ou d'un autre périmètre (autre école/groupe/enfant/classe) → Accès direct par URL `/portal/teacher/timetable` puis tentative d'action serveur → Refus explicite · aucune donnée étrangère affichée ou modifiée
6. Emploi du temps enseignant : écran mobile 375 px, périmètre vide ou filtres sans résultat → Ouvrir l'écran puis filtrer sans résultat → Champs et boutons accessibles sur téléphone · message sans résultat · retour aux données après réinitialisation
4. Rejouer les cinq essais transversaux du dossier R02.

## Continuer vers


- Circuits associés : CIRC-04, CIRC-06, CIRC-07, CIRC-09.
- Dossiers de rôle : `teacher`.
- Modules parents : voir les fiches de pôles en `03-MODULES/` (codes des actions citées).
