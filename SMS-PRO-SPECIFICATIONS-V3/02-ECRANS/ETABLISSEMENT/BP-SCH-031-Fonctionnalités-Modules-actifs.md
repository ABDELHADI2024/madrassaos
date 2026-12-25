# BP-SCH-031 — Fonctionnalités (Modules actifs)

BP-SCH-031 · /school/governance/features

> Que doit permettre cet écran ? 

## Définition et objectif

Activation et configuration des fonctionnalités modules.

Informations affichées (source) : voir les indicateurs et colonnes de la liste ci-dessus.

Rôles concernés (source) : voir les dossiers de rôle associés.
## Parcours et présentation


Emplacements des actions : Haut droite, Bas de page.

Contrôle propre à cet écran (source) : Proposer la demande d’extension si le module est exclu de l’offre..

Recherche et ordre : voir les actions de filtrage et les essais ci-dessous ; filtrer avant de paginer, nombre de résultats affiché, retour retrouvant filtres et page (contrat commun, dossier R02).

## Champs et contrôles


NON APPLICABLE — cet écran ne présente pas de formulaire d’écriture dans la fiche source (vue de consultation ou d’action directe) : aucun champ de saisie n’est inventé. Les filtres éventuels sont décrits avec les boutons ci-dessous.

## Boutons et effets


| Commande | Effet au clic | Droit et conditions |
|---|---|---|
| Actualiser | Recharge les modules activés et leurs dépendances Résultat : « Modules actualisés » / « Échec du rechargement » Destination : Même page | `school.features.read` · Confirmation : Non |
| Voir le catalogue | Ouvre le catalogue des fonctionnalités (lecture) Résultat : Catalogue affiché Destination : `BP-SCH-013` (`/school/catalog`) | `school.features.read` · Confirmation : Non |
| Retour gouvernance | Retour à la gouvernance de l’établissement Résultat : Gouvernance affichée Destination : `/school/governance` | `school.features.read` · Confirmation : Non |

## Règle de décision


Règle propre (source) : Proposer la demande d’extension si le module est exclu de l’offre..

Droits cités par les actions : `school.features.read`.

Habilitation • Par action et par rôle selon le tableau Boutons ; le périmètre reste celui des dossiers de rôle cités plus bas.

Destinataires • Voir la colonne Notification des actions et les points de vue par rôle.

## Permissions, cumul et délégations


Rôles associés dans le référentiel : owner, director, school_admin. Le cumul et les délégations s’appliquent selon les dossiers de ces rôles (séparation des validations incluse) ; aucun droit supplémentaire ne se déduit de la seule présence sur cet écran.

Points de vue par rôle (dossiers V3) :
- R09 — Page OW-03 ; lecture et demandes
- R10 — Lecture seule ; demandes via l’Owner
- R13 — Page ADM-03

## Validation directe et par email


NON APPLICABLE — aucune action de cet écran n’est soumise à un visa dans la fiche source : les actions directes sont confirmées dans la page quand elles sont sensibles et tracées au journal.

## Variantes selon la taille


Petite école : les rôles cumulés de l’Owner exercent leurs restrictions propres sur cet écran (voir leurs dossiers). Grande école : le périmètre se borne aux classes, services ou enfants affectés du rôle connecté. Groupe scolaire : aucun accès groupe sur les écrans d’établissement hors points de vue des dossiers R02–R08. Le comportement de fond est identique ; seules les habilitations changent.

## Exemple de travail


Exemple le plus précis connu pour cet écran : R09 — « Page OW-03 ; lecture et demandes » (dossier R09).

Contrôle propre rappelé : Proposer la demande d’extension si le module est exclu de l’offre..

## Erreurs, notifications, historique et mobile


Aucun message d’erreur littéral dans la source : appliquer le contrat commun (erreur près du champ, saisie conservée, premier champ fautif indiqué).
Notifications : aucune pour les actions de cet écran dans la source (hors journalisation des accès sensibles selon les règles des dossiers).
Historique : les actions sensibles sont journalisées avec auteur, rôle exercé et résultat (contrat commun). Mobile : lignes en cartes, action principale et retour visibles, erreurs non masquées — rejouer l’essai mobile des essais ci-dessous.

## Contrôles de recette


1. École avec M01–M05 → Ouvrir `/school/governance/features` → M01–M05 marqués `Actif`, M06–M14 `Non souscrit`
2. Fonctionnalités (Modules actifs) : action « Actualiser » disponible pour le rôle autorisé → Déclencher « Actualiser »  → L'action s'exécute dans le périmètre de l'écran · résultat persistant après rechargement · audit présent · aucune donnée hors périmètre
3. Fonctionnalités (Modules actifs) : règle métier violée → Soumettre une donnée invalide déclenchant l'erreur métier → Refus avec le message d'erreur métier correspondant à la règle violée · aucune écriture partielle · saisie conservée si formulaire
4. Fonctionnalités (Modules actifs) : utilisateur d'un autre rôle ou d'un autre périmètre (autre école/groupe/enfant/classe) → Accès direct par URL `/school/governance/features` puis tentative d'action serveur → Refus explicite · aucune donnée étrangère affichée ou modifiée
5. Fonctionnalités (Modules actifs) : écran mobile 375 px, périmètre vide ou filtres sans résultat → Ouvrir l'écran puis filtrer sans résultat → Champs et boutons accessibles sur téléphone · message sans résultat · retour aux données après réinitialisation
4. Rejouer les cinq essais transversaux du dossier R02.

## Continuer vers


- Circuits associés : CIRC-02 à CIRC-19 selon l’écran (voir SMS-PRO-20-CIRCUITS-V3.md).
- Dossiers de rôle : `owner`, `director`, `school_admin`.
- Modules parents : voir les fiches de pôles en `03-MODULES/` (codes des actions citées).
