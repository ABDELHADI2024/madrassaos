# BP-SCH-038 — Workflows de validation

BP-SCH-038 · /school/governance/workflows

> Que doit permettre cet écran ? 

## Définition et objectif

Définition des workflows de validation.

Informations affichées (source) : voir les indicateurs et colonnes de la liste ci-dessus.

Rôles concernés (source) : voir les dossiers de rôle associés.
## Parcours et présentation


Emplacements des actions : Haut droite.

Contrôle propre à cet écran (source) : Refuser une validation obligatoire sans canal disponible..

Recherche et ordre : voir les actions de filtrage et les essais ci-dessous ; filtrer avant de paginer, nombre de résultats affiché, retour retrouvant filtres et page (contrat commun, dossier R02).

## Champs et contrôles


| Champ | Requis | Format ou source | Si le contrôle échoue |
|---|---|---|---|
| Type de circuit | Oui | Enum · Valeurs de l'énumération | « Le type de circuit sélectionné n'est pas valide » |
| Valideur désigné | Oui | UUID | « Le valideur doit être un membre actif différent de l'initiateur » |
| Seuil de montant (MAD) | Non | MAD, 2 décimales, ≥ 0 · ≥ 0, 2 décimales | « Le seuil de montant doit être positif » |
| Nombre de niveaux de validation | Oui | 1-3 · Entier 1-3 | « Le nombre de niveaux de validation doit être compris entre 1 et 3 » |
| Valideur secondaire | Non | UUID | « Le valideur secondaire doit être un membre actif différent du valideur principal » |
| Circuit actif | Oui | Booléen | message du champ dans la source |

## Boutons et effets


| Commande | Effet au clic | Droit et conditions |
|---|---|---|
| Enregistrer | Sauvegarde les valideurs Résultat : « Workflows enregistrés » Destination : Recharge page | `school.workflows.update` · Activé : Formulaire valide · Confirmation : Non |

## Règle de décision


Règle propre (source) : Refuser une validation obligatoire sans canal disponible..

Droits cités par les actions : `school.workflows.update`.

Habilitation • Par action et par rôle selon le tableau Boutons ; le périmètre reste celui des dossiers de rôle cités plus bas.

Destinataires • Voir la colonne Notification des actions et les points de vue par rôle.

## Permissions, cumul et délégations


Rôles associés dans le référentiel : owner, director. Le cumul et les délégations s’appliquent selon les dossiers de ces rôles (séparation des validations incluse) ; aucun droit supplémentaire ne se déduit de la seule présence sur cet écran.

Points de vue par rôle (dossiers V3) :
- R09 — Page OW-11 ; configuration des canaux
- R10 — Règles appliquées ; configuration à l’Owner

## Validation directe et par email


NON APPLICABLE — aucune action de cet écran n’est soumise à un visa dans la fiche source : les actions directes sont confirmées dans la page quand elles sont sensibles et tracées au journal.

## Variantes selon la taille


Petite école : les rôles cumulés de l’Owner exercent leurs restrictions propres sur cet écran (voir leurs dossiers). Grande école : le périmètre se borne aux classes, services ou enfants affectés du rôle connecté. Groupe scolaire : aucun accès groupe sur les écrans d’établissement hors points de vue des dossiers R02–R08. Le comportement de fond est identique ; seules les habilitations changent.

## Exemple de travail


Exemple le plus précis connu pour cet écran : R09 — « Page OW-11 ; configuration des canaux » (dossier R09).

Contrôle propre rappelé : Refuser une validation obligatoire sans canal disponible..

## Erreurs, notifications, historique et mobile


Aucun message d’erreur littéral dans la source : appliquer le contrat commun (erreur près du champ, saisie conservée, premier champ fautif indiqué).
Notifications : aucune pour les actions de cet écran dans la source (hors journalisation des accès sensibles selon les règles des dossiers).
Historique : les actions sensibles sont journalisées avec auteur, rôle exercé et résultat (contrat commun). Mobile : lignes en cartes, action principale et retour visibles, erreurs non masquées — rejouer l’essai mobile des essais ci-dessous.

## Contrôles de recette


1. `owner` connecté → Changer le valideur `Dépenses` à `director` et enregistrer → Nouveau valideur persisté, audit enregistré
2. Workflows de validation : action « Enregistrer » disponible pour le rôle autorisé → Déclencher « Enregistrer »  → L'action s'exécute dans le périmètre de l'écran · résultat persistant après rechargement · audit présent · aucune donnée hors périmètre
3. Workflows de validation : règle métier violée → Soumettre une donnée invalide déclenchant l'erreur métier → Refus avec le message d'erreur métier correspondant à la règle violée · aucune écriture partielle · saisie conservée si formulaire
4. Workflows de validation : utilisateur d'un autre rôle ou d'un autre périmètre (autre école/groupe/enfant/classe) → Accès direct par URL `/school/governance/workflows` puis tentative d'action serveur → Refus explicite · aucune donnée étrangère affichée ou modifiée
5. Workflows de validation : écran mobile 375 px, périmètre vide ou filtres sans résultat → Ouvrir l'écran puis filtrer sans résultat → Champs et boutons accessibles sur téléphone · message sans résultat · retour aux données après réinitialisation
6. Rôle autorisé, action d’écriture en cours → Double envoi → Une seule écriture confirmée · la seconde est refusée ou renvoyée au même résultat, sans doublon
4. Rejouer les cinq essais transversaux du dossier R02.

## Continuer vers


- Circuits associés : CIRC-02 à CIRC-19 selon l’écran (voir SMS-PRO-20-CIRCUITS-V3.md).
- Dossiers de rôle : `owner`, `director`.
- Modules parents : voir les fiches de pôles en `03-MODULES/` (codes des actions citées).
