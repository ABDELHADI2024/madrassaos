# BP-SCH-022 — Paiements et encaissements

BP-SCH-022 · /school/finance/payments

> Que doit permettre cet écran ? 

## Définition et objectif

Suivi des paiements et encaissements.

Informations affichées (source) : voir les indicateurs et colonnes de la liste ci-dessus.

Rôles concernés (source) : voir les dossiers de rôle associés.
## Parcours et présentation


Emplacements des actions : Haut droite, Ligne, Zone actions / ligne.

Contrôle propre à cet écran (source) : Émettre un seul reçu pour une même opération..

Recherche et ordre : voir les actions de filtrage et les essais ci-dessous ; filtrer avant de paginer, nombre de résultats affiché, retour retrouvant filtres et page (contrat commun, dossier R02).

## Champs et contrôles


| Champ | Requis | Format ou source | Si le contrôle échoue |
|---|---|---|---|
| Référence de l'encaissement | Oui | préfixe REC + séquence · Format REC-YYYY-NNNN | « Cette référence d'encaissement existe déjà » |
| Facture concernée | Oui | UUID | « La facture n'appartient pas à cet établissement ou est déjà soldée » |
| Date de l'encaissement | Oui | JJ/MM/AAAA · Date valide, ≤ aujourd'hui | « La date de l'encaissement est invalide » |
| Montant encaissé | Oui | MAD, 2 décimales, > 0 · > 0, 2 décimales | « Le montant dépasse le reste dû de la facture » / « Le montant doit être positif » |
| Mode de paiement | Oui | Enum · Valeurs de l'énumération | « Le mode de paiement sélectionné n'est pas valide » |
| Référence bancaire / numéro de chèque | Non | 0-50 caractères · Longueur max 50 | « La référence bancaire est invalide » |
| Statut de l'encaissement | Oui | Enum · Valeurs de l'énumération | « Ce changement de statut n'est pas autorisé » |

## Boutons et effets


| Commande | Effet au clic | Droit et conditions |
|---|---|---|
| + Nouvel encaissement | Ouvre modale G1 Résultat : « Encaissement enregistré » Destination : Modale `BP-SCH-022-MODAL-001` | `school.payments.create` · Activé : Facture impayée existante · Confirmation : Non |
| Imprimer | Génère le reçu PDF Résultat : Reçu téléchargé Destination : Téléchargement | `school.payments.read` · Activé : Toujours · Confirmation : Non |
| Exporter CSV | Exécute l’action avec contrôle serveur Résultat : « Action effectuée » Destination : Même page / modale | `sch.read` · Activé : Si administrable · Confirmation : Oui si sensible |

## Règle de décision


Règle propre (source) : Émettre un seul reçu pour une même opération..

Droits cités par les actions : `school.payments.create`, `school.payments.read`, `sch.read`.

Habilitation • Par action et par rôle selon le tableau Boutons ; le périmètre reste celui des dossiers de rôle cités plus bas.

Destinataires • Voir la colonne Notification des actions et les points de vue par rôle.

## Permissions, cumul et délégations


Rôles associés dans le référentiel : owner, director, finance. Le cumul et les délégations s’appliquent selon les dossiers de ces rôles (séparation des validations incluse) ; aucun droit supplémentaire ne se déduit de la seule présence sur cet écran.

Points de vue par rôle (dossiers V3) :
- R09 — Encaissements de l’école ; séparation respectée
- R10 — Recouvrement suivi, détail à la finance
- R12 — Page FIN-03

## Validation directe et par email


Des actions de cet écran exigent une confirmation (voir tableau Boutons) : elles suivent la configuration de l’école — validation directe dans l’écran ou lien personnel par email selon les deux interrupteurs de l’opération, une seule décision valable par version.

## Variantes selon la taille


Petite école : les rôles cumulés de l’Owner exercent leurs restrictions propres sur cet écran (voir leurs dossiers). Grande école : le périmètre se borne aux classes, services ou enfants affectés du rôle connecté. Groupe scolaire : aucun accès groupe sur les écrans d’établissement hors points de vue des dossiers R02–R08. Le comportement de fond est identique ; seules les habilitations changent.

## Exemple de travail


Exemple le plus précis connu pour cet écran : R09 — « Encaissements de l’école ; séparation respectée » (dossier R09).

Contrôle propre rappelé : Émettre un seul reçu pour une même opération..

## Erreurs, notifications, historique et mobile


Aucun message d’erreur littéral dans la source : appliquer le contrat commun (erreur près du champ, saisie conservée, premier champ fautif indiqué).
Notifications : aucune pour les actions de cet écran dans la source (hors journalisation des accès sensibles selon les règles des dossiers).
Historique : les actions sensibles sont journalisées avec auteur, rôle exercé et résultat (contrat commun). Mobile : lignes en cartes, action principale et retour visibles, erreurs non masquées — rejouer l’essai mobile des essais ci-dessous.

## Contrôles de recette


1. `finance` connecté → Ouvrir `/school/finance/payments` → KPI et reçus affichés
2. Facture `F-001` (1 500 MAD, 500 payés) → Encaisser 400 MAD → Cumul 900 MAD, reste 600 MAD, reçu généré
3. Reçu `R001` → Cliquer `Imprimer` → Reçu PDF téléchargé
4. Paiements et encaissements : action « + Nouvel encaissement » disponible pour le rôle autorisé → Déclencher « + Nouvel encaissement »  → L'action s'exécute dans le périmètre de l'écran · résultat persistant après rechargement · audit présent · aucune donnée hors périmètre
5. Paiements et encaissements : règle métier violée → Soumettre une donnée invalide déclenchant l'erreur métier → Refus avec le message d'erreur métier correspondant à la règle violée · aucune écriture partielle · saisie conservée si formulaire
6. Paiements et encaissements : utilisateur d'un autre rôle ou d'un autre périmètre (autre école/groupe/enfant/classe) → Accès direct par URL `/school/finance/payments` puis tentative d'action serveur → Refus explicite · aucune donnée étrangère affichée ou modifiée
7. Paiements et encaissements : écran mobile 375 px, périmètre vide ou filtres sans résultat → Ouvrir l'écran puis filtrer sans résultat → Champs et boutons accessibles sur téléphone · message sans résultat · retour aux données après réinitialisation
8. Rôle autorisé, action d’écriture en cours → Double envoi → Une seule écriture confirmée · la seconde est refusée ou renvoyée au même résultat, sans doublon
4. Rejouer les cinq essais transversaux du dossier R02.

## Continuer vers


- Circuits associés : CIRC-02 à CIRC-19 selon l’écran (voir SMS-PRO-20-CIRCUITS-V3.md).
- Dossiers de rôle : `owner`, `director`, `finance`.
- Modules parents : voir les fiches de pôles en `03-MODULES/` (codes des actions citées).
