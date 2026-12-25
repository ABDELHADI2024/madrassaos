# BP-PRT-006 — Évaluations et notes

BP-PRT-006 · /portal/teacher/grades

> Que doit permettre cet écran ? 

## Définition et objectif

Gestion des devoirs et exercices.

Informations affichées (source) : voir les indicateurs et colonnes de la liste ci-dessus.

Rôles concernés (source) : voir les dossiers de rôle associés.
## Parcours et présentation


Emplacements des actions : Haut droite.

Contrôle propre à cet écran (source) : Refuser une note au-delà du maximum même lors du collage de plusieurs lignes..

Recherche et ordre : voir les actions de filtrage et les essais ci-dessous ; filtrer avant de paginer, nombre de résultats affiché, retour retrouvant filtres et page (contrat commun, dossier R02).

## Champs et contrôles


| Champ | Requis | Format ou source | Si le contrôle échoue |
|---|---|---|---|
| Évaluation | Oui | UUID | « Sélectionnez une évaluation valide, affectée et non verrouillée » |
| Élève | Oui | UUID | « Cet élève a déjà une note pour cette évaluation » |
| Note | Oui | 0-20, 2 décimales · 0-20, 2 décimales | « Note hors barème : maximum 20 » |
| Dispensé (exempté) | Non | Booléen | « Un élève dispensé ne peut pas avoir de note » |
| Commentaire | Non | 0-500 caractères · Longueur max 500 | « Le commentaire dépasse 500 caractères » |
| Statut de la note | Oui | Enum · Valeurs de l'énumération | message du champ dans la source |

## Boutons et effets


| Commande | Effet au clic | Droit et conditions |
|---|---|---|
| Enregistrer les notes | Enregistre les notes saisies Résultat : « Enregistrement effectué » Destination : Recharge page | `teacher.grades.write` · Activé : Formulaire valide · Confirmation : Non |

## Règle de décision


Règle propre (source) : Refuser une note au-delà du maximum même lors du collage de plusieurs lignes..

Droits cités par les actions : `teacher.grades.write`.

Habilitation • Par action et par rôle selon le tableau Boutons ; le périmètre reste celui des dossiers de rôle cités plus bas.

Destinataires • Voir la colonne Notification des actions et les points de vue par rôle.

## Permissions, cumul et délégations


Rôles associés dans le référentiel : teacher. Le cumul et les délégations s’appliquent selon les dossiers de ces rôles (séparation des validations incluse) ; aucun droit supplémentaire ne se déduit de la seule présence sur cet écran.

Points de vue par rôle (dossiers V3) :
- R20 — Page ENS-04

## Validation directe et par email


NON APPLICABLE — aucune action de cet écran n’est soumise à un visa dans la fiche source : les actions directes sont confirmées dans la page quand elles sont sensibles et tracées au journal.

## Variantes selon la taille


Petite école : les rôles cumulés de l’Owner exercent leurs restrictions propres sur cet écran (voir leurs dossiers). Grande école : le périmètre se borne aux classes, services ou enfants affectés du rôle connecté. Groupe scolaire : aucun accès groupe sur les écrans d’établissement hors points de vue des dossiers R02–R08. Le comportement de fond est identique ; seules les habilitations changent.

## Exemple de travail


Exemple le plus précis connu pour cet écran : R20 — « Page ENS-04 » (dossier R20).

Contrôle propre rappelé : Refuser une note au-delà du maximum même lors du collage de plusieurs lignes..

## Erreurs, notifications, historique et mobile


Aucun message d’erreur littéral dans la source : appliquer le contrat commun (erreur près du champ, saisie conservée, premier champ fautif indiqué).
Notifications : aucune pour les actions de cet écran dans la source (hors journalisation des accès sensibles selon les règles des dossiers).
Historique : les actions sensibles sont journalisées avec auteur, rôle exercé et résultat (contrat commun). Mobile : lignes en cartes, action principale et retour visibles, erreurs non masquées — rejouer l’essai mobile des essais ci-dessous.

## Contrôles de recette


1. `teacher` affecté à `6e A` → Ouvrir `/portal/teacher/grades` → Uniquement les données de `6e A` visibles
2. Saisie valide sur `6e A` → Saisir et enregistrer des notes → Enregistrement persisté, audit créé
3. Évaluations et notes : action « Enregistrer les notes » disponible pour le rôle autorisé → Déclencher « Enregistrer les notes »  → L'action s'exécute dans le périmètre de l'écran · résultat persistant après rechargement · audit présent · aucune donnée hors périmètre
4. Évaluations et notes : règle métier violée → Soumettre une donnée invalide déclenchant l'erreur métier → Refus avec le message d'erreur métier correspondant à la règle violée · aucune écriture partielle · saisie conservée si formulaire
5. Évaluations et notes : utilisateur d'un autre rôle ou d'un autre périmètre (autre école/groupe/enfant/classe) → Accès direct par URL `/portal/teacher/grades` puis tentative d'action serveur → Refus explicite · aucune donnée étrangère affichée ou modifiée
6. Évaluations et notes : écran mobile 375 px, périmètre vide ou filtres sans résultat → Ouvrir l'écran puis filtrer sans résultat → Champs et boutons accessibles sur téléphone · message sans résultat · retour aux données après réinitialisation
7. Rôle autorisé, action d’écriture en cours → Double envoi → Une seule écriture confirmée · la seconde est refusée ou renvoyée au même résultat, sans doublon
4. Rejouer les cinq essais transversaux du dossier R02.

## Continuer vers


- Circuits associés : CIRC-04, CIRC-06, CIRC-07, CIRC-09.
- Dossiers de rôle : `teacher`.
- Modules parents : voir les fiches de pôles en `03-MODULES/` (codes des actions citées).
