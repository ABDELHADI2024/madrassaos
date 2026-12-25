# BP-SCH-020 — Tarifs et frais scolaires

BP-SCH-020 · /school/finance/fees

> Que doit permettre cet écran ? 

## Définition et objectif

Définition des tarifs et frais scolaires.

Informations affichées (source) : voir les indicateurs et colonnes de la liste ci-dessus.

Rôles concernés (source) : voir les dossiers de rôle associés.
## Parcours et présentation


Emplacements des actions : Haut droite, Zone actions / ligne.

Contrôle propre à cet écran (source) : Ne pas modifier rétroactivement les factures émises..

Recherche et ordre : voir les actions de filtrage et les essais ci-dessous ; filtrer avant de paginer, nombre de résultats affiché, retour retrouvant filtres et page (contrat commun, dossier R02).

## Champs et contrôles


| Champ | Requis | Format ou source | Si le contrôle échoue |
|---|---|---|---|
| Libellé du tarif | Oui | 2-120 caractères · Longueur min 2, max 120 | « Ce libellé de tarif existe déjà pour cette catégorie et ce niveau » / « Le libellé du tarif est requis (2 à 120 caractères) » |
| Catégorie de frais | Oui | Enum · Valeurs de l'énumération | « La catégorie sélectionnée n'est pas valide » |
| Niveau | Non | UUID | « Sélectionnez un niveau valide » |
| Année scolaire | Oui | UUID | « Sélectionnez une année scolaire ouverte » |
| Montant (MAD) | Oui | MAD, 2 décimales, > 0 · > 0, 2 décimales | « Le montant doit être positif et cohérent avec la catégorie » |
| Périodicité | Oui | Enum · Valeurs de l'énumération | « La périodicité sélectionnée n'est pas compatible avec cette catégorie » |
| Statut du tarif | Oui | Enum · Valeurs de l'énumération | « Le statut sélectionné n'est pas valide » |

## Boutons et effets


| Commande | Effet au clic | Droit et conditions |
|---|---|---|
| + Nouveau tarif | Ouvre modale G1 Résultat : « Tarif créé » Destination : Modale `BP-SCH-020-MODAL-001` | `school.fees.create` · Activé : Année ouverte · Confirmation : Non |
| Modifier | Exécute l’action avec contrôle serveur Résultat : « Tarif modifié » après enregistrement Destination : BP-SCH-020-MODAL-001 en mode modification, préremplie | `school.fees.update` · Activé : Si administrable · Confirmation : Non à l’ouverture |

## Règle de décision


Règle propre (source) : Ne pas modifier rétroactivement les factures émises..

Droits cités par les actions : `school.fees.create`, `school.fees.update`.

Habilitation • Par action et par rôle selon le tableau Boutons ; le périmètre reste celui des dossiers de rôle cités plus bas.

Destinataires • Voir la colonne Notification des actions et les points de vue par rôle.

## Permissions, cumul et délégations


Rôles associés dans le référentiel : owner, director, finance. Le cumul et les délégations s’appliquent selon les dossiers de ces rôles (séparation des validations incluse) ; aucun droit supplémentaire ne se déduit de la seule présence sur cet écran.

Points de vue par rôle (dossiers V3) :
- R09 — Grilles relues et validées selon les seuils
- R10 — Grilles relues ; validation selon seuils
- R12 — Page FIN-01

## Validation directe et par email


NON APPLICABLE — aucune action de cet écran n’est soumise à un visa dans la fiche source : les actions directes sont confirmées dans la page quand elles sont sensibles et tracées au journal.

## Variantes selon la taille


Petite école : les rôles cumulés de l’Owner exercent leurs restrictions propres sur cet écran (voir leurs dossiers). Grande école : le périmètre se borne aux classes, services ou enfants affectés du rôle connecté. Groupe scolaire : aucun accès groupe sur les écrans d’établissement hors points de vue des dossiers R02–R08. Le comportement de fond est identique ; seules les habilitations changent.

## Exemple de travail


Exemple le plus précis connu pour cet écran : R09 — « Grilles relues et validées selon les seuils » (dossier R09).

Contrôle propre rappelé : Ne pas modifier rétroactivement les factures émises..

## Erreurs, notifications, historique et mobile


Aucun message d’erreur littéral dans la source : appliquer le contrat commun (erreur près du champ, saisie conservée, premier champ fautif indiqué).
Notifications : aucune pour les actions de cet écran dans la source (hors journalisation des accès sensibles selon les règles des dossiers).
Historique : les actions sensibles sont journalisées avec auteur, rôle exercé et résultat (contrat commun). Mobile : lignes en cartes, action principale et retour visibles, erreurs non masquées — rejouer l’essai mobile des essais ci-dessous.

## Contrôles de recette


1. `finance` connecté → Ouvrir `/school/finance/fees` → Grille tarifaire affichée en MAD
2. Formulaire valide → Créer tarif `1 500,00 MAD` → `amount_cents = 150000` enregistré, audit présent
3. Tarifs et frais scolaires : action « + Nouveau tarif » disponible pour le rôle autorisé → Déclencher « + Nouveau tarif »  → L'action s'exécute dans le périmètre de l'écran · résultat persistant après rechargement · audit présent · aucune donnée hors périmètre
4. Tarifs et frais scolaires : règle métier violée → Soumettre une donnée invalide déclenchant l'erreur métier → Refus avec le message d'erreur métier correspondant à la règle violée · aucune écriture partielle · saisie conservée si formulaire
5. Tarifs et frais scolaires : utilisateur d'un autre rôle ou d'un autre périmètre (autre école/groupe/enfant/classe) → Accès direct par URL `/school/finance/fees` puis tentative d'action serveur → Refus explicite · aucune donnée étrangère affichée ou modifiée
6. Tarifs et frais scolaires : écran mobile 375 px, périmètre vide ou filtres sans résultat → Ouvrir l'écran puis filtrer sans résultat → Champs et boutons accessibles sur téléphone · message sans résultat · retour aux données après réinitialisation
7. Rôle autorisé, action d’écriture en cours → Double envoi → Une seule écriture confirmée · la seconde est refusée ou renvoyée au même résultat, sans doublon
4. Rejouer les cinq essais transversaux du dossier R02.

## Continuer vers


- Circuits associés : CIRC-02 à CIRC-19 selon l’écran (voir SMS-PRO-20-CIRCUITS-V3.md).
- Dossiers de rôle : `owner`, `director`, `finance`.
- Modules parents : voir les fiches de pôles en `03-MODULES/` (codes des actions citées).
