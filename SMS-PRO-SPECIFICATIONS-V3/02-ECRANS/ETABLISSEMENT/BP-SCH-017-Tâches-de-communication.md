# BP-SCH-017 — Tâches de communication

BP-SCH-017 · /school/communication/tasks

> Que doit permettre cet écran ? 

## Définition et objectif

Gestion des tâches de communication planifiées.

Informations affichées (source) : voir les indicateurs et colonnes de la liste ci-dessus.

Rôles concernés (source) : voir les dossiers de rôle associés.
## Parcours et présentation


Emplacements des actions : Haut droite.

Contrôle propre à cet écran (source) : Conserver les preuves lors d’une réaffectation..

Recherche et ordre : voir les actions de filtrage et les essais ci-dessous ; filtrer avant de paginer, nombre de résultats affiché, retour retrouvant filtres et page (contrat commun, dossier R02).

## Champs et contrôles


| Champ | Requis | Format ou source | Si le contrôle échoue |
|---|---|---|---|
| Titre de la tâche | Oui | 4-160 caractères · Longueur min 4, max 160 | « Le titre de la tâche est requis (4 à 160 caractères) » |
| Description de la tâche | Non | 0-2000 caractères · Longueur max 2000 | « La description dépasse 2000 caractères » |
| Assigné à | Oui | UUID | « Sélectionnez un membre valide » |
| Date d'échéance | Non | JJ/MM/AAAA · Date valide, ≥ aujourd'hui | « La date d'échéance est antérieure à aujourd'hui » |
| Priorité | Oui | Enum · Valeurs de l'énumération | « La priorité sélectionnée n'est pas valide » |
| Statut de la tâche | Oui | Enum · Valeurs de l'énumération | « Ce changement de statut n'est pas autorisé » |
| Type de tâche | Oui | Enum · Valeurs de l'énumération | « Le type de tâche n'est pas valide » |

## Boutons et effets


| Commande | Effet au clic | Droit et conditions |
|---|---|---|
| + Nouvelle tâche | Ouvre modale création tâche Résultat : « Enregistrement effectué » Destination : Modale G1 | `school.tasks.create` · Activé : Toujours · Confirmation : Non |

## Règle de décision


Règle propre (source) : Conserver les preuves lors d’une réaffectation..

Droits cités par les actions : `school.tasks.create`.

Habilitation • Par action et par rôle selon le tableau Boutons ; le périmètre reste celui des dossiers de rôle cités plus bas.

Destinataires • Voir la colonne Notification des actions et les points de vue par rôle.

## Permissions, cumul et délégations


Rôles associés dans le référentiel : owner, director, secretary, communication. Le cumul et les délégations s’appliquent selon les dossiers de ces rôles (séparation des validations incluse) ; aucun droit supplémentaire ne se déduit de la seule présence sur cet écran.

Points de vue par rôle (dossiers V3) :
- R09 — Suivi des campagnes de l’école
- R10 — Campagnes de direction suivies
- R14 — Page SEC-04
- R17 — Campagnes préparées et suivies

## Validation directe et par email


NON APPLICABLE — aucune action de cet écran n’est soumise à un visa dans la fiche source : les actions directes sont confirmées dans la page quand elles sont sensibles et tracées au journal.

## Variantes selon la taille


Petite école : les rôles cumulés de l’Owner exercent leurs restrictions propres sur cet écran (voir leurs dossiers). Grande école : le périmètre se borne aux classes, services ou enfants affectés du rôle connecté. Groupe scolaire : aucun accès groupe sur les écrans d’établissement hors points de vue des dossiers R02–R08. Le comportement de fond est identique ; seules les habilitations changent.

## Exemple de travail


Exemple le plus précis connu pour cet écran : R09 — « Suivi des campagnes de l’école » (dossier R09).

Contrôle propre rappelé : Conserver les preuves lors d’une réaffectation..

## Erreurs, notifications, historique et mobile


Aucun message d’erreur littéral dans la source : appliquer le contrat commun (erreur près du champ, saisie conservée, premier champ fautif indiqué).
Notifications : aucune pour les actions de cet écran dans la source (hors journalisation des accès sensibles selon les règles des dossiers).
Historique : les actions sensibles sont journalisées avec auteur, rôle exercé et résultat (contrat commun). Mobile : lignes en cartes, action principale et retour visibles, erreurs non masquées — rejouer l’essai mobile des essais ci-dessous.

## Contrôles de recette


1. Rôle autorisé connecté → Ouvrir `/school/communication/tasks` → Données de l'établissement affichées
2. Saisie valide → Créer une tâche → Enregistrement persisté, audit créé
3. Tâches de communication : action « + Nouvelle tâche » disponible pour le rôle autorisé → Déclencher « + Nouvelle tâche »  → L'action s'exécute dans le périmètre de l'écran · résultat persistant après rechargement · audit présent · aucune donnée hors périmètre
4. Tâches de communication : règle métier violée → Soumettre une donnée invalide déclenchant l'erreur métier → Refus avec le message d'erreur métier correspondant à la règle violée · aucune écriture partielle · saisie conservée si formulaire
5. Tâches de communication : utilisateur d'un autre rôle ou d'un autre périmètre (autre école/groupe/enfant/classe) → Accès direct par URL `/school/communication/tasks` puis tentative d'action serveur → Refus explicite · aucune donnée étrangère affichée ou modifiée
6. Tâches de communication : écran mobile 375 px, périmètre vide ou filtres sans résultat → Ouvrir l'écran puis filtrer sans résultat → Champs et boutons accessibles sur téléphone · message sans résultat · retour aux données après réinitialisation
7. Rôle autorisé, action d’écriture en cours → Double envoi → Une seule écriture confirmée · la seconde est refusée ou renvoyée au même résultat, sans doublon
4. Rejouer les cinq essais transversaux du dossier R02.

## Continuer vers


- Circuits associés : CIRC-02 à CIRC-19 selon l’écran (voir SMS-PRO-20-CIRCUITS-V3.md).
- Dossiers de rôle : `owner`, `director`, `secretary`, `communication`.
- Modules parents : voir les fiches de pôles en `03-MODULES/` (codes des actions citées).
