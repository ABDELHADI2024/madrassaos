# BP-SCH-034 — Permissions et attribution des responsabilités

BP-SCH-034 · /school/governance/permissions

> Que doit permettre cet écran ? 

## Définition et objectif

Attribution des permissions et responsabilités.

Informations affichées (source) : voir les indicateurs et colonnes de la liste ci-dessus.

Rôles concernés (source) : voir les dossiers de rôle associés.
## Parcours et présentation


Emplacements des actions : Bas droite, Bas gauche.

Contrôle propre à cet écran (source) : Comparer avant et après en tenant compte des autres mandats..

Recherche et ordre : voir les actions de filtrage et les essais ci-dessous ; filtrer avant de paginer, nombre de résultats affiché, retour retrouvant filtres et page (contrat commun, dossier R02).

## Champs et contrôles


NON APPLICABLE — cet écran ne présente pas de formulaire d’écriture dans la fiche source (vue de consultation ou d’action directe) : aucun champ de saisie n’est inventé. Les filtres éventuels sont décrits avec les boutons ci-dessous.

## Boutons et effets


| Commande | Effet au clic | Droit et conditions |
|---|---|---|
| Enregistrer | Enregistre les responsabilités et dates Résultat : « Responsabilités mises à jour » Destination : Recharge page | `school.permissions.manage` · Activé : Membre sélectionné, aucune incompatibilité · Confirmation : Oui |
| Révoquer tout | Retire toutes les responsabilités supplémentaires Résultat : « Responsabilités révoquées » Destination : Recharge page | `school.permissions.manage` · Activé : >= 1 resp. supp. · Confirmation : Oui |

## Règle de décision


Règle propre (source) : Comparer avant et après en tenant compte des autres mandats..

Droits cités par les actions : `school.permissions.manage`.

Habilitation • Par action et par rôle selon le tableau Boutons ; le périmètre reste celui des dossiers de rôle cités plus bas.

Destinataires • Voir la colonne Notification des actions et les points de vue par rôle.

## Permissions, cumul et délégations


Rôles associés dans le référentiel : owner, director. Le cumul et les délégations s’appliquent selon les dossiers de ces rôles (séparation des validations incluse) ; aucun droit supplémentaire ne se déduit de la seule présence sur cet écran.

Points de vue par rôle (dossiers V3) :
- R09 — Page OW-09
- R10 — Ses droits effectifs relus ; attribution à l’Owner

## Validation directe et par email


Des actions de cet écran exigent une confirmation (voir tableau Boutons) : elles suivent la configuration de l’école — validation directe dans l’écran ou lien personnel par email selon les deux interrupteurs de l’opération, une seule décision valable par version.

## Variantes selon la taille


Petite école : les rôles cumulés de l’Owner exercent leurs restrictions propres sur cet écran (voir leurs dossiers). Grande école : le périmètre se borne aux classes, services ou enfants affectés du rôle connecté. Groupe scolaire : aucun accès groupe sur les écrans d’établissement hors points de vue des dossiers R02–R08. Le comportement de fond est identique ; seules les habilitations changent.

## Exemple de travail


Exemple le plus précis connu pour cet écran : R09 — « Page OW-09 » (dossier R09).

Contrôle propre rappelé : Comparer avant et après en tenant compte des autres mandats..

## Erreurs, notifications, historique et mobile


Aucun message d’erreur littéral dans la source : appliquer le contrat commun (erreur près du champ, saisie conservée, premier champ fautif indiqué).
Notifications : aucune pour les actions de cet écran dans la source (hors journalisation des accès sensibles selon les règles des dossiers).
Historique : les actions sensibles sont journalisées avec auteur, rôle exercé et résultat (contrat commun). Mobile : lignes en cartes, action principale et retour visibles, erreurs non masquées — rejouer l’essai mobile des essais ci-dessous.

## Contrôles de recette


1. `owner` connecté, membre `secretary` → Sélectionner `Nadia Alami` → Responsabilités de base verrouillées, supplémentaires affichées
2. Module `M05` actif → Cocher `Saisie encaissements` et enregistrer → Permission `school.payments.create` ajoutée, menu Paiements visible pour le membre
3. Responsabilité supplémentaire active → Cliquer `Révoquer tout` et confirmer → Droits supplémentaires retirés immédiatement
4. Module `M07` non souscrit → Tenter d'activer `Transport` → Case désactivée, refus serveur si appel direct
5. Permissions et attribution des responsabilités : action « Enregistrer » disponible pour le rôle autorisé → Déclencher « Enregistrer »  → L'action s'exécute dans le périmètre de l'écran · résultat persistant après rechargement · audit présent · aucune donnée hors périmètre
6. Permissions et attribution des responsabilités : règle métier violée → Soumettre une donnée invalide déclenchant l'erreur métier → Refus avec le message d'erreur métier correspondant à la règle violée · aucune écriture partielle · saisie conservée si formulaire
7. Permissions et attribution des responsabilités : utilisateur d'un autre rôle ou d'un autre périmètre (autre école/groupe/enfant/classe) → Accès direct par URL `/school/governance/permissions` puis tentative d'action serveur → Refus explicite · aucune donnée étrangère affichée ou modifiée
8. Permissions et attribution des responsabilités : écran mobile 375 px, périmètre vide ou filtres sans résultat → Ouvrir l'écran puis filtrer sans résultat → Champs et boutons accessibles sur téléphone · message sans résultat · retour aux données après réinitialisation
4. Rejouer les cinq essais transversaux du dossier R02.

## Continuer vers


- Circuits associés : CIRC-02 à CIRC-19 selon l’écran (voir SMS-PRO-20-CIRCUITS-V3.md).
- Dossiers de rôle : `owner`, `director`.
- Modules parents : voir les fiches de pôles en `03-MODULES/` (codes des actions citées).
