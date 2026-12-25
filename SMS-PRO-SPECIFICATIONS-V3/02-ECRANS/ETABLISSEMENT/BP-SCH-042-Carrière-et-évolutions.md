# BP-SCH-042 — Carrière et évolutions

BP-SCH-042 · /school/hr/career

> Que doit permettre cet écran ? 

## Définition et objectif

Gestion de carrière et évolutions du personnel.

Informations affichées (source) : voir les indicateurs et colonnes de la liste ci-dessus.

Rôles concernés (source) : voir les dossiers de rôle associés.
## Parcours et présentation


Emplacements des actions : Haut droite.

Contrôle propre à cet écran (source) : Dater les changements sans réécrire les anciennes fonctions..

Recherche et ordre : voir les actions de filtrage et les essais ci-dessous ; filtrer avant de paginer, nombre de résultats affiché, retour retrouvant filtres et page (contrat commun, dossier R02).

## Champs et contrôles


| Champ | Requis | Format ou source | Si le contrôle échoue |
|---|---|---|---|
| Employé évalué | Oui | UUID | « Cet employé a déjà une évaluation pour cette année » |
| Année scolaire | Oui | UUID | « Sélectionnez une année scolaire valide » |
| Note générale | Oui | 0-20, 1 décimale · 0-20, 1 décimale | « La note générale doit être comprise entre 0 et 20 » |
| Évaluation textuelle | Non | 0-2000 caractères · Longueur max 2000 | « L'évaluation dépasse 2000 caractères » |
| Proposition de promotion | Oui | Enum · Valeurs de l'énumération | « La proposition de promotion est incompatible avec la note générale » |
| Statut de l'évaluation | Oui | Enum · Valeurs de l'énumération | « Ce changement de statut n'est pas autorisé » |

## Boutons et effets


| Commande | Effet au clic | Droit et conditions |
|---|---|---|
| + Nouvelle évaluation | Ouvre modale évaluation carrière Résultat : « Enregistrement effectué » Destination : Modale G1 | `school.hr.update` · Activé : Toujours · Confirmation : Non |

## Règle de décision


Règle propre (source) : Dater les changements sans réécrire les anciennes fonctions..

Droits cités par les actions : `school.hr.update`.

Habilitation • Par action et par rôle selon le tableau Boutons ; le périmètre reste celui des dossiers de rôle cités plus bas.

Destinataires • Voir la colonne Notification des actions et les points de vue par rôle.

## Permissions, cumul et délégations


Rôles associés dans le référentiel : owner, director, hr. Le cumul et les délégations s’appliquent selon les dossiers de ces rôles (séparation des validations incluse) ; aucun droit supplémentaire ne se déduit de la seule présence sur cet écran.

Points de vue par rôle (dossiers V3) :
- R09 — Dossiers RH ; habilitation requise
- R10 — Dossiers selon habilitation
- R16 — Historique professionnel des dossiers

## Validation directe et par email


NON APPLICABLE — aucune action de cet écran n’est soumise à un visa dans la fiche source : les actions directes sont confirmées dans la page quand elles sont sensibles et tracées au journal.

## Variantes selon la taille


Petite école : les rôles cumulés de l’Owner exercent leurs restrictions propres sur cet écran (voir leurs dossiers). Grande école : le périmètre se borne aux classes, services ou enfants affectés du rôle connecté. Groupe scolaire : aucun accès groupe sur les écrans d’établissement hors points de vue des dossiers R02–R08. Le comportement de fond est identique ; seules les habilitations changent.

## Exemple de travail


Exemple le plus précis connu pour cet écran : R09 — « Dossiers RH ; habilitation requise » (dossier R09).

Contrôle propre rappelé : Dater les changements sans réécrire les anciennes fonctions..

## Erreurs, notifications, historique et mobile


Aucun message d’erreur littéral dans la source : appliquer le contrat commun (erreur près du champ, saisie conservée, premier champ fautif indiqué).
Notifications : aucune pour les actions de cet écran dans la source (hors journalisation des accès sensibles selon les règles des dossiers).
Historique : les actions sensibles sont journalisées avec auteur, rôle exercé et résultat (contrat commun). Mobile : lignes en cartes, action principale et retour visibles, erreurs non masquées — rejouer l’essai mobile des essais ci-dessous.

## Contrôles de recette


1. Rôle autorisé connecté → Ouvrir `/school/hr/career` → Données de l'établissement affichées
2. Saisie valide → Enregistrer une évaluation → Enregistrement persisté, audit créé
3. Carrière et évolutions : action « + Nouvelle évaluation » disponible pour le rôle autorisé → Déclencher « + Nouvelle évaluation »  → L'action s'exécute dans le périmètre de l'écran · résultat persistant après rechargement · audit présent · aucune donnée hors périmètre
4. Carrière et évolutions : règle métier violée → Soumettre une donnée invalide déclenchant l'erreur métier → Refus avec le message d'erreur métier correspondant à la règle violée · aucune écriture partielle · saisie conservée si formulaire
5. Carrière et évolutions : utilisateur d'un autre rôle ou d'un autre périmètre (autre école/groupe/enfant/classe) → Accès direct par URL `/school/hr/career` puis tentative d'action serveur → Refus explicite · aucune donnée étrangère affichée ou modifiée
6. Carrière et évolutions : écran mobile 375 px, périmètre vide ou filtres sans résultat → Ouvrir l'écran puis filtrer sans résultat → Champs et boutons accessibles sur téléphone · message sans résultat · retour aux données après réinitialisation
7. Rôle autorisé, action d’écriture en cours → Double envoi → Une seule écriture confirmée · la seconde est refusée ou renvoyée au même résultat, sans doublon
4. Rejouer les cinq essais transversaux du dossier R02.

## Continuer vers


- Circuits associés : CIRC-02 à CIRC-19 selon l’écran (voir SMS-PRO-20-CIRCUITS-V3.md).
- Dossiers de rôle : `owner`, `director`, `hr`.
- Modules parents : voir les fiches de pôles en `03-MODULES/` (codes des actions citées).
