# BP-SCH-008 — Années scolaires

BP-SCH-008 · /school/academics/years

> Que doit permettre cet écran ? 

## Définition et objectif

Gestion des années scolaires et périodes académiques.

Informations affichées (source) : voir les indicateurs et colonnes de la liste ci-dessus.

Rôles concernés (source) : voir les dossiers de rôle associés.
## Parcours et présentation


Emplacements des actions : Haut droite, Ligne.

Contrôle propre à cet écran (source) : Garder consultables les années clôturées..

Recherche et ordre : voir les actions de filtrage et les essais ci-dessous ; filtrer avant de paginer, nombre de résultats affiché, retour retrouvant filtres et page (contrat commun, dossier R02).

## Champs et contrôles


| Champ | Requis | Format ou source | Si le contrôle échoue |
|---|---|---|---|
| Libellé de l'année scolaire | Oui | format AAAA-AAAA · Format AAAA-AAAA (ex. 2026-2027) | « Le libellé doit être au format AAAA-AAAA (ex. 2026-2027) » / « Cette année scolaire existe déjà » |
| Date de début | Oui | JJ/MM/AAAA · Date valide | « La date de début est invalide » / « La date de début doit précéder la date de fin » |
| Date de fin | Oui | JJ/MM/AAAA · Date valide, > date_debut | « La date de fin précède le début » |
| Statut de l'année | Oui | Enum · Valeurs de l'énumération | « Ce changement de statut n'est pas autorisé » / « Une autre année est déjà active » |
| Périodes (semestres/trimestres) | Non | Liste de périodes · Au moins 1 période | « Les périodes ne couvrent pas l'année scolaire complète » |

## Boutons et effets


| Commande | Effet au clic | Droit et conditions |
|---|---|---|
| + Nouvelle année | Ouvre modale G1 Résultat : « Année créée » Destination : Modale `BP-SCH-008-MODAL-001` | `school.years.create` · Activé : Toujours · Confirmation : Non |
| Clôturer | Verrouille l'année en lecture seule Résultat : « Année clôturée » Destination : Recharge liste | `school.years.close` · Activé : Année active · Confirmation : Oui |

## Règle de décision


Règle propre (source) : Garder consultables les années clôturées..

Droits cités par les actions : `school.years.create`, `school.years.close`.

Habilitation • Par action et par rôle selon le tableau Boutons ; le périmètre reste celui des dossiers de rôle cités plus bas.

Destinataires • Voir la colonne Notification des actions et les points de vue par rôle.

## Permissions, cumul et délégations


Rôles associés dans le référentiel : owner, director, pedagogic_director. Le cumul et les délégations s’appliquent selon les dossiers de ces rôles (séparation des validations incluse) ; aucun droit supplémentaire ne se déduit de la seule présence sur cet écran.

Points de vue par rôle (dossiers V3) :
- R09 — Page OW-04 ; ouverture structurante
- R10 — Ouverture suivie avec l’Owner
- R11 — Page PED-05

## Validation directe et par email


Des actions de cet écran exigent une confirmation (voir tableau Boutons) : elles suivent la configuration de l’école — validation directe dans l’écran ou lien personnel par email selon les deux interrupteurs de l’opération, une seule décision valable par version.

## Variantes selon la taille


Petite école : les rôles cumulés de l’Owner exercent leurs restrictions propres sur cet écran (voir leurs dossiers). Grande école : le périmètre se borne aux classes, services ou enfants affectés du rôle connecté. Groupe scolaire : aucun accès groupe sur les écrans d’établissement hors points de vue des dossiers R02–R08. Le comportement de fond est identique ; seules les habilitations changent.

## Exemple de travail


Exemple le plus précis connu pour cet écran : R09 — « Page OW-04 ; ouverture structurante » (dossier R09).

Contrôle propre rappelé : Garder consultables les années clôturées..

## Erreurs, notifications, historique et mobile


Aucun message d’erreur littéral dans la source : appliquer le contrat commun (erreur près du champ, saisie conservée, premier champ fautif indiqué).
Notifications : aucune pour les actions de cet écran dans la source (hors journalisation des accès sensibles selon les règles des dossiers).
Historique : les actions sensibles sont journalisées avec auteur, rôle exercé et résultat (contrat commun). Mobile : lignes en cartes, action principale et retour visibles, erreurs non masquées — rejouer l’essai mobile des essais ci-dessous.

## Contrôles de recette


1. `director` connecté → Ouvrir `/school/academics/years` → Liste des années affichée
2. Dates valides `2027-2028` → Créer année → Année créée avec périodes S1/S2
3. Année active → Cliquer `Clôturer` et confirmer → Statut `closed`, écritures verrouillées
4. Années scolaires : action « + Nouvelle année » disponible pour le rôle autorisé → Déclencher « + Nouvelle année »  → L'action s'exécute dans le périmètre de l'écran · résultat persistant après rechargement · audit présent · aucune donnée hors périmètre
5. Années scolaires : règle métier violée → Soumettre une donnée invalide déclenchant l'erreur métier → Refus avec le message d'erreur métier correspondant à la règle violée · aucune écriture partielle · saisie conservée si formulaire
6. Années scolaires : utilisateur d'un autre rôle ou d'un autre périmètre (autre école/groupe/enfant/classe) → Accès direct par URL `/school/academics/years` puis tentative d'action serveur → Refus explicite · aucune donnée étrangère affichée ou modifiée
7. Années scolaires : écran mobile 375 px, périmètre vide ou filtres sans résultat → Ouvrir l'écran puis filtrer sans résultat → Champs et boutons accessibles sur téléphone · message sans résultat · retour aux données après réinitialisation
8. Rôle autorisé, action d’écriture en cours → Double envoi → Une seule écriture confirmée · la seconde est refusée ou renvoyée au même résultat, sans doublon
4. Rejouer les cinq essais transversaux du dossier R02.

## Continuer vers


- Circuits associés : CIRC-02 à CIRC-19 selon l’écran (voir SMS-PRO-20-CIRCUITS-V3.md).
- Dossiers de rôle : `owner`, `director`, `pedagogic_director`.
- Modules parents : voir les fiches de pôles en `03-MODULES/` (codes des actions citées).
