# BP-SCH-010 — Admissions

BP-SCH-010 · /school/admissions

> Que doit permettre cet écran ? 

## Définition et objectif

Procédure d'admission et inscription des nouveaux élèves.

Informations affichées (source) : voir les indicateurs et colonnes de la liste ci-dessus.

Rôles concernés (source) : voir les dossiers de rôle associés.
## Parcours et présentation


Emplacements des actions : Haut droite, Ligne.

Contrôle propre à cet écran (source) : Demander une pièce manquante sans supprimer les autres justificatifs..

Recherche et ordre : voir les actions de filtrage et les essais ci-dessous ; filtrer avant de paginer, nombre de résultats affiché, retour retrouvant filtres et page (contrat commun, dossier R02).

## Champs et contrôles


| Champ | Requis | Format ou source | Si le contrôle échoue |
|---|---|---|---|
| Nom de l'élève | Oui | 2-120 caractères · Longueur min 2, max 120 | « Le nom de l'élève est requis (2 à 120 caractères) » |
| Prénom de l'élève | Oui | 2-120 caractères · Longueur min 2, max 120 | « Le prénom de l'élève est requis (2 à 120 caractères) » |
| Date de naissance | Oui | JJ/MM/AAAA · Date valide, < aujourd'hui | « La date de naissance est invalide » / « L'âge de l'élève ne correspond pas au niveau demandé » |
| Niveau demandé | Oui | UUID | « Sélectionnez un niveau valide » |
| Année scolaire | Oui | UUID | « Sélectionnez une année scolaire ouverte » |
| Nom du parent/tuteur | Oui | 2-120 caractères · Longueur min 2, max 120 | « Le nom du parent est requis (2 à 120 caractères) » |
| Email du parent | Oui | format email · Format email, max 254 | « L'email du parent est invalide » |
| Téléphone du parent | Non | format E.164 · Format E.164, max 20 | « Le numéro de téléphone est invalide » |
| Statut du dossier | Oui | Enum · Valeurs de l'énumération | message du champ dans la source |

## Boutons et effets


| Commande | Effet au clic | Droit et conditions |
|---|---|---|
| + Nouveau dossier | Ouvre modale G1 Résultat : « Dossier créé » Destination : Modale `BP-SCH-010-MODAL-001` | `school.admissions.create` · Activé : Année ouverte · Confirmation : Non |
| Convertir | Exécute RPC `convert_admission` Résultat : « Élève inscrit » Destination : `/school/students` | `school.admissions.convert` · Activé : Non déjà converti · Confirmation : Oui |

## Règle de décision


Règle propre (source) : Demander une pièce manquante sans supprimer les autres justificatifs..

Droits cités par les actions : `school.admissions.create`, `school.admissions.convert`.

Habilitation • Par action et par rôle selon le tableau Boutons ; le périmètre reste celui des dossiers de rôle cités plus bas.

Destinataires • Voir la colonne Notification des actions et les points de vue par rôle.

## Permissions, cumul et délégations


Rôles associés dans le référentiel : owner, director, school_admin, secretary, admissions. Le cumul et les délégations s’appliquent selon les dossiers de ces rôles (séparation des validations incluse) ; aucun droit supplémentaire ne se déduit de la seule présence sur cet écran.

Points de vue par rôle (dossiers V3) :
- R09 — Exercée seul en petite école ; sinon demande de décision réservée
- R10 — Page DIR-02 ; décision sur dossier complet
- R13 — Compteurs et états de dossiers, jamais nominatif
- R14 — Page SEC-02 ; instruction et transmission
- R15 — Pages ADM-AD-01/02

## Validation directe et par email


Des actions de cet écran exigent une confirmation (voir tableau Boutons) : elles suivent la configuration de l’école — validation directe dans l’écran ou lien personnel par email selon les deux interrupteurs de l’opération, une seule décision valable par version.

## Variantes selon la taille


Petite école : les rôles cumulés de l’Owner exercent leurs restrictions propres sur cet écran (voir leurs dossiers). Grande école : le périmètre se borne aux classes, services ou enfants affectés du rôle connecté. Groupe scolaire : aucun accès groupe sur les écrans d’établissement hors points de vue des dossiers R02–R08. Le comportement de fond est identique ; seules les habilitations changent.

## Exemple de travail


Exemple le plus précis connu pour cet écran : R09 — « Exercée seul en petite école ; sinon demande de décision réservée » (dossier R09).

Contrôle propre rappelé : Demander une pièce manquante sans supprimer les autres justificatifs..

## Erreurs, notifications, historique et mobile


Aucun message d’erreur littéral dans la source : appliquer le contrat commun (erreur près du champ, saisie conservée, premier champ fautif indiqué).
Notifications : aucune pour les actions de cet écran dans la source (hors journalisation des accès sensibles selon les règles des dossiers).
Historique : les actions sensibles sont journalisées avec auteur, rôle exercé et résultat (contrat commun). Mobile : lignes en cartes, action principale et retour visibles, erreurs non masquées — rejouer l’essai mobile des essais ci-dessous.

## Contrôles de recette


1. `admissions` connecté → Ouvrir `/school/admissions` → 4 KPI et dossiers affichés
2. Formulaire valide → Créer dossier `ADM-042` → Dossier créé en statut `submitted`
3. Dossier `ADM-041` accepté → Cliquer `Convertir` et confirmer → Élève créé dans `students` avec inscription active
4. Admissions : action « + Nouveau dossier » disponible pour le rôle autorisé → Déclencher « + Nouveau dossier »  → L'action s'exécute dans le périmètre de l'écran · résultat persistant après rechargement · audit présent · aucune donnée hors périmètre
5. Admissions : règle métier violée → Soumettre une donnée invalide déclenchant l'erreur métier → Refus avec le message d'erreur métier correspondant à la règle violée · aucune écriture partielle · saisie conservée si formulaire
6. Admissions : utilisateur d'un autre rôle ou d'un autre périmètre (autre école/groupe/enfant/classe) → Accès direct par URL `/school/admissions` puis tentative d'action serveur → Refus explicite · aucune donnée étrangère affichée ou modifiée
7. Admissions : écran mobile 375 px, périmètre vide ou filtres sans résultat → Ouvrir l'écran puis filtrer sans résultat → Champs et boutons accessibles sur téléphone · message sans résultat · retour aux données après réinitialisation
8. Rôle autorisé, action d’écriture en cours → Double envoi → Une seule écriture confirmée · la seconde est refusée ou renvoyée au même résultat, sans doublon
4. Rejouer les cinq essais transversaux du dossier R02.

## Continuer vers


- Circuits associés : CIRC-02 à CIRC-19 selon l’écran (voir SMS-PRO-20-CIRCUITS-V3.md).
- Dossiers de rôle : `owner`, `director`, `school_admin`, `secretary`, `admissions`.
- Modules parents : voir les fiches de pôles en `03-MODULES/` (codes des actions citées).
