# BP-SCH-060 — Rentrée et passage d'année

BP-SCH-060 · /school/year-transition

> Que doit permettre cet écran ? 

## Définition et objectif

Rentrée et passage d'année scolaire.

Informations affichées (source) : voir les indicateurs et colonnes de la liste ci-dessus.

Rôles concernés (source) : voir les dossiers de rôle associés.
## Parcours et présentation


Emplacements des actions : Haut droite.

Contrôle propre à cet écran (source) : Réexécuter la préparation sans dupliquer les inscriptions..

Recherche et ordre : voir les actions de filtrage et les essais ci-dessous ; filtrer avant de paginer, nombre de résultats affiché, retour retrouvant filtres et page (contrat commun, dossier R02).

## Champs et contrôles


NON APPLICABLE — cet écran ne présente pas de formulaire d’écriture dans la fiche source (vue de consultation ou d’action directe) : aucun champ de saisie n’est inventé. Les filtres éventuels sont décrits avec les boutons ci-dessous.

## Boutons et effets


| Commande | Effet au clic | Droit et conditions |
|---|---|---|
| Exécuter la transition | Crée les inscriptions sur l'année cible Résultat : « Transition exécutée » Destination : Recharge page | `school.year_transition.execute` · Activé : >= 1 décision · Confirmation : Oui |

## Règle de décision


Règle propre (source) : Réexécuter la préparation sans dupliquer les inscriptions..

Droits cités par les actions : `school.year_transition.execute`.

Habilitation • Par action et par rôle selon le tableau Boutons ; le périmètre reste celui des dossiers de rôle cités plus bas.

Destinataires • Voir la colonne Notification des actions et les points de vue par rôle.

## Permissions, cumul et délégations


Rôles associés dans le référentiel : owner, director, pedagogic_director, school_admin. Le cumul et les délégations s’appliquent selon les dossiers de ces rôles (séparation des validations incluse) ; aucun droit supplémentaire ne se déduit de la seule présence sur cet écran.

Points de vue par rôle (dossiers V3) :
- R09 — Assistant OW-04 ; passage validé avec contrôles
- R10 — Passage validé avec l’Owner et R11
- R11 — Page PED-05
- R13 — Préparation technique des bascules

## Validation directe et par email


Des actions de cet écran exigent une confirmation (voir tableau Boutons) : elles suivent la configuration de l’école — validation directe dans l’écran ou lien personnel par email selon les deux interrupteurs de l’opération, une seule décision valable par version.

## Variantes selon la taille


Petite école : les rôles cumulés de l’Owner exercent leurs restrictions propres sur cet écran (voir leurs dossiers). Grande école : le périmètre se borne aux classes, services ou enfants affectés du rôle connecté. Groupe scolaire : aucun accès groupe sur les écrans d’établissement hors points de vue des dossiers R02–R08. Le comportement de fond est identique ; seules les habilitations changent.

## Exemple de travail


Exemple le plus précis connu pour cet écran : R09 — « Assistant OW-04 ; passage validé avec contrôles » (dossier R09).

Contrôle propre rappelé : Réexécuter la préparation sans dupliquer les inscriptions..

## Erreurs, notifications, historique et mobile


Aucun message d’erreur littéral dans la source : appliquer le contrat commun (erreur près du champ, saisie conservée, premier champ fautif indiqué).
Notifications : aucune pour les actions de cet écran dans la source (hors journalisation des accès sensibles selon les règles des dossiers).
Historique : les actions sensibles sont journalisées avec auteur, rôle exercé et résultat (contrat commun). Mobile : lignes en cartes, action principale et retour visibles, erreurs non masquées — rejouer l’essai mobile des essais ci-dessous.

## Contrôles de recette


1. Élève admis en 6e A → Cliquer `Exécuter la transition` et confirmer → Inscription 2026-2027 créée en `6e A`
2. Rentrée et passage d'année : action « Exécuter la transition » disponible pour le rôle autorisé → Déclencher « Exécuter la transition »  → L'action s'exécute dans le périmètre de l'écran · résultat persistant après rechargement · audit présent · aucune donnée hors périmètre
3. Rentrée et passage d'année : règle métier violée → Soumettre une donnée invalide déclenchant l'erreur métier → Refus avec le message d'erreur métier correspondant à la règle violée · aucune écriture partielle · saisie conservée si formulaire
4. Rentrée et passage d'année : utilisateur d'un autre rôle ou d'un autre périmètre (autre école/groupe/enfant/classe) → Accès direct par URL `/school/year-transition` puis tentative d'action serveur → Refus explicite · aucune donnée étrangère affichée ou modifiée
5. Rentrée et passage d'année : écran mobile 375 px, périmètre vide ou filtres sans résultat → Ouvrir l'écran puis filtrer sans résultat → Champs et boutons accessibles sur téléphone · message sans résultat · retour aux données après réinitialisation
4. Rejouer les cinq essais transversaux du dossier R02.

## Continuer vers


- Circuits associés : CIRC-02 à CIRC-19 selon l’écran (voir SMS-PRO-20-CIRCUITS-V3.md).
- Dossiers de rôle : `owner`, `director`, `pedagogic_director`, `school_admin`.
- Modules parents : voir les fiches de pôles en `03-MODULES/` (codes des actions citées).
