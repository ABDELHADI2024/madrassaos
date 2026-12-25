# BP-SCH-024 — Dépenses

BP-SCH-024 · /school/finance/expenses

> Que doit permettre cet écran ? 

## Définition et objectif

Saisie et suivi des dépenses.

Informations affichées (source) : voir les indicateurs et colonnes de la liste ci-dessus.

Rôles concernés (source) : voir les dossiers de rôle associés.
## Parcours et présentation


Emplacements des actions : Haut droite.

Contrôle propre à cet écran (source) : Interdire l’auto-approbation quand un visa indépendant est requis..

Recherche et ordre : voir les actions de filtrage et les essais ci-dessous ; filtrer avant de paginer, nombre de résultats affiché, retour retrouvant filtres et page (contrat commun, dossier R02).

## Champs et contrôles


| Champ | Requis | Format ou source | Si le contrôle échoue |
|---|---|---|---|
| Référence de la dépense | Oui | préfixe DEP + séquence · Format DEP-YYYY-NNNN | « Cette référence de dépense existe déjà » |
| Fournisseur | Oui | 2-120 caractères · Longueur min 2, max 120 | « Le fournisseur est requis (2 à 120 caractères) » |
| Montant HT (MAD) | Oui | MAD, 2 décimales, > 0 · > 0, 2 décimales | « Le montant dépasse le budget disponible » / « Le montant doit être positif » |
| Date de la dépense | Oui | JJ/MM/AAAA · Date valide, ≤ aujourd'hui | « La date de la dépense est invalide » |
| Catégorie de dépense | Oui | Enum · Valeurs de l'énumération | « La catégorie sélectionnée n'est pas valide » |
| Justificatif (facture, bon de commande) | Oui | PDF, JPG, PNG, max 10 Mo · PDF/JPG/PNG, ≤ 10 Mo | « Le justificatif est requis et doit être un fichier valide (PDF, JPG, PNG ≤ 10 Mo) » |
| Statut de la dépense | Oui | Enum · Valeurs de l'énumération | « Ce changement de statut n'est pas autorisé » |

## Boutons et effets


| Commande | Effet au clic | Droit et conditions |
|---|---|---|
| + Nouvelle dépense | Ouvre modale G1 Résultat : « Dépense enregistrée » Destination : Modale `BP-SCH-024-MODAL-001` | `school.expenses.create` · Activé : Toujours · Confirmation : Non |

## Règle de décision


Règle propre (source) : Interdire l’auto-approbation quand un visa indépendant est requis..

Droits cités par les actions : `school.expenses.create`.

Habilitation • Par action et par rôle selon le tableau Boutons ; le périmètre reste celui des dossiers de rôle cités plus bas.

Destinataires • Voir la colonne Notification des actions et les points de vue par rôle.

## Permissions, cumul et délégations


Rôles associés dans le référentiel : owner, director, finance. Le cumul et les délégations s’appliquent selon les dossiers de ces rôles (séparation des validations incluse) ; aucun droit supplémentaire ne se déduit de la seule présence sur cet écran.

Points de vue par rôle (dossiers V3) :
- R09 — Validations selon seuils et délégations
- R10 — Enveloppes de la page DIR-07
- R12 — Page FIN-05

## Validation directe et par email


NON APPLICABLE — aucune action de cet écran n’est soumise à un visa dans la fiche source : les actions directes sont confirmées dans la page quand elles sont sensibles et tracées au journal.

## Variantes selon la taille


Petite école : les rôles cumulés de l’Owner exercent leurs restrictions propres sur cet écran (voir leurs dossiers). Grande école : le périmètre se borne aux classes, services ou enfants affectés du rôle connecté. Groupe scolaire : aucun accès groupe sur les écrans d’établissement hors points de vue des dossiers R02–R08. Le comportement de fond est identique ; seules les habilitations changent.

## Exemple de travail


Exemple le plus précis connu pour cet écran : R09 — « Validations selon seuils et délégations » (dossier R09).

Contrôle propre rappelé : Interdire l’auto-approbation quand un visa indépendant est requis..

## Erreurs, notifications, historique et mobile


Aucun message d’erreur littéral dans la source : appliquer le contrat commun (erreur près du champ, saisie conservée, premier champ fautif indiqué).
Notifications : aucune pour les actions de cet écran dans la source (hors journalisation des accès sensibles selon les règles des dossiers).
Historique : les actions sensibles sont journalisées avec auteur, rôle exercé et résultat (contrat commun). Mobile : lignes en cartes, action principale et retour visibles, erreurs non masquées — rejouer l’essai mobile des essais ci-dessous.

## Contrôles de recette


1. `finance` connecté → Créer dépense de 3 200 MAD → Dépense enregistrée, audit créé
2. Dépenses : action « + Nouvelle dépense » disponible pour le rôle autorisé → Déclencher « + Nouvelle dépense »  → L'action s'exécute dans le périmètre de l'écran · résultat persistant après rechargement · audit présent · aucune donnée hors périmètre
3. Dépenses : règle métier violée → Soumettre une donnée invalide déclenchant l'erreur métier → Refus avec le message d'erreur métier correspondant à la règle violée · aucune écriture partielle · saisie conservée si formulaire
4. Dépenses : utilisateur d'un autre rôle ou d'un autre périmètre (autre école/groupe/enfant/classe) → Accès direct par URL `/school/finance/expenses` puis tentative d'action serveur → Refus explicite · aucune donnée étrangère affichée ou modifiée
5. Dépenses : écran mobile 375 px, périmètre vide ou filtres sans résultat → Ouvrir l'écran puis filtrer sans résultat → Champs et boutons accessibles sur téléphone · message sans résultat · retour aux données après réinitialisation
6. Rôle autorisé, action d’écriture en cours → Double envoi → Une seule écriture confirmée · la seconde est refusée ou renvoyée au même résultat, sans doublon
4. Rejouer les cinq essais transversaux du dossier R02.

## Continuer vers


- Circuits associés : CIRC-02 à CIRC-19 selon l’écran (voir SMS-PRO-20-CIRCUITS-V3.md).
- Dossiers de rôle : `owner`, `director`, `finance`.
- Modules parents : voir les fiches de pôles en `03-MODULES/` (codes des actions citées).
