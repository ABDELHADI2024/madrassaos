# BP-PAR-001 — Tableau de bord parent

BP-PAR-001 · /portal/parent

> Que doit permettre cet écran ? 

## Définition et objectif

Tableau de bord parent avec vue des enfants.

Informations affichées (source) : voir les indicateurs et colonnes de la liste ci-dessus.

Rôles concernés (source) : voir les dossiers de rôle associés.
## Parcours et présentation


Emplacements des actions : Haut droite.

Contrôle propre à cet écran (source) : Sélectionner un second enfant sans réutiliser les alertes du premier..

Recherche et ordre : voir les actions de filtrage et les essais ci-dessous ; filtrer avant de paginer, nombre de résultats affiché, retour retrouvant filtres et page (contrat commun, dossier R02).

## Champs et contrôles


NON APPLICABLE — cet écran ne présente pas de formulaire d’écriture dans la fiche source (vue de consultation ou d’action directe) : aucun champ de saisie n’est inventé. Les filtres éventuels sont décrits avec les boutons ci-dessous.

## Boutons et effets


| Commande | Effet au clic | Droit et conditions |
|---|---|---|
| Voir détails | Ouvre la fiche des enfants rattachés Résultat : Fiche affichée / « Accès refusé » Destination : `/portal/parent/children` | `parent.dashboard.read` · Activé : Toujours · Confirmation : Non |

## Règle de décision


Règle propre (source) : Sélectionner un second enfant sans réutiliser les alertes du premier..

Droits cités par les actions : `parent.dashboard.read`.

Habilitation • Par action et par rôle selon le tableau Boutons ; le périmètre reste celui des dossiers de rôle cités plus bas.

Destinataires • Voir la colonne Notification des actions et les points de vue par rôle.

## Permissions, cumul et délégations


Rôles associés dans le référentiel : parent. Le cumul et les délégations s’appliquent selon les dossiers de ces rôles (séparation des validations incluse) ; aucun droit supplémentaire ne se déduit de la seule présence sur cet écran.

Points de vue par rôle (dossiers V3) :
- R26 — Page PAR-01

## Validation directe et par email


NON APPLICABLE — aucune action de cet écran n’est soumise à un visa dans la fiche source : les actions directes sont confirmées dans la page quand elles sont sensibles et tracées au journal.

## Variantes selon la taille


Petite école : les rôles cumulés de l’Owner exercent leurs restrictions propres sur cet écran (voir leurs dossiers). Grande école : le périmètre se borne aux classes, services ou enfants affectés du rôle connecté. Groupe scolaire : chaque école forme un contexte cloisonné dans le même compte ; aucun croisement entre écoles. Le comportement de fond est identique ; seules les habilitations changent.

## Exemple de travail


Exemple le plus précis connu pour cet écran : R26 — « Page PAR-01 » (dossier R26).

Contrôle propre rappelé : Sélectionner un second enfant sans réutiliser les alertes du premier..

## Erreurs, notifications, historique et mobile


Aucun message d’erreur littéral dans la source : appliquer le contrat commun (erreur près du champ, saisie conservée, premier champ fautif indiqué).
Notifications : aucune pour les actions de cet écran dans la source (hors journalisation des accès sensibles selon les règles des dossiers).
Historique : les actions sensibles sont journalisées avec auteur, rôle exercé et résultat (contrat commun). Mobile : lignes en cartes, action principale et retour visibles, erreurs non masquées — rejouer l’essai mobile des essais ci-dessous.

## Contrôles de recette


1. `parent` avec enfant `Yassine` rattaché → Accéder à `/portal/parent` → Tableau de bord de `Yassine` affiché (absences, notes, reste dû, annonces)
2. Enfant `Yassine` sélectionné → Clic sur « Voir détails » (D1) → Redirection vers `/portal/parent/children`
3. `parent` avec 2 enfants → Changer d'enfant dans le sélecteur → Les KPI et listes sont rechargées pour l'enfant sélectionné · aucune donnée de l'autre enfant
4. Facture échue de l'enfant → Ouvrir `/portal/parent` → Le KPI « reste dû » affiche le montant dû en MAD · liste factures avec échéance
5. Écran 375 px → Ouvrir `/portal/parent` → Sélecteur d'enfant, KPI empilées, listes en cartes, sans débordement horizontal
6. Aucun enfant rattaché → Ouvrir `/portal/parent` → État vide « Aucun enfant rattaché » · aucune donnée scolaire
7. `parent` d'un autre enfant → Accès direct à `/portal/parent` → Refus serveur · zéro donnée d'un autre enfant
4. Rejouer les cinq essais transversaux du dossier R02.

## Continuer vers


- Circuits associés : CIRC-02, CIRC-06, CIRC-08, CIRC-09, CIRC-11, CIRC-14, CIRC-16, CIRC-17.
- Dossiers de rôle : `parent`.
- Modules parents : voir les fiches de pôles en `03-MODULES/` (codes des actions citées).
