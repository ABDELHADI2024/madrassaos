# BP-SCH-007 — Emplois du temps

BP-SCH-007 · /school/academics/timetable

> Que doit permettre cet écran ? 

## Définition et objectif

Construction et affichage des emplois du temps de l'établissement.

Informations affichées (source) : voir les indicateurs et colonnes de la liste ci-dessus.

Rôles concernés (source) : voir les dossiers de rôle associés.
## Parcours et présentation


Emplacements des actions : Haut droite.

Contrôle propre à cet écran (source) : Expliquer le conflit avant de proposer un autre créneau..

Recherche et ordre : voir les actions de filtrage et les essais ci-dessous ; filtrer avant de paginer, nombre de résultats affiché, retour retrouvant filtres et page (contrat commun, dossier R02).

## Champs et contrôles


| Champ | Requis | Format ou source | Si le contrôle échoue |
|---|---|---|---|
| Classe | Oui | UUID | « Sélectionnez une classe valide » |
| Matière | Oui | UUID | « La matière n'est pas dans le programme de cette classe » |
| Enseignant | Oui | UUID | « Cet enseignant n'est pas affecté à cette matière » |
| Salle | Non | UUID | « Cette salle est déjà occupée à ce créneau » |
| Jour de la semaine | Oui | Enum · Valeurs de l'énumération | « Le jour sélectionné n'est pas valide » |
| Heure de début | Oui | HH:MM · Format HH:MM, 08:00-18:00 | « L'heure de début est invalide » |
| Heure de fin | Oui | HH:MM · Format HH:MM, 08:00-18:00 | « L'heure de fin précède l'heure de début » |
| Statut du créneau | Oui | Enum · Valeurs de l'énumération | message du champ dans la source |

## Boutons et effets


| Commande | Effet au clic | Droit et conditions |
|---|---|---|
| + Ajouter créneau | Ouvre modale G1 Résultat : « Créneau ajouté » / « Conflit détecté » Destination : Modale `BP-SCH-007-MODAL-001` | `school.timetable.create` · Activé : Classe sélectionnée · Confirmation : Non |
| Publier l'emploi | Rend visible aux enseignants/parents/élèves Résultat : « Emploi du temps publié » Destination : Recharge grille | `school.timetable.publish` · Activé : >= 1 créneau · Confirmation : Oui |

## Règle de décision


Règle propre (source) : Expliquer le conflit avant de proposer un autre créneau..

Droits cités par les actions : `school.timetable.create`, `school.timetable.publish`.

Habilitation • Par action et par rôle selon le tableau Boutons ; le périmètre reste celui des dossiers de rôle cités plus bas.

Destinataires • Voir la colonne Notification des actions et les points de vue par rôle.

## Permissions, cumul et délégations


Rôles associés dans le référentiel : owner, director, pedagogic_director, school_admin. Le cumul et les délégations s’appliquent selon les dossiers de ces rôles (séparation des validations incluse) ; aucun droit supplémentaire ne se déduit de la seule présence sur cet écran.

Points de vue par rôle (dossiers V3) :
- R09 — Conflits relus avant ouverture d’année
- R10 — Publication relue ; remplacements arbitrés
- R11 — Page PED-02 ; validation sans conflit
- R13 — Volumes et conflits techniques

## Validation directe et par email


Des actions de cet écran exigent une confirmation (voir tableau Boutons) : elles suivent la configuration de l’école — validation directe dans l’écran ou lien personnel par email selon les deux interrupteurs de l’opération, une seule décision valable par version.

## Variantes selon la taille


Petite école : les rôles cumulés de l’Owner exercent leurs restrictions propres sur cet écran (voir leurs dossiers). Grande école : le périmètre se borne aux classes, services ou enfants affectés du rôle connecté. Groupe scolaire : aucun accès groupe sur les écrans d’établissement hors points de vue des dossiers R02–R08. Le comportement de fond est identique ; seules les habilitations changent.

## Exemple de travail


Exemple le plus précis connu pour cet écran : R09 — « Conflits relus avant ouverture d’année » (dossier R09).

Contrôle propre rappelé : Expliquer le conflit avant de proposer un autre créneau..

## Erreurs, notifications, historique et mobile


Aucun message d’erreur littéral dans la source : appliquer le contrat commun (erreur près du champ, saisie conservée, premier champ fautif indiqué).
Notifications : aucune pour les actions de cet écran dans la source (hors journalisation des accès sensibles selon les règles des dossiers).
Historique : les actions sensibles sont journalisées avec auteur, rôle exercé et résultat (contrat commun). Mobile : lignes en cartes, action principale et retour visibles, erreurs non masquées — rejouer l’essai mobile des essais ci-dessous.

## Contrôles de recette


1. Classe `6e A` → Ouvrir `/school/academics/timetable` → Grille hebdomadaire affichée
2. Prof. Bennani occupé Lundi 08:30 → Tenter d'ajouter un autre cours avec Prof. Bennani Lundi 08:30 → Refus avec erreur de conflit enseignant
3. Grille valide → Cliquer `Publier l'emploi` et confirmer → Emploi visible sur les portails enseignant/parent/élève
4. Emplois du temps : action « + Ajouter créneau » disponible pour le rôle autorisé → Déclencher « + Ajouter créneau »  → L'action s'exécute dans le périmètre de l'écran · résultat persistant après rechargement · audit présent · aucune donnée hors périmètre
5. Emplois du temps : règle métier violée → Soumettre une donnée invalide déclenchant l'erreur métier → Refus avec le message d'erreur métier correspondant à la règle violée · aucune écriture partielle · saisie conservée si formulaire
6. Emplois du temps : utilisateur d'un autre rôle ou d'un autre périmètre (autre école/groupe/enfant/classe) → Accès direct par URL `/school/academics/timetable` puis tentative d'action serveur → Refus explicite · aucune donnée étrangère affichée ou modifiée
7. Emplois du temps : écran mobile 375 px, périmètre vide ou filtres sans résultat → Ouvrir l'écran puis filtrer sans résultat → Champs et boutons accessibles sur téléphone · message sans résultat · retour aux données après réinitialisation
8. Rôle autorisé, action d’écriture en cours → Double envoi → Une seule écriture confirmée · la seconde est refusée ou renvoyée au même résultat, sans doublon
4. Rejouer les cinq essais transversaux du dossier R02.

## Continuer vers


- Circuits associés : CIRC-02 à CIRC-19 selon l’écran (voir SMS-PRO-20-CIRCUITS-V3.md).
- Dossiers de rôle : `owner`, `director`, `pedagogic_director`, `school_admin`.
- Modules parents : voir les fiches de pôles en `03-MODULES/` (codes des actions citées).
