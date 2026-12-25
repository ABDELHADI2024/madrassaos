# Comptabilité et paie

<!--ID:FIN-06-->
<!--NAV:Pages finance-->

`/school/finance/accounting` · Paie du personnel (écran joint)

Les journaux sont-ils arrêtés par période, et la paie préparée avec la RH puis payée sans doublon ?

## Définition et objectif

Comptabilité de l’école : plan comptable localisé, journaux, écritures issues des pièces confirmées, bilans et états, exports pour l’expert-comptable, arrêtés de période. La paie y est traitée en jointure : variables de la RH (R16), contrôle et paiement par la finance, bulletins et exports déclaratifs selon les habilitations.

## Parcours et présentation

Journaux par période ouverte, écritures avec pièces sources, arrêtés datés ; paie par période avec variables importées de la RH, contrôles d’écarts et bulletins.

Recherche et ordre • Période décroissante, journal.

Informations à afficher • Écriture, compte, débit/crédit, pièce source, période, état ; paie : personne (habilitée), variable, montant, état.

Téléphone • Cartes par écriture et par période de paie.

## Champs et contrôles

| Champ | Requis | Format ou source | Si le contrôle échoue |
|---|---|---|---|
| Écriture | Oui | Compte du plan localisé, montants équilibrés | Déséquilibre refusé avec l’écart |
| Pièce source | Oui | Facture, encaissement, dépense validée | Écriture orpheline refusée |
| Période | Oui | Ouverte pour écrire | Close : écriture refusée, contrepassation par période ouverte |
| Variable de paie | Import RH | Heures, primes, absences datées | Variable sans source RH signalée |
| Arrêté | Décision | Contrôles d’équilibre réussis | Déséquilibre bloquant nommé |

## Boutons et effets

| Commande | Effet | Conditions et refus |
|---|---|---|
| Comptabiliser | Écrit la pièce confirmée au journal | Jamais une pièce non confirmée |
| Arrêter la période | Fige les journaux de la période | Déséquilibres levés exigés |
| Exporter pour l’expert-comptable | Fichier du format configuré | Périmètre et période en en-tête |
| Préparer la paie | Rapproche les variables RH | Écarts de présence nommés |
| Valider et payer | Émet les bulletins et le paiement | Validation conjointe au-delà des seuils ; doublon bloqué par référence |

## Règle de décision

Une période arrêtée ne se réécrit jamais : correction par écriture de contrepassation en période ouverte suivante, liée à l’originale. La paie d’une période ne se paie qu’une fois : la même référence de période bloque tout second paiement, y compris après un correctif qui exige une nouvelle période de régularisation.

Habilitation • Comptabiliser et exporter : R12 ; arrêter : visa selon les seuils ; paie nominative : habilitation distincte conjointe RH/finance.

Destinataires • Expert-comptable désigné sur les exports ; salariés sur leurs bulletins ; direction sur les arrêtés.

## Permissions, cumul et délégations

R12 ne saisit pas les variables RH à la place de R16 ; il les contrôle. En petite école, l’Owner cumulant les deux fonctions garde les deux traces distinctes.

## Validation directe et par email

Arrêté de période et paiement de paie : visa selon la configuration (directe ou email) ; comptabilisation courante directe tracée.

## Variantes selon la taille

Petite école : journaux simples arrêtés par l’Owner. Grande école : arrêtés mensuels, exports comptables périodiques vers l’expert-comptable.

## Exemple de travail

Janvier 2027 arrêté le 05/02/2027 : journaux équilibrés, export transmis ; une erreur de 2 000 MAD découverte ensuite est contrepassée en février avec référence à l’écriture de janvier, janvier restant inchangé. Paie de janvier payée une fois (référence PAY-2027-01) ; la tentative de second paiement est bloquée avant tout bulletin doublon.

## Erreurs, notifications, historique et mobile

Écriture déséquilibrée refusée au champ. Période close protégée. Notifications aux salariés sur les bulletins seuls. Historique complet des arrêtés et correctifs. Mobile : états et arrêtés en cartes, saisie comptable complète au desktop.

## Contrôles de recette

1. Écrire en période close : refus, contrepassation proposée en période ouverte.
2. Second paiement de la même période de paie : bloqué par référence.
3. Arrêté avec déséquilibre : refus avec l’écart par journal.
4. Rejouer les cinq essais communs.

## Continuer vers

- FIN-00 · Tableau financier

---

