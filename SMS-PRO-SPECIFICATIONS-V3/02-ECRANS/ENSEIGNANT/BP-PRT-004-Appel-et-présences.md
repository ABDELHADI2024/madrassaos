# BP-PRT-004 — Appel et présences

BP-PRT-004 · /portal/teacher/attendance

> Que doit permettre cet écran ? 

## Définition et objectif

Saisie des notes et évaluations.

Informations affichées (source) : voir les indicateurs et colonnes de la liste ci-dessus.

Rôles concernés (source) : voir les dossiers de rôle associés.
## Parcours et présentation


Emplacements des actions : Haut droite.

Contrôle propre à cet écran (source) : Avertir si des élèves restent sans état à la clôture..

Recherche et ordre : voir les actions de filtrage et les essais ci-dessous ; filtrer avant de paginer, nombre de résultats affiché, retour retrouvant filtres et page (contrat commun, dossier R02).

## Champs et contrôles


| Champ | Requis | Format ou source | Si le contrôle échoue |
|---|---|---|---|
| Classe | Oui | UUID | « Cette classe ne vous est pas affectée » |
| Créneau | Oui | UUID | « Ce créneau ne vous est pas affecté » |
| Date de la séance | Oui | JJ/MM/AAAA · Date valide, = aujourd'hui | « L'appel ne peut être réalisé que pour la séance du jour » |
| Statut de chaque élève | Oui | Enum · Un statut par élève | « Chaque élève doit avoir un statut (Présent, Absent ou Retard) » |
| Observation de séance | Non | 0-500 caractères · Longueur max 500 | « L'observation dépasse 500 caractères » |

## Boutons et effets


| Commande | Effet au clic | Droit et conditions |
|---|---|---|
| Valider l'appel | Enregistre les présences de la séance Résultat : « Enregistrement effectué » Destination : Recharge page | `teacher.attendance.write` · Activé : Formulaire valide · Confirmation : Non |

## Règle de décision


Règle propre (source) : Avertir si des élèves restent sans état à la clôture..

Droits cités par les actions : `teacher.attendance.write`.

Habilitation • Par action et par rôle selon le tableau Boutons ; le périmètre reste celui des dossiers de rôle cités plus bas.

Destinataires • Voir la colonne Notification des actions et les points de vue par rôle.

## Permissions, cumul et délégations


Rôles associés dans le référentiel : teacher. Le cumul et les délégations s’appliquent selon les dossiers de ces rôles (séparation des validations incluse) ; aucun droit supplémentaire ne se déduit de la seule présence sur cet écran.

Points de vue par rôle (dossiers V3) :
- R20 — Page ENS-02

## Validation directe et par email


NON APPLICABLE — aucune action de cet écran n’est soumise à un visa dans la fiche source : les actions directes sont confirmées dans la page quand elles sont sensibles et tracées au journal.

## Variantes selon la taille


Petite école : les rôles cumulés de l’Owner exercent leurs restrictions propres sur cet écran (voir leurs dossiers). Grande école : le périmètre se borne aux classes, services ou enfants affectés du rôle connecté. Groupe scolaire : aucun accès groupe sur les écrans d’établissement hors points de vue des dossiers R02–R08. Le comportement de fond est identique ; seules les habilitations changent.

## Exemple de travail


Exemple le plus précis connu pour cet écran : R20 — « Page ENS-02 » (dossier R20).

Contrôle propre rappelé : Avertir si des élèves restent sans état à la clôture..

## Erreurs, notifications, historique et mobile


Aucun message d’erreur littéral dans la source : appliquer le contrat commun (erreur près du champ, saisie conservée, premier champ fautif indiqué).
Notifications : aucune pour les actions de cet écran dans la source (hors journalisation des accès sensibles selon les règles des dossiers).
Historique : les actions sensibles sont journalisées avec auteur, rôle exercé et résultat (contrat commun). Mobile : lignes en cartes, action principale et retour visibles, erreurs non masquées — rejouer l’essai mobile des essais ci-dessous.

## Contrôles de recette


1. `teacher` affecté à `6e A` → Ouvrir `/portal/teacher/attendance` → Uniquement les données de `6e A` visibles
2. Saisie valide sur `6e A` → Valider l'appel de la classe → Enregistrement persisté, audit créé
3. Appel et présences : action « Valider l'appel » disponible pour le rôle autorisé → Déclencher « Valider l'appel »  → L'action s'exécute dans le périmètre de l'écran · résultat persistant après rechargement · audit présent · aucune donnée hors périmètre
4. Appel et présences : règle métier violée → Soumettre une donnée invalide déclenchant l'erreur métier → Refus avec le message d'erreur métier correspondant à la règle violée · aucune écriture partielle · saisie conservée si formulaire
5. Appel et présences : utilisateur d'un autre rôle ou d'un autre périmètre (autre école/groupe/enfant/classe) → Accès direct par URL `/portal/teacher/attendance` puis tentative d'action serveur → Refus explicite · aucune donnée étrangère affichée ou modifiée
6. Appel et présences : écran mobile 375 px, périmètre vide ou filtres sans résultat → Ouvrir l'écran puis filtrer sans résultat → Champs et boutons accessibles sur téléphone · message sans résultat · retour aux données après réinitialisation
7. Rôle autorisé, action d’écriture en cours → Double envoi → Une seule écriture confirmée · la seconde est refusée ou renvoyée au même résultat, sans doublon
4. Rejouer les cinq essais transversaux du dossier R02.

## Continuer vers


- Circuits associés : CIRC-04, CIRC-06, CIRC-07, CIRC-09.
- Dossiers de rôle : `teacher`.
- Modules parents : voir les fiches de pôles en `03-MODULES/` (codes des actions citées).
