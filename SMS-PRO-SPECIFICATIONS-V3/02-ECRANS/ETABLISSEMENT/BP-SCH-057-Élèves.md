# BP-SCH-057 — Élèves

BP-SCH-057 · /school/students

> Que doit permettre cet écran ? 

## Définition et objectif

Gestion des élèves de l'établissement.

Informations affichées (source) : voir les indicateurs et colonnes de la liste ci-dessus.

Rôles concernés (source) : voir les dossiers de rôle associés.
## Parcours et présentation


Emplacements des actions : Haut droite.

Contrôle propre à cet écran (source) : Contrôler le lien familial avant d’ouvrir un portail..

Recherche et ordre : voir les actions de filtrage et les essais ci-dessous ; filtrer avant de paginer, nombre de résultats affiché, retour retrouvant filtres et page (contrat commun, dossier R02).

## Champs et contrôles


| Champ | Requis | Format ou source | Si le contrôle échoue |
|---|---|---|---|
| Nom de famille | Oui | 2-120 caractères · Longueur min 2, max 120 | « Le nom de famille est requis (2 à 120 caractères) » |
| Prénom | Oui | 2-120 caractères · Longueur min 2, max 120 | « Le prénom est requis (2 à 120 caractères) » |
| Date de naissance | Oui | JJ/MM/AAAA · Date valide, ≤ aujourd'hui | « La date de naissance est invalide » |
| Classe | Oui | UUID | « La classe est complète : capacité maximale atteinte » / « Sélectionnez une classe valide » |
| Responsable légal | Oui | UUID | « Sélectionnez un responsable légal valide » |
| Statut du dossier | Oui | Enum · Valeurs de l'énumération | « Ce changement de statut n'est pas autorisé » |

## Boutons et effets


| Commande | Effet au clic | Droit et conditions |
|---|---|---|
| + Nouvel élève | Ouvre modale G1 Résultat : « Élève créé » Destination : Modale `BP-SCH-057-MODAL-001` | `school.students.create` · Activé : Toujours · Confirmation : Non |
| Exporter CSV | Télécharge CSV filtré Résultat : « Export terminé » Destination : Téléchargement | `school.students.export` · Activé : >= 1 ligne · Confirmation : Non |

## Règle de décision


Règle propre (source) : Contrôler le lien familial avant d’ouvrir un portail..

Droits cités par les actions : `school.students.create`, `school.students.export`.

Habilitation • Par action et par rôle selon le tableau Boutons ; le périmètre reste celui des dossiers de rôle cités plus bas.

Destinataires • Voir la colonne Notification des actions et les points de vue par rôle.

## Permissions, cumul et délégations


Rôles associés dans le référentiel : owner, director, pedagogic_director, school_admin, secretary, admissions. Le cumul et les délégations s’appliquent selon les dossiers de ces rôles (séparation des validations incluse) ; aucun droit supplémentaire ne se déduit de la seule présence sur cet écran.

Points de vue par rôle (dossiers V3) :
- R09 — Registre relu ; dossiers nominatifs selon les fonctions exercées
- R10 — Page DIR-04
- R11 — Registre pédagogique et affectations
- R13 — Registre technique sans dossiers nominatifs
- R14 — Registre de suivi administratif seulement
- R15 — Nouveaux inscrits et affectations post-décision

## Validation directe et par email


NON APPLICABLE — aucune action de cet écran n’est soumise à un visa dans la fiche source : les actions directes sont confirmées dans la page quand elles sont sensibles et tracées au journal.

## Variantes selon la taille


Petite école : les rôles cumulés de l’Owner exercent leurs restrictions propres sur cet écran (voir leurs dossiers). Grande école : le périmètre se borne aux classes, services ou enfants affectés du rôle connecté. Groupe scolaire : aucun accès groupe sur les écrans d’établissement hors points de vue des dossiers R02–R08. Le comportement de fond est identique ; seules les habilitations changent.

## Exemple de travail


Exemple le plus précis connu pour cet écran : R09 — « Registre relu ; dossiers nominatifs selon les fonctions exercées » (dossier R09).

Contrôle propre rappelé : Contrôler le lien familial avant d’ouvrir un portail..

## Erreurs, notifications, historique et mobile


Aucun message d’erreur littéral dans la source : appliquer le contrat commun (erreur près du champ, saisie conservée, premier champ fautif indiqué).
Notifications : aucune pour les actions de cet écran dans la source (hors journalisation des accès sensibles selon les règles des dossiers).
Historique : les actions sensibles sont journalisées avec auteur, rôle exercé et résultat (contrat commun). Mobile : lignes en cartes, action principale et retour visibles, erreurs non masquées — rejouer l’essai mobile des essais ci-dessous.

## Contrôles de recette


1. `secretary` connecté → Ouvrir `/school/students` → Liste des élèves de l'école affichée
2. Formulaire valide → Créer élève → Élève créé et visible dans le tableau
3. Filtre `6e A` → Cliquer `Exporter CSV` → CSV contient uniquement les élèves de `6e A`
4. Élèves : action « + Nouvel élève » disponible pour le rôle autorisé → Déclencher « + Nouvel élève »  → L'action s'exécute dans le périmètre de l'écran · résultat persistant après rechargement · audit présent · aucune donnée hors périmètre
5. Élèves : règle métier violée → Soumettre une donnée invalide déclenchant l'erreur métier → Refus avec le message d'erreur métier correspondant à la règle violée · aucune écriture partielle · saisie conservée si formulaire
6. Élèves : utilisateur d'un autre rôle ou d'un autre périmètre (autre école/groupe/enfant/classe) → Accès direct par URL `/school/students` puis tentative d'action serveur → Refus explicite · aucune donnée étrangère affichée ou modifiée
7. Élèves : écran mobile 375 px, périmètre vide ou filtres sans résultat → Ouvrir l'écran puis filtrer sans résultat → Champs et boutons accessibles sur téléphone · message sans résultat · retour aux données après réinitialisation
8. Rôle autorisé, action d’écriture en cours → Double envoi → Une seule écriture confirmée · la seconde est refusée ou renvoyée au même résultat, sans doublon
4. Rejouer les cinq essais transversaux du dossier R02.

## Continuer vers


- Circuits associés : CIRC-02 à CIRC-19 selon l’écran (voir SMS-PRO-20-CIRCUITS-V3.md).
- Dossiers de rôle : `owner`, `director`, `pedagogic_director`, `school_admin`, `secretary`, `admissions`.
- Modules parents : voir les fiches de pôles en `03-MODULES/` (codes des actions citées).
