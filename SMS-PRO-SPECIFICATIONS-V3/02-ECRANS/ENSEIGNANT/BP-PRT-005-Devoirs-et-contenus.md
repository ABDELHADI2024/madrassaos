# BP-PRT-005 — Devoirs et contenus

BP-PRT-005 · /portal/teacher/homework

> Que doit permettre cet écran ? 

## Définition et objectif

Préparation des séances et cours.

Informations affichées (source) : voir les indicateurs et colonnes de la liste ci-dessus.

Rôles concernés (source) : voir les dossiers de rôle associés.
## Parcours et présentation


Emplacements des actions : Haut droite.

Contrôle propre à cet écran (source) : Une publication programmée reste invisible avant son heure..

Recherche et ordre : voir les actions de filtrage et les essais ci-dessous ; filtrer avant de paginer, nombre de résultats affiché, retour retrouvant filtres et page (contrat commun, dossier R02).

## Champs et contrôles


| Champ | Requis | Format ou source | Si le contrôle échoue |
|---|---|---|---|
| Classe | Oui | UUID | « Cette classe ne vous est pas affectée » |
| Matière | Oui | UUID | « Cette matière n'est pas enseignée dans cette classe » |
| Titre du devoir | Oui | 4-160 caractères · Longueur min 4, max 160 | « Le titre du devoir est requis (4 à 160 caractères) » |
| Instructions | Non | 0-2000 caractères · Longueur max 2000 | « Les instructions dépassent 2000 caractères » |
| Date d'échéance | Oui | JJ/MM/AAAA · Date valide, ≥ aujourd'hui | « La date d'échéance est antérieure à aujourd'hui » |
| Document joint | Non | PDF, DOCX, max 10 Mo · PDF/DOCX, ≤ 10 Mo | « Le document joint doit être un fichier valide (PDF, DOCX ≤ 10 Mo) » |
| Statut du devoir | Oui | Enum · Valeurs de l'énumération | « Ce changement de statut n'est pas autorisé » |

## Boutons et effets


| Commande | Effet au clic | Droit et conditions |
|---|---|---|
| + Nouveau devoir | Ouvre modale création devoir Résultat : « Enregistrement effectué » Destination : Recharge page | `teacher.homework.create` · Activé : Formulaire valide · Confirmation : Non |

## Règle de décision


Règle propre (source) : Une publication programmée reste invisible avant son heure..

Droits cités par les actions : `teacher.homework.create`.

Habilitation • Par action et par rôle selon le tableau Boutons ; le périmètre reste celui des dossiers de rôle cités plus bas.

Destinataires • Voir la colonne Notification des actions et les points de vue par rôle.

## Permissions, cumul et délégations


Rôles associés dans le référentiel : teacher. Le cumul et les délégations s’appliquent selon les dossiers de ces rôles (séparation des validations incluse) ; aucun droit supplémentaire ne se déduit de la seule présence sur cet écran.

Points de vue par rôle (dossiers V3) :
- R20 — Page ENS-03

## Validation directe et par email


NON APPLICABLE — aucune action de cet écran n’est soumise à un visa dans la fiche source : les actions directes sont confirmées dans la page quand elles sont sensibles et tracées au journal.

## Variantes selon la taille


Petite école : les rôles cumulés de l’Owner exercent leurs restrictions propres sur cet écran (voir leurs dossiers). Grande école : le périmètre se borne aux classes, services ou enfants affectés du rôle connecté. Groupe scolaire : aucun accès groupe sur les écrans d’établissement hors points de vue des dossiers R02–R08. Le comportement de fond est identique ; seules les habilitations changent.

## Exemple de travail


Exemple le plus précis connu pour cet écran : R20 — « Page ENS-03 » (dossier R20).

Contrôle propre rappelé : Une publication programmée reste invisible avant son heure..

## Erreurs, notifications, historique et mobile


Aucun message d’erreur littéral dans la source : appliquer le contrat commun (erreur près du champ, saisie conservée, premier champ fautif indiqué).
Notifications : aucune pour les actions de cet écran dans la source (hors journalisation des accès sensibles selon les règles des dossiers).
Historique : les actions sensibles sont journalisées avec auteur, rôle exercé et résultat (contrat commun). Mobile : lignes en cartes, action principale et retour visibles, erreurs non masquées — rejouer l’essai mobile des essais ci-dessous.

## Contrôles de recette


1. `teacher` affecté à `6e A` → Ouvrir `/portal/teacher/homework` → Uniquement les données de `6e A` visibles
2. Saisie valide sur `6e A` → Publier un devoir → Enregistrement persisté, audit créé
3. Devoirs et contenus : action « + Nouveau devoir » disponible pour le rôle autorisé → Déclencher « + Nouveau devoir »  → L'action s'exécute dans le périmètre de l'écran · résultat persistant après rechargement · audit présent · aucune donnée hors périmètre
4. Devoirs et contenus : règle métier violée → Soumettre une donnée invalide déclenchant l'erreur métier → Refus avec le message d'erreur métier correspondant à la règle violée · aucune écriture partielle · saisie conservée si formulaire
5. Devoirs et contenus : utilisateur d'un autre rôle ou d'un autre périmètre (autre école/groupe/enfant/classe) → Accès direct par URL `/portal/teacher/homework` puis tentative d'action serveur → Refus explicite · aucune donnée étrangère affichée ou modifiée
6. Devoirs et contenus : écran mobile 375 px, périmètre vide ou filtres sans résultat → Ouvrir l'écran puis filtrer sans résultat → Champs et boutons accessibles sur téléphone · message sans résultat · retour aux données après réinitialisation
7. Rôle autorisé, action d’écriture en cours → Double envoi → Une seule écriture confirmée · la seconde est refusée ou renvoyée au même résultat, sans doublon
4. Rejouer les cinq essais transversaux du dossier R02.

## Continuer vers


- Circuits associés : CIRC-04, CIRC-06, CIRC-07, CIRC-09.
- Dossiers de rôle : `teacher`.
- Modules parents : voir les fiches de pôles en `03-MODULES/` (codes des actions citées).
