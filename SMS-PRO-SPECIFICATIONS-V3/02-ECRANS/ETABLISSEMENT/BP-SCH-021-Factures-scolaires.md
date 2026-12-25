# BP-SCH-021 — Factures scolaires

BP-SCH-021 · /school/finance/invoices

> Que doit permettre cet écran ? 

## Définition et objectif

Émission et suivi des factures scolaires.

Informations affichées (source) : voir les indicateurs et colonnes de la liste ci-dessus.

Rôles concernés (source) : voir les dossiers de rôle associés.
## Parcours et présentation


Emplacements des actions : Haut droite, Ligne, Zone actions / ligne.

Contrôle propre à cet écran (source) : Recalculer le solde après avoir sans perdre le document initial..

Recherche et ordre : voir les actions de filtrage et les essais ci-dessous ; filtrer avant de paginer, nombre de résultats affiché, retour retrouvant filtres et page (contrat commun, dossier R02).

## Champs et contrôles


| Champ | Requis | Format ou source | Si le contrôle échoue |
|---|---|---|---|
| Référence de la facture | Oui | préfixe FAC + séquence · Format FAC-YYYY-NNNN | « Cette référence de facture existe déjà » |
| Élève facturé | Oui | UUID | « Cet élève est déjà facturé pour cette période » / « Sélectionnez un élève valide » |
| Année scolaire | Oui | UUID | « Sélectionnez une année scolaire valide » |
| Date d'émission | Oui | JJ/MM/AAAA · Date valide, ≤ aujourd'hui | « La date d'émission est invalide » / « La date d'émission précède la date d'échéance » |
| Date d'échéance | Oui | JJ/MM/AAAA · Date valide, ≥ date_emission | « La date d'échéance précède la date d'émission » |
| Montant HT (MAD) | Oui | MAD, 2 décimales, > 0 · > 0, 2 décimales | « Le montant est incompatible avec la grille tarifaire de l'élève » / « Le montant doit être positif » |
| Statut de la facture | Oui | Enum · Valeurs de l'énumération | « Ce changement de statut n'est pas autorisé » |

## Boutons et effets


| Commande | Effet au clic | Droit et conditions |
|---|---|---|
| + Nouvelle facture | Ouvre modale G1 Résultat : « Facture émise » Destination : Modale `BP-SCH-021-MODAL-001` | `school.invoices.create` · Activé : Toujours · Confirmation : Non |
| Encaisser | Ouvre encaissement pré-rempli Résultat : Écran encaissement Destination : `/school/finance/payments?invoice=[id]` | `school.payments.create` · Activé : Facture non annulée · Confirmation : Non |
| Exporter CSV | Exécute l’action avec contrôle serveur Résultat : « Action effectuée » Destination : Même page / modale | `sch.read` · Activé : Si administrable · Confirmation : Oui si sensible |

## Règle de décision


Règle propre (source) : Recalculer le solde après avoir sans perdre le document initial..

Droits cités par les actions : `school.invoices.create`, `school.payments.create`, `sch.read`.

Habilitation • Par action et par rôle selon le tableau Boutons ; le périmètre reste celui des dossiers de rôle cités plus bas.

Destinataires • Voir la colonne Notification des actions et les points de vue par rôle.

## Permissions, cumul et délégations


Rôles associés dans le référentiel : owner, director, finance. Le cumul et les délégations s’appliquent selon les dossiers de ces rôles (séparation des validations incluse) ; aucun droit supplémentaire ne se déduit de la seule présence sur cet écran.

Points de vue par rôle (dossiers V3) :
- R09 — Exercée en fonction finance ; jamais en usurpation familiale
- R10 — Volumes et impayés par les synthèses
- R12 — Page FIN-02

## Validation directe et par email


Des actions de cet écran exigent une confirmation (voir tableau Boutons) : elles suivent la configuration de l’école — validation directe dans l’écran ou lien personnel par email selon les deux interrupteurs de l’opération, une seule décision valable par version.

## Variantes selon la taille


Petite école : les rôles cumulés de l’Owner exercent leurs restrictions propres sur cet écran (voir leurs dossiers). Grande école : le périmètre se borne aux classes, services ou enfants affectés du rôle connecté. Groupe scolaire : aucun accès groupe sur les écrans d’établissement hors points de vue des dossiers R02–R08. Le comportement de fond est identique ; seules les habilitations changent.

## Exemple de travail


Exemple le plus précis connu pour cet écran : R09 — « Exercée en fonction finance ; jamais en usurpation familiale » (dossier R09).

Contrôle propre rappelé : Recalculer le solde après avoir sans perdre le document initial..

## Erreurs, notifications, historique et mobile


Aucun message d’erreur littéral dans la source : appliquer le contrat commun (erreur près du champ, saisie conservée, premier champ fautif indiqué).
Notifications : aucune pour les actions de cet écran dans la source (hors journalisation des accès sensibles selon les règles des dossiers).
Historique : les actions sensibles sont journalisées avec auteur, rôle exercé et résultat (contrat commun). Mobile : lignes en cartes, action principale et retour visibles, erreurs non masquées — rejouer l’essai mobile des essais ci-dessous.

## Contrôles de recette


1. `finance` connecté → Ouvrir `/school/finance/invoices` → KPI et factures affichés
2. Élève Yassine → Créer facture de 1 500 MAD → Facture `issued`, reste dû 1 500 MAD
3. Facture `F-001` partielle → Cliquer `Encaisser` → Redirection `/school/finance/payments?invoice=F-001`
4. Factures scolaires : action « + Nouvelle facture » disponible pour le rôle autorisé → Déclencher « + Nouvelle facture »  → L'action s'exécute dans le périmètre de l'écran · résultat persistant après rechargement · audit présent · aucune donnée hors périmètre
5. Factures scolaires : règle métier violée → Soumettre une donnée invalide déclenchant l'erreur métier → Refus avec le message d'erreur métier correspondant à la règle violée · aucune écriture partielle · saisie conservée si formulaire
6. Factures scolaires : utilisateur d'un autre rôle ou d'un autre périmètre (autre école/groupe/enfant/classe) → Accès direct par URL `/school/finance/invoices` puis tentative d'action serveur → Refus explicite · aucune donnée étrangère affichée ou modifiée
7. Factures scolaires : écran mobile 375 px, périmètre vide ou filtres sans résultat → Ouvrir l'écran puis filtrer sans résultat → Champs et boutons accessibles sur téléphone · message sans résultat · retour aux données après réinitialisation
8. Rôle autorisé, action d’écriture en cours → Double envoi → Une seule écriture confirmée · la seconde est refusée ou renvoyée au même résultat, sans doublon
4. Rejouer les cinq essais transversaux du dossier R02.

## Continuer vers


- Circuits associés : CIRC-02 à CIRC-19 selon l’écran (voir SMS-PRO-20-CIRCUITS-V3.md).
- Dossiers de rôle : `owner`, `director`, `finance`.
- Modules parents : voir les fiches de pôles en `03-MODULES/` (codes des actions citées).
