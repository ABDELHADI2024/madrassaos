# BP-SCH-046 — Qualifications et diplômes

BP-SCH-046 · /school/hr/qualifications

> Que doit permettre cet écran ? 

## Définition et objectif

Qualifications et diplômes du personnel.

Informations affichées (source) : voir les indicateurs et colonnes de la liste ci-dessus.

Rôles concernés (source) : voir les dossiers de rôle associés.
## Parcours et présentation


Emplacements des actions : Haut droite.

Contrôle propre à cet écran (source) : Alerter avant l’échéance utile à l’affectation..

Recherche et ordre : voir les actions de filtrage et les essais ci-dessous ; filtrer avant de paginer, nombre de résultats affiché, retour retrouvant filtres et page (contrat commun, dossier R02).

## Champs et contrôles


| Champ | Requis | Format ou source | Si le contrôle échoue |
|---|---|---|---|
| Employé | Oui | UUID | « Sélectionnez un employé valide » |
| Type de diplôme | Oui | Enum · Valeurs de l'énumération | « Le type de diplôme sélectionné n'est pas valide » |
| Intitulé du diplôme | Oui | 2-160 caractères · Longueur min 2, max 160 | « L'intitulé du diplôme est requis (2 à 160 caractères) » |
| Établissement delivrant | Non | 0-160 caractères · Longueur max 160 | « L'établissement delivrant est invalide » |
| Année d'obtention | Oui | 1950-2100 · Entier 1950-2100 | « L'année d'obtention doit être comprise entre 1950 et 2100 » |
| Justificatif (diplôme, attestation) | Non | PDF, JPG, max 5 Mo · PDF/JPG, ≤ 5 Mo | « Le justificatif doit être un fichier valide (PDF, JPG ≤ 5 Mo) » |
| Statut de la qualification | Oui | Enum · Valeurs de l'énumération | « Ce changement de statut n'est pas autorisé » |

## Boutons et effets


| Commande | Effet au clic | Droit et conditions |
|---|---|---|
| + Ajouter diplôme | Ouvre modale ajout qualification Résultat : « Enregistrement effectué » Destination : Modale G1 | `school.hr.update` · Activé : Toujours · Confirmation : Non |

## Règle de décision


Règle propre (source) : Alerter avant l’échéance utile à l’affectation..

Droits cités par les actions : `school.hr.update`.

Habilitation • Par action et par rôle selon le tableau Boutons ; le périmètre reste celui des dossiers de rôle cités plus bas.

Destinataires • Voir la colonne Notification des actions et les points de vue par rôle.

## Permissions, cumul et délégations


Rôles associés dans le référentiel : owner, director, hr. Le cumul et les délégations s’appliquent selon les dossiers de ces rôles (séparation des validations incluse) ; aucun droit supplémentaire ne se déduit de la seule présence sur cet écran.

Points de vue par rôle (dossiers V3) :
- R09 — Pièces RH relues par échéance
- R10 — Pièces relues par échéance
- R16 — Page RH-02 ; échéances

## Validation directe et par email


NON APPLICABLE — aucune action de cet écran n’est soumise à un visa dans la fiche source : les actions directes sont confirmées dans la page quand elles sont sensibles et tracées au journal.

## Variantes selon la taille


Petite école : les rôles cumulés de l’Owner exercent leurs restrictions propres sur cet écran (voir leurs dossiers). Grande école : le périmètre se borne aux classes, services ou enfants affectés du rôle connecté. Groupe scolaire : aucun accès groupe sur les écrans d’établissement hors points de vue des dossiers R02–R08. Le comportement de fond est identique ; seules les habilitations changent.

## Exemple de travail


Exemple le plus précis connu pour cet écran : R09 — « Pièces RH relues par échéance » (dossier R09).

Contrôle propre rappelé : Alerter avant l’échéance utile à l’affectation..

## Erreurs, notifications, historique et mobile


Aucun message d’erreur littéral dans la source : appliquer le contrat commun (erreur près du champ, saisie conservée, premier champ fautif indiqué).
Notifications : aucune pour les actions de cet écran dans la source (hors journalisation des accès sensibles selon les règles des dossiers).
Historique : les actions sensibles sont journalisées avec auteur, rôle exercé et résultat (contrat commun). Mobile : lignes en cartes, action principale et retour visibles, erreurs non masquées — rejouer l’essai mobile des essais ci-dessous.

## Contrôles de recette


1. Rôle autorisé connecté → Ouvrir `/school/hr/qualifications` → Données de l'établissement affichées
2. Saisie valide → Ajouter une qualification → Enregistrement persisté, audit créé
3. Qualifications et diplômes : action « + Ajouter diplôme » disponible pour le rôle autorisé → Déclencher « + Ajouter diplôme »  → L'action s'exécute dans le périmètre de l'écran · résultat persistant après rechargement · audit présent · aucune donnée hors périmètre
4. Qualifications et diplômes : règle métier violée → Soumettre une donnée invalide déclenchant l'erreur métier → Refus avec le message d'erreur métier correspondant à la règle violée · aucune écriture partielle · saisie conservée si formulaire
5. Qualifications et diplômes : utilisateur d'un autre rôle ou d'un autre périmètre (autre école/groupe/enfant/classe) → Accès direct par URL `/school/hr/qualifications` puis tentative d'action serveur → Refus explicite · aucune donnée étrangère affichée ou modifiée
6. Qualifications et diplômes : écran mobile 375 px, périmètre vide ou filtres sans résultat → Ouvrir l'écran puis filtrer sans résultat → Champs et boutons accessibles sur téléphone · message sans résultat · retour aux données après réinitialisation
7. Rôle autorisé, action d’écriture en cours → Double envoi → Une seule écriture confirmée · la seconde est refusée ou renvoyée au même résultat, sans doublon
4. Rejouer les cinq essais transversaux du dossier R02.

## Continuer vers


- Circuits associés : CIRC-02 à CIRC-19 selon l’écran (voir SMS-PRO-20-CIRCUITS-V3.md).
- Dossiers de rôle : `owner`, `director`, `hr`.
- Modules parents : voir les fiches de pôles en `03-MODULES/` (codes des actions citées).
