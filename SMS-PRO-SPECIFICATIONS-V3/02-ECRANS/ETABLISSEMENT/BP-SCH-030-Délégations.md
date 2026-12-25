# BP-SCH-030 — Délégations

BP-SCH-030 · /school/governance/delegations

> Que doit permettre cet écran ? 

## Définition et objectif

Gestion des délégations de responsabilités.

Informations affichées (source) : voir les indicateurs et colonnes de la liste ci-dessus.

Rôles concernés (source) : voir les dossiers de rôle associés.
## Parcours et présentation


Emplacements des actions : Haut droite, Ligne tableau.

Contrôle propre à cet écran (source) : Après révocation, vérifier le retrait des seuls droits délégués..

Recherche et ordre : voir les actions de filtrage et les essais ci-dessous ; filtrer avant de paginer, nombre de résultats affiché, retour retrouvant filtres et page (contrat commun, dossier R02).

## Champs et contrôles


| Champ | Requis | Format ou source | Si le contrôle échoue |
|---|---|---|---|
| Délégué | Oui | UUID | « Ce membre a déjà une délégation active » |
| Déléguant | Oui | UUID | « Vous ne pouvez pas vous déléguer à vous-même » |
| Responsabilités déléguées | Oui | Liste de responsabilités · Au moins 1 | « Sélectionnez au moins une responsabilité valide » |
| Date de début | Oui | JJ/MM/AAAA · Date valide, ≤ aujourd'hui | « La date de début est invalide » / « La date de début est postérieure à la date de fin » |
| Date de fin | Oui | JJ/MM/AAAA · Date valide, > date_debut | « La date de fin doit être postérieure à la date de début » / « La durée de délégation dépasse le maximum autorisé » |
| Motif de la délégation | Non | 0-200 caractères · Longueur max 200 | « Le motif dépasse 200 caractères » |
| Statut de la délégation | Oui | Enum · Valeurs de l'énumération | message du champ dans la source |

## Boutons et effets


| Commande | Effet au clic | Droit et conditions |
|---|---|---|
| + Nouvelle délégation | Ouvre modale G1 Résultat : « Demande de délégation enregistrée » Destination : Modale `BP-SCH-030-MODAL-001` | `school.delegations.create` · Activé : >= 2 membres · Confirmation : Non |
| Révoquer | Révoque immédiatement Résultat : « Délégation révoquée » Destination : Recharge liste | `school.delegations.revoke` · Activé : Délégation active · Confirmation : Oui |

## Règle de décision


Règle propre (source) : Après révocation, vérifier le retrait des seuls droits délégués..

Droits cités par les actions : `school.delegations.create`, `school.delegations.revoke`.

Habilitation • Par action et par rôle selon le tableau Boutons ; le périmètre reste celui des dossiers de rôle cités plus bas.

Destinataires • Voir la colonne Notification des actions et les points de vue par rôle.

## Permissions, cumul et délégations


Rôles associés dans le référentiel : owner, director. Le cumul et les délégations s’appliquent selon les dossiers de ces rôles (séparation des validations incluse) ; aucun droit supplémentaire ne se déduit de la seule présence sur cet écran.

Points de vue par rôle (dossiers V3) :
- R09 — Page OW-10
- R10 — Délégations reçues exercées dans leurs bornes

## Validation directe et par email


Des actions de cet écran exigent une confirmation (voir tableau Boutons) : elles suivent la configuration de l’école — validation directe dans l’écran ou lien personnel par email selon les deux interrupteurs de l’opération, une seule décision valable par version.

## Variantes selon la taille


Petite école : les rôles cumulés de l’Owner exercent leurs restrictions propres sur cet écran (voir leurs dossiers). Grande école : le périmètre se borne aux classes, services ou enfants affectés du rôle connecté. Groupe scolaire : aucun accès groupe sur les écrans d’établissement hors points de vue des dossiers R02–R08. Le comportement de fond est identique ; seules les habilitations changent.

## Exemple de travail


Exemple le plus précis connu pour cet écran : R09 — « Page OW-10 » (dossier R09).

Contrôle propre rappelé : Après révocation, vérifier le retrait des seuls droits délégués..

## Erreurs, notifications, historique et mobile


Aucun message d’erreur littéral dans la source : appliquer le contrat commun (erreur près du champ, saisie conservée, premier champ fautif indiqué).
Notifications : aucune pour les actions de cet écran dans la source (hors journalisation des accès sensibles selon les règles des dossiers).
Historique : les actions sensibles sont journalisées avec auteur, rôle exercé et résultat (contrat commun). Mobile : lignes en cartes, action principale et retour visibles, erreurs non masquées — rejouer l’essai mobile des essais ci-dessous.

## Contrôles de recette


1. `owner` connecté → Ouvrir `/school/governance/delegations` → Liste des délégations affichée
2. Membre cible valide, dates valides → Soumettre puis approuver la délégation → Délégation active, droits effectifs sur la période
3. Délégation active → Cliquer `Révoquer` et confirmer → Statut `revoked`, droits retirés immédiatement
4. Délégations : action « + Nouvelle délégation » disponible pour le rôle autorisé → Déclencher « + Nouvelle délégation »  → L'action s'exécute dans le périmètre de l'écran · résultat persistant après rechargement · audit présent · aucune donnée hors périmètre
5. Délégations : règle métier violée → Soumettre une donnée invalide déclenchant l'erreur métier → Refus avec le message d'erreur métier correspondant à la règle violée · aucune écriture partielle · saisie conservée si formulaire
6. Délégations : utilisateur d'un autre rôle ou d'un autre périmètre (autre école/groupe/enfant/classe) → Accès direct par URL `/school/governance/delegations` puis tentative d'action serveur → Refus explicite · aucune donnée étrangère affichée ou modifiée
7. Délégations : écran mobile 375 px, périmètre vide ou filtres sans résultat → Ouvrir l'écran puis filtrer sans résultat → Champs et boutons accessibles sur téléphone · message sans résultat · retour aux données après réinitialisation
8. Rôle autorisé, action d’écriture en cours → Double envoi → Une seule écriture confirmée · la seconde est refusée ou renvoyée au même résultat, sans doublon
4. Rejouer les cinq essais transversaux du dossier R02.

## Continuer vers


- Circuits associés : CIRC-02 à CIRC-19 selon l’écran (voir SMS-PRO-20-CIRCUITS-V3.md).
- Dossiers de rôle : `owner`, `director`.
- Modules parents : voir les fiches de pôles en `03-MODULES/` (codes des actions citées).
