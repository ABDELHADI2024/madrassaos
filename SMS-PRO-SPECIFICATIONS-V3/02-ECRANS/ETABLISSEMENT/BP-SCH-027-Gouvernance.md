# BP-SCH-027 — Gouvernance

BP-SCH-027 · /school/governance

> Que doit permettre cet écran ? 

## Définition et objectif

Configuration de la gouvernance de l'établissement.

Informations affichées (source) : voir les indicateurs et colonnes de la liste ci-dessus.

Rôles concernés (source) : voir les dossiers de rôle associés.
## Parcours et présentation


Emplacements des actions : Carte Responsabilités, Carte Membres.

Contrôle propre à cet écran (source) : Distinguer poste vacant et compte suspendu..

Recherche et ordre : voir les actions de filtrage et les essais ci-dessous ; filtrer avant de paginer, nombre de résultats affiché, retour retrouvant filtres et page (contrat commun, dossier R02).

## Champs et contrôles


| Champ | Requis | Format ou source | Si le contrôle échoue |
|---|---|---|---|
| Établissement | Oui | UUID | « Sélectionnez un établissement valide » |
| Rôle de la gouvernance | Oui | UUID | « Sélectionnez un rôle valide » |
| Responsable | Oui | UUID | « Sélectionnez un responsable valide » |
| Délégable | Oui | Booléen | message du champ dans la source |
| Approbation requise | Oui | Booléen | message du champ dans la source |
| Seuil de montant pour approbation (MAD) | Non | MAD, 2 décimales, ≥ 0 · ≥ 0, 2 décimales | « Le seuil de montant doit être positif » |

## Boutons et effets


| Commande | Effet au clic | Droit et conditions |
|---|---|---|
| Configurer (Responsabilités) | Ouvre attribution responsabilités Résultat : Écran affiché Destination : `/school/governance/permissions` | `school.permissions.manage` · Activé : Toujours · Confirmation : Non |
| Ouvrir (Membres) | Ouvre liste membres Résultat : Liste affichée Destination : `/school/governance/memberships` | `school.members.read` · Activé : Toujours · Confirmation : Non |

## Règle de décision


Règle propre (source) : Distinguer poste vacant et compte suspendu..

Droits cités par les actions : `school.permissions.manage`, `school.members.read`.

Habilitation • Par action et par rôle selon le tableau Boutons ; le périmètre reste celui des dossiers de rôle cités plus bas.

Destinataires • Voir la colonne Notification des actions et les points de vue par rôle.

## Permissions, cumul et délégations


Rôles associés dans le référentiel : owner, director, school_admin. Le cumul et les délégations s’appliquent selon les dossiers de ces rôles (séparation des validations incluse) ; aucun droit supplémentaire ne se déduit de la seule présence sur cet écran.

Points de vue par rôle (dossiers V3) :
- R09 — Page OW-05 ; organigramme et nominations
- R10 — Organigramme lu ; nomination réservée à l’Owner
- R13 — Page ADM-01

## Validation directe et par email


NON APPLICABLE — aucune action de cet écran n’est soumise à un visa dans la fiche source : les actions directes sont confirmées dans la page quand elles sont sensibles et tracées au journal.

## Variantes selon la taille


Petite école : les rôles cumulés de l’Owner exercent leurs restrictions propres sur cet écran (voir leurs dossiers). Grande école : le périmètre se borne aux classes, services ou enfants affectés du rôle connecté. Groupe scolaire : aucun accès groupe sur les écrans d’établissement hors points de vue des dossiers R02–R08. Le comportement de fond est identique ; seules les habilitations changent.

## Exemple de travail


Exemple le plus précis connu pour cet écran : R09 — « Page OW-05 ; organigramme et nominations » (dossier R09).

Contrôle propre rappelé : Distinguer poste vacant et compte suspendu..

## Erreurs, notifications, historique et mobile


Aucun message d’erreur littéral dans la source : appliquer le contrat commun (erreur près du champ, saisie conservée, premier champ fautif indiqué).
Notifications : aucune pour les actions de cet écran dans la source (hors journalisation des accès sensibles selon les règles des dossiers).
Historique : les actions sensibles sont journalisées avec auteur, rôle exercé et résultat (contrat commun). Mobile : lignes en cartes, action principale et retour visibles, erreurs non masquées — rejouer l’essai mobile des essais ci-dessous.

## Contrôles de recette


1. `owner` connecté → Ouvrir `/school/governance` → 3 KPI et 6 cartes affichés
2. `owner` → Cliquer `Configurer` sur Responsabilités → Redirection vers `/school/governance/permissions`
3. `teacher` sans délégation → Accès direct `/school/governance` → Refus serveur, redirection `/school/dashboard`
4. Gouvernance : action « Configurer (Responsabilités) » disponible pour le rôle autorisé → Déclencher « Configurer (Responsabilités) »  → L'action s'exécute dans le périmètre de l'écran · résultat persistant après rechargement · audit présent · aucune donnée hors périmètre
5. Gouvernance : règle métier violée → Soumettre une donnée invalide déclenchant l'erreur métier → Refus avec le message d'erreur métier correspondant à la règle violée · aucune écriture partielle · saisie conservée si formulaire
6. Gouvernance : utilisateur d'un autre rôle ou d'un autre périmètre (autre école/groupe/enfant/classe) → Accès direct par URL `/school/governance` puis tentative d'action serveur → Refus explicite · aucune donnée étrangère affichée ou modifiée
7. Gouvernance : écran mobile 375 px, périmètre vide ou filtres sans résultat → Ouvrir l'écran puis filtrer sans résultat → Champs et boutons accessibles sur téléphone · message sans résultat · retour aux données après réinitialisation
8. Rôle autorisé, action d’écriture en cours → Double envoi → Une seule écriture confirmée · la seconde est refusée ou renvoyée au même résultat, sans doublon
4. Rejouer les cinq essais transversaux du dossier R02.

## Continuer vers


- Circuits associés : CIRC-02 à CIRC-19 selon l’écran (voir SMS-PRO-20-CIRCUITS-V3.md).
- Dossiers de rôle : `owner`, `director`, `school_admin`.
- Modules parents : voir les fiches de pôles en `03-MODULES/` (codes des actions citées).
