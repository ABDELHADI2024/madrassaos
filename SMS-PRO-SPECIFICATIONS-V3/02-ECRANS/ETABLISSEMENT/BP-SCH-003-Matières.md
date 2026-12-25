# BP-SCH-003 — Matières

BP-SCH-003 · /school/academics/subjects

> Que doit permettre cet écran ? Gestion des matières enseignées dans l'établissement avec coefficients.

## Définition et objectif


Gestion des matières enseignées dans l'établissement avec coefficients.

Informations affichées (source) : Matière, code, niveau, coefficient, enseignant.

Rôles concernés (source) : Propriétaire d'établissement, Directeur d'établissement, Directeur pédagogique, Administrateur d'établissement, Enseignant.

## Parcours et présentation


Emplacements des actions : Haut droite, Ligne du tableau.

Contrôle propre à cet écran (source) : Distinguer les coefficients d’une même matière par niveau..

Recherche et ordre : voir les actions de filtrage et les essais ci-dessous ; filtrer avant de paginer, nombre de résultats affiché, retour retrouvant filtres et page (contrat commun, dossier R02).

## Champs et contrôles


| Champ | Requis | Format ou source | Si le contrôle échoue |
|---|---|---|---|
| Nom de la matière | Oui | 2-80 caractères · Longueur min 2, max 80 | « Ce nom de matière existe déjà » / « Le nom de la matière est requis (2 à 80 caractères) » |
| Code de la matière | Oui | 2-10 caractères alphanumériques · Majuscules, chiffres, 2-10 | « Ce code de matière existe déjà » / « Le code doit contenir 2 à 10 caractères alphanumériques » |
| Catégorie de la matière | Oui | Enum · Valeurs de l'énumération | « La catégorie sélectionnée n'est pas valide » |
| Coefficient | Oui | 0.5-10.0, 1 décimale · 0.5-10.0, 1 décimale | « Le coefficient doit être compris entre 0,5 et 10,0 » |
| Description de la matière | Non | 0-500 caractères · Longueur max 500 | « La description dépasse 500 caractères » |
| Matière active | Oui | Booléen | message du champ dans la source |

## Boutons et effets


| Commande | Effet au clic | Droit et conditions |
|---|---|---|
| Créer une matière | Ouverture du formulaire de création Résultat : Matière créée Destination : Modal | school.subjects.create · Confirmation : Non |
| Modifier une matière | Ouverture du formulaire de modification Résultat : Matière modifiée Destination : Modal | school.subjects.update · Activé : Matière existe · Confirmation : Oui |
| Supprimer une matière | Suppression de la matière Résultat : Matière supprimée Destination : Modal de confirmation | school.subjects.delete · Activé : Matière existe et non utilisée · Confirmation : Oui |
| Voir détail | Ouverture du détail de la matière Résultat : Détail matière affiché Destination : `/school/academics/subjects/[id]` | school.subjects.read · Activé : Matière existe · Confirmation : Non |

## Règle de décision


Règle propre (source) : Distinguer les coefficients d’une même matière par niveau..

Droits cités par les actions : school.subjects.create, school.subjects.update, school.subjects.delete, school.subjects.read.

Habilitation • Par action et par rôle selon le tableau Boutons ; le périmètre reste celui des dossiers de rôle cités plus bas.

Destinataires • Voir la colonne Notification des actions et les points de vue par rôle.

## Permissions, cumul et délégations


Rôles associés dans le référentiel : owner, director, pedagogic_director, school_admin, teacher. Le cumul et les délégations s’appliquent selon les dossiers de ces rôles (séparation des validations incluse) ; aucun droit supplémentaire ne se déduit de la seule présence sur cet écran.

Points de vue par rôle (dossiers V3) :
- R09 — Référentiels relus ; coefficients validés selon la règle
- R10 — Référentiels relus ; arbitrages d’organisation
- R11 — Coefficients et référentiels versionnés
- R13 — Référentiels techniques en lecture
- R20 — Ses matières affectées

## Validation directe et par email


Des actions de cet écran exigent une confirmation (voir tableau Boutons) : elles suivent la configuration de l’école — validation directe dans l’écran ou lien personnel par email selon les deux interrupteurs de l’opération, une seule décision valable par version.

## Variantes selon la taille


Petite école : les rôles cumulés de l’Owner exercent leurs restrictions propres sur cet écran (voir leurs dossiers). Grande école : le périmètre se borne aux classes, services ou enfants affectés du rôle connecté. Groupe scolaire : aucun accès groupe sur les écrans d’établissement hors points de vue des dossiers R02–R08. Le comportement de fond est identique ; seules les habilitations changent.

## Exemple de travail


Exemple le plus précis connu pour cet écran : R09 — « Référentiels relus ; coefficients validés selon la règle » (dossier R09).

Contrôle propre rappelé : Distinguer les coefficients d’une même matière par niveau..

## Erreurs, notifications, historique et mobile


Erreurs documentées : Créer une matière : « « Échec de la création » » ; Modifier une matière : « « Échec de la modification » » ; Supprimer une matière : « « Échec de la suppression » ».
Notifications : Créer une matière : Notification au directeur ; Modifier une matière : Notification au directeur ; Supprimer une matière : Notification au directeur.
Historique : les actions sensibles sont journalisées avec auteur, rôle exercé et résultat (contrat commun). Mobile : lignes en cartes, action principale et retour visibles, erreurs non masquées — rejouer l’essai mobile des essais ci-dessous.

## Contrôles de recette


1. Utilisateur avec accès matières → Accès à `/school/academics/subjects` → Tableau des matières s'affiche
2. Utilisateur avec permission create → Clic sur « Créer une matière », remplissage, « Enregistrer » → Matière créée, apparaît dans le tableau
3. Utilisateur avec permission update → Clic sur « Modifier », changement, « Enregistrer » → Matière modifiée, tableau rechargé
4. Utilisateur avec permission delete → Clic sur « Supprimer », « Confirmer » → Matière supprimée, retirée du tableau
5. Utilisateur sans rôle établissement → Accès direct à `/school/academics/subjects` → Redirection avec erreur
6. Matières : action « Créer une matière » disponible pour le rôle autorisé → Déclencher « Créer une matière » → L'action s'exécute dans le périmètre de l'écran · résultat persistant après rechargement · audit présent · aucune donnée hors périmètre
7. Matières : règle métier violée → Soumettre une donnée invalide déclenchant l'erreur métier → Refus avec le message d'erreur métier correspondant à la règle violée · aucune écriture partielle · saisie conservée si formulaire
8. Matières : utilisateur d'un autre rôle ou d'un autre périmètre (autre école/groupe/enfant/classe) → Accès direct par URL `/school/academics/subjects` puis tentative d'action serveur → Refus explicite · aucune donnée étrangère affichée ou modifiée
9. Matières : écran mobile 375 px, périmètre vide ou filtres sans résultat → Ouvrir l'écran puis filtrer sans résultat → Champs et boutons accessibles sur téléphone · message sans résultat · retour aux données après réinitialisation
10. Rôle autorisé, action d’écriture en cours → Double envoi → Une seule écriture confirmée · la seconde est refusée ou renvoyée au même résultat, sans doublon
4. Rejouer les cinq essais transversaux du dossier R02.

## Continuer vers


- Circuits associés : CIRC-02 à CIRC-19 selon l’écran (voir SMS-PRO-20-CIRCUITS-V3.md).
- Dossiers de rôle : `owner`, `director`, `pedagogic_director`, `school_admin`, `teacher`.
- Modules parents : voir les fiches de pôles en `03-MODULES/` (codes des actions citées).
