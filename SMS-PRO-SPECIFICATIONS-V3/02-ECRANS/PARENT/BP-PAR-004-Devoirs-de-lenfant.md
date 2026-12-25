# BP-PAR-004 — Devoirs de l'enfant

BP-PAR-004 · /portal/parent/homework

> Que doit permettre cet écran ? 

## Définition et objectif

Messagerie avec l'établissement.

Informations affichées (source) : voir les indicateurs et colonnes de la liste ci-dessus.

Rôles concernés (source) : voir les dossiers de rôle associés.
## Parcours et présentation


Emplacements des actions : Haut droite.

Contrôle propre à cet écran (source) : Distinguer la lecture parentale du dépôt personnel de l’élève..

Recherche et ordre : voir les actions de filtrage et les essais ci-dessous ; filtrer avant de paginer, nombre de résultats affiché, retour retrouvant filtres et page (contrat commun, dossier R02).

## Champs et contrôles


NON APPLICABLE — cet écran ne présente pas de formulaire d’écriture dans la fiche source (vue de consultation ou d’action directe) : aucun champ de saisie n’est inventé. Les filtres éventuels sont décrits avec les boutons ci-dessous.

## Boutons et effets


| Commande | Effet au clic | Droit et conditions |
|---|---|---|
| Voir détail | Exécute l'action métier Résultat : « Action effectuée » Destination : `/portal/parent/homework` | `parent.homework.read` · Activé : Toujours · Confirmation : Non |

## Règle de décision


Règle propre (source) : Distinguer la lecture parentale du dépôt personnel de l’élève..

Droits cités par les actions : `parent.homework.read`.

Habilitation • Par action et par rôle selon le tableau Boutons ; le périmètre reste celui des dossiers de rôle cités plus bas.

Destinataires • Voir la colonne Notification des actions et les points de vue par rôle.

## Permissions, cumul et délégations


Rôles associés dans le référentiel : parent. Le cumul et les délégations s’appliquent selon les dossiers de ces rôles (séparation des validations incluse) ; aucun droit supplémentaire ne se déduit de la seule présence sur cet écran.

Points de vue par rôle (dossiers V3) :
- R26 — Consignes publiées, dépôt à l’élève

## Validation directe et par email


NON APPLICABLE — aucune action de cet écran n’est soumise à un visa dans la fiche source : les actions directes sont confirmées dans la page quand elles sont sensibles et tracées au journal.

## Variantes selon la taille


Petite école : les rôles cumulés de l’Owner exercent leurs restrictions propres sur cet écran (voir leurs dossiers). Grande école : le périmètre se borne aux classes, services ou enfants affectés du rôle connecté. Groupe scolaire : chaque école forme un contexte cloisonné dans le même compte ; aucun croisement entre écoles. Le comportement de fond est identique ; seules les habilitations changent.

## Exemple de travail


Exemple le plus précis connu pour cet écran : R26 — « Consignes publiées, dépôt à l’élève » (dossier R26).

Contrôle propre rappelé : Distinguer la lecture parentale du dépôt personnel de l’élève..

## Erreurs, notifications, historique et mobile


Aucun message d’erreur littéral dans la source : appliquer le contrat commun (erreur près du champ, saisie conservée, premier champ fautif indiqué).
Notifications : aucune pour les actions de cet écran dans la source (hors journalisation des accès sensibles selon les règles des dossiers).
Historique : les actions sensibles sont journalisées avec auteur, rôle exercé et résultat (contrat commun). Mobile : lignes en cartes, action principale et retour visibles, erreurs non masquées — rejouer l’essai mobile des essais ci-dessous.

## Contrôles de recette


1. `parent` connecté → Ouvrir `/portal/parent/homework` → Uniquement les données autorisées affichées
2. Tentative accès à un autre élève → Accès direct URL/API → Refus serveur, zéro fuite de données
3. Devoirs de l'enfant : action « Voir détail » disponible pour le rôle autorisé → Déclencher « Voir détail »  → L'action s'exécute dans le périmètre de l'écran · résultat persistant après rechargement · audit présent · aucune donnée hors périmètre
4. Devoirs de l'enfant : règle métier violée → Soumettre une donnée invalide déclenchant l'erreur métier → Refus avec le message d'erreur métier correspondant à la règle violée · aucune écriture partielle · saisie conservée si formulaire
5. Devoirs de l'enfant : utilisateur d'un autre rôle ou d'un autre périmètre (autre école/groupe/enfant/classe) → Accès direct par URL `/portal/parent/homework` puis tentative d'action serveur → Refus explicite · aucune donnée étrangère affichée ou modifiée
6. Devoirs de l'enfant : écran mobile 375 px, périmètre vide ou filtres sans résultat → Ouvrir l'écran puis filtrer sans résultat → Champs et boutons accessibles sur téléphone · message sans résultat · retour aux données après réinitialisation
4. Rejouer les cinq essais transversaux du dossier R02.

## Continuer vers


- Circuits associés : CIRC-02, CIRC-06, CIRC-08, CIRC-09, CIRC-11, CIRC-14, CIRC-16, CIRC-17.
- Dossiers de rôle : `parent`.
- Modules parents : voir les fiches de pôles en `03-MODULES/` (codes des actions citées).
