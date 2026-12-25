# BP-SCH-002 — Classes

BP-SCH-002 · /school/academics/classes

> Que doit permettre cet écran ? Gestion des classes de l'établissement (création, modification, affectation élèves/professeurs).

## Définition et objectif


Gestion des classes de l'établissement (création, modification, affectation élèves/professeurs).

Informations affichées (source) : Niveau, classe, salle, capacité, inscrits.

Rôles concernés (source) : Propriétaire d'établissement, Directeur d'établissement, Directeur pédagogique, Administrateur d'établissement, Enseignant.

## Parcours et présentation


Emplacements des actions : Haut droite, Ligne du tableau.

Contrôle propre à cet écran (source) : Bloquer une nouvelle affectation dans une classe pleine..

Recherche et ordre : voir les actions de filtrage et les essais ci-dessous ; filtrer avant de paginer, nombre de résultats affiché, retour retrouvant filtres et page (contrat commun, dossier R02).

## Champs et contrôles


| Champ | Requis | Format ou source | Si le contrôle échoue |
|---|---|---|---|
| Nom de la classe | Oui | 2-60 caractères · Longueur min 2, max 60 | « Ce nom de classe existe déjà pour cette année scolaire » / « Le nom de la classe est requis (2 à 60 caractères) » |
| Niveau | Oui | UUID | « Sélectionnez un niveau valide » |
| Année scolaire | Oui | UUID | « Sélectionnez une année scolaire valide » |
| Capacité maximale | Oui | 1-100 · Entier 1-100 | « La capacité maximale doit être comprise entre 1 et 100 » / « La capacité est inférieure à l'effectif actuel » |
| Salle | Non | 0-30 caractères · Longueur max 30 | « La salle est invalide » |
| Professeur principal | Non | UUID | « Cet enseignant n'est pas affecté à cet établissement » |

## Boutons et effets


| Commande | Effet au clic | Droit et conditions |
|---|---|---|
| Créer une classe | Ouverture du formulaire de création Résultat : Classe créée Destination : Modal | school.classes.create · Confirmation : Non |
| Modifier une classe | Ouverture du formulaire de modification Résultat : Classe modifiée Destination : Modal | school.classes.update · Activé : Classe existe · Confirmation : Oui |
| Supprimer une classe | Suppression de la classe Résultat : Classe supprimée Destination : Modal de confirmation | school.classes.delete · Activé : Classe existe et vide · Confirmation : Oui |
| Voir détail | Ouverture du détail de la classe Résultat : Détail classe affiché Destination : `/school/academics/classes/[id]` | school.classes.read · Activé : Classe existe · Confirmation : Non |

## Règle de décision


Règle propre (source) : Bloquer une nouvelle affectation dans une classe pleine..

Droits cités par les actions : school.classes.create, school.classes.update, school.classes.delete, school.classes.read.

Habilitation • Par action et par rôle selon le tableau Boutons ; le périmètre reste celui des dossiers de rôle cités plus bas.

Destinataires • Voir la colonne Notification des actions et les points de vue par rôle.

## Permissions, cumul et délégations


Rôles associés dans le référentiel : owner, director, pedagogic_director, school_admin, teacher. Le cumul et les délégations s’appliquent selon les dossiers de ces rôles (séparation des validations incluse) ; aucun droit supplémentaire ne se déduit de la seule présence sur cet écran.

Points de vue par rôle (dossiers V3) :
- R09 — Structure relue ; préparation déléguée au directeur pédagogique
- R10 — Effectifs et capacités suivis ; structure avec R11
- R11 — Page PED-01 ; capacités et structure
- R13 — Volumes techniques (capacités) sans dossiers nominatifs
- R20 — Ses classes affectées

## Validation directe et par email


Des actions de cet écran exigent une confirmation (voir tableau Boutons) : elles suivent la configuration de l’école — validation directe dans l’écran ou lien personnel par email selon les deux interrupteurs de l’opération, une seule décision valable par version.

## Variantes selon la taille


Petite école : les rôles cumulés de l’Owner exercent leurs restrictions propres sur cet écran (voir leurs dossiers). Grande école : le périmètre se borne aux classes, services ou enfants affectés du rôle connecté. Groupe scolaire : aucun accès groupe sur les écrans d’établissement hors points de vue des dossiers R02–R08. Le comportement de fond est identique ; seules les habilitations changent.

## Exemple de travail


Exemple le plus précis connu pour cet écran : R09 — « Structure relue ; préparation déléguée au directeur pédagogique » (dossier R09).

Contrôle propre rappelé : Bloquer une nouvelle affectation dans une classe pleine..

## Erreurs, notifications, historique et mobile


Erreurs documentées : Créer une classe : « « Échec de la création » » ; Modifier une classe : « « Échec de la modification » » ; Supprimer une classe : « « Échec de la suppression » ».
Notifications : Créer une classe : Notification au directeur ; Modifier une classe : Notification au directeur ; Supprimer une classe : Notification au directeur.
Historique : les actions sensibles sont journalisées avec auteur, rôle exercé et résultat (contrat commun). Mobile : lignes en cartes, action principale et retour visibles, erreurs non masquées — rejouer l’essai mobile des essais ci-dessous.

## Contrôles de recette


1. Utilisateur avec accès classes → Accès à `/school/academics/classes` → Tableau des classes s'affiche
2. Utilisateur avec permission create → Clic sur « Créer une classe », remplissage, « Enregistrer » → Classe créée, apparaît dans le tableau
3. Utilisateur avec permission update → Clic sur « Modifier », changement, « Enregistrer » → Classe modifiée, tableau rechargé
4. Utilisateur avec permission delete → Clic sur « Supprimer », « Confirmer » → Classe supprimée, retirée du tableau
5. Utilisateur sans rôle établissement → Accès direct à `/school/academics/classes` → Redirection avec erreur
6. Classes : action « Créer une classe » disponible pour le rôle autorisé → Déclencher « Créer une classe » → L'action s'exécute dans le périmètre de l'écran · résultat persistant après rechargement · audit présent · aucune donnée hors périmètre
7. Classes : règle métier violée → Soumettre une donnée invalide déclenchant l'erreur métier → Refus avec le message d'erreur métier correspondant à la règle violée · aucune écriture partielle · saisie conservée si formulaire
8. Classes : utilisateur d'un autre rôle ou d'un autre périmètre (autre école/groupe/enfant/classe) → Accès direct par URL `/school/academics/classes` puis tentative d'action serveur → Refus explicite · aucune donnée étrangère affichée ou modifiée
9. Classes : écran mobile 375 px, périmètre vide ou filtres sans résultat → Ouvrir l'écran puis filtrer sans résultat → Champs et boutons accessibles sur téléphone · message sans résultat · retour aux données après réinitialisation
10. Rôle autorisé, action d’écriture en cours → Double envoi → Une seule écriture confirmée · la seconde est refusée ou renvoyée au même résultat, sans doublon
4. Rejouer les cinq essais transversaux du dossier R02.

## Continuer vers


- Circuits associés : CIRC-02 à CIRC-19 selon l’écran (voir SMS-PRO-20-CIRCUITS-V3.md).
- Dossiers de rôle : `owner`, `director`, `pedagogic_director`, `school_admin`, `teacher`.
- Modules parents : voir les fiches de pôles en `03-MODULES/` (codes des actions citées).
