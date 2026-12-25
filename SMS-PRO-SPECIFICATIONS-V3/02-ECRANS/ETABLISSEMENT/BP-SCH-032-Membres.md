# BP-SCH-032 — Membres

BP-SCH-032 · /school/governance/memberships

> Que doit permettre cet écran ? 

## Définition et objectif

Gestion des membres de l'établissement.

Informations affichées (source) : voir les indicateurs et colonnes de la liste ci-dessus.

Rôles concernés (source) : voir les dossiers de rôle associés.
## Parcours et présentation


Emplacements des actions : Haut droite, Ligne tableau.

Contrôle propre à cet écran (source) : Rattacher une personne existante sans dupliquer son identité..

Recherche et ordre : voir les actions de filtrage et les essais ci-dessous ; filtrer avant de paginer, nombre de résultats affiché, retour retrouvant filtres et page (contrat commun, dossier R02).

## Champs et contrôles


| Champ | Requis | Format ou source | Si le contrôle échoue |
|---|---|---|---|
| Utilisateur à inviter | Oui | UUID | « Cet utilisateur est déjà membre de cet établissement » |
| Rôle de base | Oui | UUID | « Sélectionnez un rôle valide » |
| Email d'invitation | Oui | format email · Format email, max 254 | « L'email d'invitation est invalide » |
| Statut de l'affectation | Oui | Enum · Valeurs de l'énumération | message du champ dans la source |
| Date d'effet | Non | JJ/MM/AAAA · Date valide | « La date d'effet est postérieure à aujourd'hui » |

## Boutons et effets


| Commande | Effet au clic | Droit et conditions |
|---|---|---|
| + Inviter membre | Ouvre modale G1 Résultat : « Invitation envoyée » Destination : Modale `BP-SCH-032-MODAL-001` | `school.members.create` · Activé : Toujours · Confirmation : Non |
| Responsab. | Ouvre config responsabilités du membre Résultat : Écran ouvert Destination : `/school/governance/permissions?member=[id]` | `school.permissions.manage` · Activé : Membre actif · Confirmation : Non |
| Suspendre / Activer | Bascule `is_active` Résultat : « Statut mis à jour » Destination : Recharge liste | `school.members.suspend` · Activé : Membre existant · Confirmation : Oui |

## Règle de décision


Règle propre (source) : Rattacher une personne existante sans dupliquer son identité..

Droits cités par les actions : `school.members.create`, `school.permissions.manage`, `school.members.suspend`.

Habilitation • Par action et par rôle selon le tableau Boutons ; le périmètre reste celui des dossiers de rôle cités plus bas.

Destinataires • Voir la colonne Notification des actions et les points de vue par rôle.

## Permissions, cumul et délégations


Rôles associés dans le référentiel : owner, director, school_admin. Le cumul et les délégations s’appliquent selon les dossiers de ces rôles (séparation des validations incluse) ; aucun droit supplémentaire ne se déduit de la seule présence sur cet écran.

Points de vue par rôle (dossiers V3) :
- R09 — Page OW-08
- R10 — Registre lu ; gestion à l’Owner/R13
- R13 — Page ADM-02

## Validation directe et par email


Des actions de cet écran exigent une confirmation (voir tableau Boutons) : elles suivent la configuration de l’école — validation directe dans l’écran ou lien personnel par email selon les deux interrupteurs de l’opération, une seule décision valable par version.

## Variantes selon la taille


Petite école : les rôles cumulés de l’Owner exercent leurs restrictions propres sur cet écran (voir leurs dossiers). Grande école : le périmètre se borne aux classes, services ou enfants affectés du rôle connecté. Groupe scolaire : aucun accès groupe sur les écrans d’établissement hors points de vue des dossiers R02–R08. Le comportement de fond est identique ; seules les habilitations changent.

## Exemple de travail


Exemple le plus précis connu pour cet écran : R09 — « Page OW-08 » (dossier R09).

Contrôle propre rappelé : Rattacher une personne existante sans dupliquer son identité..

## Erreurs, notifications, historique et mobile


Aucun message d’erreur littéral dans la source : appliquer le contrat commun (erreur près du champ, saisie conservée, premier champ fautif indiqué).
Notifications : aucune pour les actions de cet écran dans la source (hors journalisation des accès sensibles selon les règles des dossiers).
Historique : les actions sensibles sont journalisées avec auteur, rôle exercé et résultat (contrat commun). Mobile : lignes en cartes, action principale et retour visibles, erreurs non masquées — rejouer l’essai mobile des essais ci-dessous.

## Contrôles de recette


1. `owner` connecté → Ouvrir `/school/governance/memberships` → Liste des membres de l'école affichée
2. Email valide, rôle `secretary` → Inviter membre → Membership créé, invitation envoyée
3. Ligne `Nadia Alami` → Cliquer `Responsab.` → Redirection vers `/school/governance/permissions?member=[id]`
4. Membre `secretary` actif → Cliquer `Suspendre` et confirmer → `is_active` passe à `false`, accès bloqué
5. Membres : action « + Inviter membre » disponible pour le rôle autorisé → Déclencher « + Inviter membre »  → L'action s'exécute dans le périmètre de l'écran · résultat persistant après rechargement · audit présent · aucune donnée hors périmètre
6. Membres : règle métier violée → Soumettre une donnée invalide déclenchant l'erreur métier → Refus avec le message d'erreur métier correspondant à la règle violée · aucune écriture partielle · saisie conservée si formulaire
7. Membres : utilisateur d'un autre rôle ou d'un autre périmètre (autre école/groupe/enfant/classe) → Accès direct par URL `/school/governance/memberships` puis tentative d'action serveur → Refus explicite · aucune donnée étrangère affichée ou modifiée
8. Membres : écran mobile 375 px, périmètre vide ou filtres sans résultat → Ouvrir l'écran puis filtrer sans résultat → Champs et boutons accessibles sur téléphone · message sans résultat · retour aux données après réinitialisation
9. Rôle autorisé, action d’écriture en cours → Double envoi → Une seule écriture confirmée · la seconde est refusée ou renvoyée au même résultat, sans doublon
4. Rejouer les cinq essais transversaux du dossier R02.

## Continuer vers


- Circuits associés : CIRC-02 à CIRC-19 selon l’écran (voir SMS-PRO-20-CIRCUITS-V3.md).
- Dossiers de rôle : `owner`, `director`, `school_admin`.
- Modules parents : voir les fiches de pôles en `03-MODULES/` (codes des actions citées).
