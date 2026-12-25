# BP-SCH-018 — Discipline et vie scolaire

BP-SCH-018 · /school/discipline

> Que doit permettre cet écran ? 

## Définition et objectif

Suivi de la discipline et de la vie scolaire.

Informations affichées (source) : voir les indicateurs et colonnes de la liste ci-dessus.

Rôles concernés (source) : voir les dossiers de rôle associés.
## Parcours et présentation


Emplacements des actions : Haut droite.

Contrôle propre à cet écran (source) : Conserver l’historique de la décision contestée..

Recherche et ordre : voir les actions de filtrage et les essais ci-dessous ; filtrer avant de paginer, nombre de résultats affiché, retour retrouvant filtres et page (contrat commun, dossier R02).

## Champs et contrôles


| Champ | Requis | Format ou source | Si le contrôle échoue |
|---|---|---|---|
| Élève concerné | Oui | UUID | « Sélectionnez un élève inscrit dans une classe active » |
| Date de l'incident | Oui | JJ/MM/AAAA · Date valide, ≤ aujourd'hui | « La date de l'incident est invalide ou hors année scolaire » |
| Type d'incident | Oui | Enum · Valeurs de l'énumération | « Le type d'incident n'est pas valide » |
| Description de l'incident | Oui | 10-2000 caractères · Longueur min 10, max 2000 | « La description de l'incident est requise (10 à 2000 caractères) » |
| Gravité | Oui | Enum · Valeurs de l'énumération | « La gravité sélectionnée n'est pas cohérente » |
| Sanction proposée | Non | 0-500 caractères · Longueur max 500 | « La sanction proposée dépasse 500 caractères » |
| Statut de l'incident | Oui | Enum · Valeurs de l'énumération | « Ce changement de statut n'est pas autorisé pour votre rôle » |

## Boutons et effets


| Commande | Effet au clic | Droit et conditions |
|---|---|---|
| + Nouvel incident | Ouvre modale signalement incident Résultat : « Enregistrement effectué » Destination : Modale G1 | `school.discipline.create` · Activé : Toujours · Confirmation : Non |

## Règle de décision


Règle propre (source) : Conserver l’historique de la décision contestée..

Droits cités par les actions : `school.discipline.create`.

Habilitation • Par action et par rôle selon le tableau Boutons ; le périmètre reste celui des dossiers de rôle cités plus bas.

Destinataires • Voir la colonne Notification des actions et les points de vue par rôle.

## Permissions, cumul et délégations


Rôles associés dans le référentiel : owner, director, surveillant_general, surveillant. Le cumul et les délégations s’appliquent selon les dossiers de ces rôles (séparation des validations incluse) ; aucun droit supplémentaire ne se déduit de la seule présence sur cet écran.

Points de vue par rôle (dossiers V3) :
- R09 — Escalades relues ; sanctions aux rôles compétents
- R10 — Page DIR-05 ; escalades décidées
- R18 — Page SG-03
- R19 — Signalements transmis uniquement, aucune décision

## Validation directe et par email


NON APPLICABLE — aucune action de cet écran n’est soumise à un visa dans la fiche source : les actions directes sont confirmées dans la page quand elles sont sensibles et tracées au journal.

## Variantes selon la taille


Petite école : les rôles cumulés de l’Owner exercent leurs restrictions propres sur cet écran (voir leurs dossiers). Grande école : le périmètre se borne aux classes, services ou enfants affectés du rôle connecté. Groupe scolaire : aucun accès groupe sur les écrans d’établissement hors points de vue des dossiers R02–R08. Le comportement de fond est identique ; seules les habilitations changent.

## Exemple de travail


Exemple le plus précis connu pour cet écran : R09 — « Escalades relues ; sanctions aux rôles compétents » (dossier R09).

Contrôle propre rappelé : Conserver l’historique de la décision contestée..

## Erreurs, notifications, historique et mobile


Aucun message d’erreur littéral dans la source : appliquer le contrat commun (erreur près du champ, saisie conservée, premier champ fautif indiqué).
Notifications : aucune pour les actions de cet écran dans la source (hors journalisation des accès sensibles selon les règles des dossiers).
Historique : les actions sensibles sont journalisées avec auteur, rôle exercé et résultat (contrat commun). Mobile : lignes en cartes, action principale et retour visibles, erreurs non masquées — rejouer l’essai mobile des essais ci-dessous.

## Contrôles de recette


1. Rôle autorisé connecté → Ouvrir `/school/discipline` → Données de l'établissement affichées
2. Saisie valide → Enregistrer un incident → Enregistrement persisté, audit créé
3. Discipline et vie scolaire : action « + Nouvel incident » disponible pour le rôle autorisé → Déclencher « + Nouvel incident »  → L'action s'exécute dans le périmètre de l'écran · résultat persistant après rechargement · audit présent · aucune donnée hors périmètre
4. Discipline et vie scolaire : règle métier violée → Soumettre une donnée invalide déclenchant l'erreur métier → Refus avec le message d'erreur métier correspondant à la règle violée · aucune écriture partielle · saisie conservée si formulaire
5. Discipline et vie scolaire : utilisateur d'un autre rôle ou d'un autre périmètre (autre école/groupe/enfant/classe) → Accès direct par URL `/school/discipline` puis tentative d'action serveur → Refus explicite · aucune donnée étrangère affichée ou modifiée
6. Discipline et vie scolaire : écran mobile 375 px, périmètre vide ou filtres sans résultat → Ouvrir l'écran puis filtrer sans résultat → Champs et boutons accessibles sur téléphone · message sans résultat · retour aux données après réinitialisation
7. Rôle autorisé, action d’écriture en cours → Double envoi → Une seule écriture confirmée · la seconde est refusée ou renvoyée au même résultat, sans doublon
4. Rejouer les cinq essais transversaux du dossier R02.

## Continuer vers


- Circuits associés : CIRC-02 à CIRC-19 selon l’écran (voir SMS-PRO-20-CIRCUITS-V3.md).
- Dossiers de rôle : `owner`, `director`, `surveillant_general`, `surveillant`.
- Modules parents : voir les fiches de pôles en `03-MODULES/` (codes des actions citées).
