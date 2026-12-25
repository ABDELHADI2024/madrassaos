# BP-SCH-004 — Programmes scolaires

BP-SCH-004 · /school/academics/programs

> Que doit permettre cet écran ? 

## Définition et objectif

Catalogue des programmes scolaires par niveau et par matière.

Informations affichées (source) : voir les indicateurs et colonnes de la liste ci-dessus.

Rôles concernés (source) : voir les dossiers de rôle associés.
## Parcours et présentation


Emplacements des actions : Haut droite, Ligne, Zone actions / ligne.

Contrôle propre à cet écran (source) : Préserver le programme des années antérieures..

Recherche et ordre : voir les actions de filtrage et les essais ci-dessous ; filtrer avant de paginer, nombre de résultats affiché, retour retrouvant filtres et page (contrat commun, dossier R02).

## Champs et contrôles


| Champ | Requis | Format ou source | Si le contrôle échoue |
|---|---|---|---|
| Niveau | Oui | UUID | « Sélectionnez un niveau valide » |
| Année scolaire | Oui | UUID | « Sélectionnez une année scolaire valide » |
| Matière | Oui | UUID | « Cette matière est déjà dans le programme » / « Sélectionnez une matière valide » |
| Volume horaire hebdomadaire | Oui | 0.5-20.0, 1 décimale · 0.5-20.0, 1 décimale | « Le volume horaire doit être compris entre 0,5 et 20,0 » |
| Coefficient de notation | Oui | 0.5-10.0, 1 décimale · 0.5-10.0, 1 décimale | « Le coefficient doit être compris entre 0,5 et 10,0 » |
| Note maximale | Oui | 1-100, 0 décimales · 1-100, entier | « La note maximale doit être comprise entre 1 et 100 » |

## Boutons et effets


| Commande | Effet au clic | Droit et conditions |
|---|---|---|
| + Ajouter au programme | Ouvre modale G1 Résultat : « Matière ajoutée au programme » Destination : Modale `BP-SCH-004-MODAL-001` | `school.programs.create` · Activé : Année non clôturée · Confirmation : Non |
| Éditer | Ouvre modale G1 pré-remplie Résultat : « Programme mis à jour » Destination : Modale G1 | `school.programs.update` · Activé : Année non clôturée · Confirmation : Non |
| Modifier | Exécute l’action avec contrôle serveur Résultat : « Action effectuée » Destination : Même page / modale | `school.programs.update` · Activé : Si administrable · Confirmation : Oui si sensible |

## Règle de décision


Règle propre (source) : Préserver le programme des années antérieures..

Droits cités par les actions : `school.programs.create`, `school.programs.update`.

Habilitation • Par action et par rôle selon le tableau Boutons ; le périmètre reste celui des dossiers de rôle cités plus bas.

Destinataires • Voir la colonne Notification des actions et les points de vue par rôle.

## Permissions, cumul et délégations


Rôles associés dans le référentiel : owner, director, pedagogic_director. Le cumul et les délégations s’appliquent selon les dossiers de ces rôles (séparation des validations incluse) ; aucun droit supplémentaire ne se déduit de la seule présence sur cet écran.

Points de vue par rôle (dossiers V3) :
- R09 — Suivi par les indicateurs publiés
- R10 — Suivi des progressions par les indicateurs
- R11 — Progressions par niveau

## Validation directe et par email


Des actions de cet écran exigent une confirmation (voir tableau Boutons) : elles suivent la configuration de l’école — validation directe dans l’écran ou lien personnel par email selon les deux interrupteurs de l’opération, une seule décision valable par version.

## Variantes selon la taille


Petite école : les rôles cumulés de l’Owner exercent leurs restrictions propres sur cet écran (voir leurs dossiers). Grande école : le périmètre se borne aux classes, services ou enfants affectés du rôle connecté. Groupe scolaire : aucun accès groupe sur les écrans d’établissement hors points de vue des dossiers R02–R08. Le comportement de fond est identique ; seules les habilitations changent.

## Exemple de travail


Exemple le plus précis connu pour cet écran : R09 — « Suivi par les indicateurs publiés » (dossier R09).

Contrôle propre rappelé : Préserver le programme des années antérieures..

## Erreurs, notifications, historique et mobile


Aucun message d’erreur littéral dans la source : appliquer le contrat commun (erreur près du champ, saisie conservée, premier champ fautif indiqué).
Notifications : aucune pour les actions de cet écran dans la source (hors journalisation des accès sensibles selon les règles des dossiers).
Historique : les actions sensibles sont journalisées avec auteur, rôle exercé et résultat (contrat commun). Mobile : lignes en cartes, action principale et retour visibles, erreurs non masquées — rejouer l’essai mobile des essais ci-dessous.

## Contrôles de recette


1. `pedagogic_director` connecté → Ouvrir `/school/academics/programs` → Programme du niveau sélectionné affiché
2. Niveau 6e, matière Physique non liée → Ajouter avec coeff 3,0 → Ligne créée, audit enregistré
3. Matière existante → Modifier coeff à 5,0 → Coeff persisté
4. Programmes scolaires : action « + Ajouter au programme » disponible pour le rôle autorisé → Déclencher « + Ajouter au programme »  → L'action s'exécute dans le périmètre de l'écran · résultat persistant après rechargement · audit présent · aucune donnée hors périmètre
5. Programmes scolaires : règle métier violée → Soumettre une donnée invalide déclenchant l'erreur métier → Refus avec le message d'erreur métier correspondant à la règle violée · aucune écriture partielle · saisie conservée si formulaire
6. Programmes scolaires : utilisateur d'un autre rôle ou d'un autre périmètre (autre école/groupe/enfant/classe) → Accès direct par URL `/school/academics/programs` puis tentative d'action serveur → Refus explicite · aucune donnée étrangère affichée ou modifiée
7. Programmes scolaires : écran mobile 375 px, périmètre vide ou filtres sans résultat → Ouvrir l'écran puis filtrer sans résultat → Champs et boutons accessibles sur téléphone · message sans résultat · retour aux données après réinitialisation
8. Rôle autorisé, action d’écriture en cours → Double envoi → Une seule écriture confirmée · la seconde est refusée ou renvoyée au même résultat, sans doublon
4. Rejouer les cinq essais transversaux du dossier R02.

## Continuer vers


- Circuits associés : CIRC-02 à CIRC-19 selon l’écran (voir SMS-PRO-20-CIRCUITS-V3.md).
- Dossiers de rôle : `owner`, `director`, `pedagogic_director`.
- Modules parents : voir les fiches de pôles en `03-MODULES/` (codes des actions citées).
