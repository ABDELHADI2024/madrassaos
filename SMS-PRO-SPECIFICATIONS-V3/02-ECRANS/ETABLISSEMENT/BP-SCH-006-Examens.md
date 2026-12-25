# BP-SCH-006 — Examens

BP-SCH-006 · /school/academics/exams

> Que doit permettre cet écran ? 

## Définition et objectif

Planification et suivi des examens et sessions d'épreuve.

Informations affichées (source) : voir les indicateurs et colonnes de la liste ci-dessus.

Rôles concernés (source) : voir les dossiers de rôle associés.
## Parcours et présentation


Emplacements des actions : Haut droite.

Contrôle propre à cet écran (source) : Ne jamais attribuer le même siège deux fois..

Recherche et ordre : voir les actions de filtrage et les essais ci-dessous ; filtrer avant de paginer, nombre de résultats affiché, retour retrouvant filtres et page (contrat commun, dossier R02).

## Champs et contrôles


| Champ | Requis | Format ou source | Si le contrôle échoue |
|---|---|---|---|
| Titre de l'examen | Oui | 4-160 caractères · Longueur min 4, max 160 | « Le titre de l'examen est requis (4 à 160 caractères) » |
| Session d'examen | Oui | Enum · Valeurs de l'énumération | « La session d'examen n'est pas valide » |
| Classe | Oui | UUID | « Sélectionnez une classe valide » |
| Matière | Oui | UUID | « La matière n'est pas dans le programme de cette classe » |
| Date de l'examen | Oui | JJ/MM/AAAA · Date valide, ≥ aujourd'hui | « La date de l'examen est invalide ou hors session » |
| Heure de début | Oui | HH:MM · Format HH:MM, 00:00-23:59 | « L'heure de début est invalide » |
| Heure de fin | Oui | HH:MM · Format HH:MM, 00:00-23:59 | « L'heure de fin précède l'heure de début » |
| Salle | Non | UUID | « Cette salle est déjà occupée à cet horaire » |
| Surveillants | Non | Liste d'UUID | « Un surveillant est déjà affecté à un autre examen à cet horaire » |

## Boutons et effets


| Commande | Effet au clic | Droit et conditions |
|---|---|---|
| + Nouvel examen | Ouvre modale G1 Résultat : « Examen planifié » / « Conflit de salle » Destination : Modale `BP-SCH-006-MODAL-001` | `school.exams.create` · Activé : Session ouverte · Confirmation : Non |

## Règle de décision


Règle propre (source) : Ne jamais attribuer le même siège deux fois..

Droits cités par les actions : `school.exams.create`.

Habilitation • Par action et par rôle selon le tableau Boutons ; le périmètre reste celui des dossiers de rôle cités plus bas.

Destinataires • Voir la colonne Notification des actions et les points de vue par rôle.

## Permissions, cumul et délégations


Rôles associés dans le référentiel : owner, director, pedagogic_director. Le cumul et les délégations s’appliquent selon les dossiers de ces rôles (séparation des validations incluse) ; aucun droit supplémentaire ne se déduit de la seule présence sur cet écran.

Points de vue par rôle (dossiers V3) :
- R09 — Calendrier (OW-04) et résultats publiés suivis
- R10 — Calendrier relu ; incidents escaladés
- R11 — Page PED-04

## Validation directe et par email


NON APPLICABLE — aucune action de cet écran n’est soumise à un visa dans la fiche source : les actions directes sont confirmées dans la page quand elles sont sensibles et tracées au journal.

## Variantes selon la taille


Petite école : les rôles cumulés de l’Owner exercent leurs restrictions propres sur cet écran (voir leurs dossiers). Grande école : le périmètre se borne aux classes, services ou enfants affectés du rôle connecté. Groupe scolaire : aucun accès groupe sur les écrans d’établissement hors points de vue des dossiers R02–R08. Le comportement de fond est identique ; seules les habilitations changent.

## Exemple de travail


Exemple le plus précis connu pour cet écran : R09 — « Calendrier (OW-04) et résultats publiés suivis » (dossier R09).

Contrôle propre rappelé : Ne jamais attribuer le même siège deux fois..

## Erreurs, notifications, historique et mobile


Aucun message d’erreur littéral dans la source : appliquer le contrat commun (erreur près du champ, saisie conservée, premier champ fautif indiqué).
Notifications : aucune pour les actions de cet écran dans la source (hors journalisation des accès sensibles selon les règles des dossiers).
Historique : les actions sensibles sont journalisées avec auteur, rôle exercé et résultat (contrat commun). Mobile : lignes en cartes, action principale et retour visibles, erreurs non masquées — rejouer l’essai mobile des essais ci-dessous.

## Contrôles de recette


1. `pedagogic_director` → Ouvrir `/school/academics/exams` → Liste des examens affichée
2. Salle A occupée 08:30–10:30 → Tenter de planifier un autre examen en Salle A sur ce créneau → Refus avec erreur de conflit de salle
3. Examens : action « + Nouvel examen » disponible pour le rôle autorisé → Déclencher « + Nouvel examen »  → L'action s'exécute dans le périmètre de l'écran · résultat persistant après rechargement · audit présent · aucune donnée hors périmètre
4. Examens : règle métier violée → Soumettre une donnée invalide déclenchant l'erreur métier → Refus avec le message d'erreur métier correspondant à la règle violée · aucune écriture partielle · saisie conservée si formulaire
5. Examens : utilisateur d'un autre rôle ou d'un autre périmètre (autre école/groupe/enfant/classe) → Accès direct par URL `/school/academics/exams` puis tentative d'action serveur → Refus explicite · aucune donnée étrangère affichée ou modifiée
6. Examens : écran mobile 375 px, périmètre vide ou filtres sans résultat → Ouvrir l'écran puis filtrer sans résultat → Champs et boutons accessibles sur téléphone · message sans résultat · retour aux données après réinitialisation
7. Rôle autorisé, action d’écriture en cours → Double envoi → Une seule écriture confirmée · la seconde est refusée ou renvoyée au même résultat, sans doublon
4. Rejouer les cinq essais transversaux du dossier R02.

## Continuer vers


- Circuits associés : CIRC-02 à CIRC-19 selon l’écran (voir SMS-PRO-20-CIRCUITS-V3.md).
- Dossiers de rôle : `owner`, `director`, `pedagogic_director`.
- Modules parents : voir les fiches de pôles en `03-MODULES/` (codes des actions citées).
