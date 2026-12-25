# BP-SCH-005 — Évaluations

BP-SCH-005 · /school/academics/evaluations

> Que doit permettre cet écran ? 

## Définition et objectif

Gestion des évaluations et notes des élèves.

Informations affichées (source) : voir les indicateurs et colonnes de la liste ci-dessus.

Rôles concernés (source) : voir les dossiers de rôle associés.
## Parcours et présentation


Emplacements des actions : Haut droite, Ligne.

Contrôle propre à cet écran (source) : Vérifier la cohérence du barème avant ouverture à la saisie..

Recherche et ordre : voir les actions de filtrage et les essais ci-dessous ; filtrer avant de paginer, nombre de résultats affiché, retour retrouvant filtres et page (contrat commun, dossier R02).

## Champs et contrôles


| Champ | Requis | Format ou source | Si le contrôle échoue |
|---|---|---|---|
| Titre de l'évaluation | Oui | 4-160 caractères · Longueur min 4, max 160 | « Le titre de l'évaluation est requis (4 à 160 caractères) » |
| Classe | Oui | UUID | « Sélectionnez une classe valide » |
| Matière | Oui | UUID | « La matière n'est pas dans le programme de cette classe » |
| Type d'évaluation | Oui | Enum · Valeurs de l'énumération | « Le type d'évaluation n'est pas valide » |
| Date de l'évaluation | Oui | JJ/MM/AAAA · Date valide, ≥ aujourd'hui | « La date de l'évaluation est invalide ou hors période » |
| Barème (note maximale) | Oui | 1-100, entier · 1-100, entier | « Le barème doit être compris entre 1 et 100 » |
| Coefficient | Oui | 0.5-10.0, 1 décimale · 0.5-10.0, 1 décimale | « Le coefficient doit être compris entre 0,5 et 10,0 » |
| Statut de l'évaluation | Oui | Enum · Valeurs de l'énumération | message du champ dans la source |

## Boutons et effets


| Commande | Effet au clic | Droit et conditions |
|---|---|---|
| + Nouvelle évaluation | Ouvre modale G1 Résultat : « Évaluation créée » Destination : Modale `BP-SCH-005-MODAL-001` | `school.evaluations.create` · Activé : Période ouverte · Confirmation : Non |
| Notes | Ouvre saisie des notes Résultat : Écran notes ouvert Destination : `/school/grades?eval=[id]` | `school.grades.read` · Activé : Évaluation existante · Confirmation : Non |
| Verrouiller | Verrouille toute modification Résultat : « Évaluation verrouillée » Destination : Recharge liste | `school.evaluations.lock` · Activé : Notes saisies · Confirmation : Oui |

## Règle de décision


Règle propre (source) : Vérifier la cohérence du barème avant ouverture à la saisie..

Droits cités par les actions : `school.evaluations.create`, `school.grades.read`, `school.evaluations.lock`.

Habilitation • Par action et par rôle selon le tableau Boutons ; le périmètre reste celui des dossiers de rôle cités plus bas.

Destinataires • Voir la colonne Notification des actions et les points de vue par rôle.

## Permissions, cumul et délégations


Rôles associés dans le référentiel : owner, director, pedagogic_director, teacher. Le cumul et les délégations s’appliquent selon les dossiers de ces rôles (séparation des validations incluse) ; aucun droit supplémentaire ne se déduit de la seule présence sur cet écran.

Points de vue par rôle (dossiers V3) :
- R09 — Lecture des publications ; aucune saisie au titre de propriétaire
- R10 — Complétude des séries avant validation
- R11 — Définition des épreuves et barèmes
- R20 — Ses épreuves créées

## Validation directe et par email


Des actions de cet écran exigent une confirmation (voir tableau Boutons) : elles suivent la configuration de l’école — validation directe dans l’écran ou lien personnel par email selon les deux interrupteurs de l’opération, une seule décision valable par version.

## Variantes selon la taille


Petite école : les rôles cumulés de l’Owner exercent leurs restrictions propres sur cet écran (voir leurs dossiers). Grande école : le périmètre se borne aux classes, services ou enfants affectés du rôle connecté. Groupe scolaire : aucun accès groupe sur les écrans d’établissement hors points de vue des dossiers R02–R08. Le comportement de fond est identique ; seules les habilitations changent.

## Exemple de travail


Exemple le plus précis connu pour cet écran : R09 — « Lecture des publications ; aucune saisie au titre de propriétaire » (dossier R09).

Contrôle propre rappelé : Vérifier la cohérence du barème avant ouverture à la saisie..

## Erreurs, notifications, historique et mobile


Aucun message d’erreur littéral dans la source : appliquer le contrat commun (erreur près du champ, saisie conservée, premier champ fautif indiqué).
Notifications : aucune pour les actions de cet écran dans la source (hors journalisation des accès sensibles selon les règles des dossiers).
Historique : les actions sensibles sont journalisées avec auteur, rôle exercé et résultat (contrat commun). Mobile : lignes en cartes, action principale et retour visibles, erreurs non masquées — rejouer l’essai mobile des essais ci-dessous.

## Contrôles de recette


1. `pedagogic_director` connecté → Ouvrir `/school/academics/evaluations` → Liste des évaluations affichée
2. Période S1 ouverte → Créer `Contrôle n°2` → Évaluation créée en statut `draft`
3. Évaluation `Contrôle n°1` → Cliquer `Notes` → Redirection vers `/school/grades?eval=[id]`
4. Évaluation publiée → Cliquer `Verrouiller` et confirmer → Statut `locked`, saisie bloquée
5. Évaluations : action « + Nouvelle évaluation » disponible pour le rôle autorisé → Déclencher « + Nouvelle évaluation »  → L'action s'exécute dans le périmètre de l'écran · résultat persistant après rechargement · audit présent · aucune donnée hors périmètre
6. Évaluations : règle métier violée → Soumettre une donnée invalide déclenchant l'erreur métier → Refus avec le message d'erreur métier correspondant à la règle violée · aucune écriture partielle · saisie conservée si formulaire
7. Évaluations : utilisateur d'un autre rôle ou d'un autre périmètre (autre école/groupe/enfant/classe) → Accès direct par URL `/school/academics/evaluations` puis tentative d'action serveur → Refus explicite · aucune donnée étrangère affichée ou modifiée
8. Évaluations : écran mobile 375 px, périmètre vide ou filtres sans résultat → Ouvrir l'écran puis filtrer sans résultat → Champs et boutons accessibles sur téléphone · message sans résultat · retour aux données après réinitialisation
9. Rôle autorisé, action d’écriture en cours → Double envoi → Une seule écriture confirmée · la seconde est refusée ou renvoyée au même résultat, sans doublon
4. Rejouer les cinq essais transversaux du dossier R02.

## Continuer vers


- Circuits associés : CIRC-02 à CIRC-19 selon l’écran (voir SMS-PRO-20-CIRCUITS-V3.md).
- Dossiers de rôle : `owner`, `director`, `pedagogic_director`, `teacher`.
- Modules parents : voir les fiches de pôles en `03-MODULES/` (codes des actions citées).
