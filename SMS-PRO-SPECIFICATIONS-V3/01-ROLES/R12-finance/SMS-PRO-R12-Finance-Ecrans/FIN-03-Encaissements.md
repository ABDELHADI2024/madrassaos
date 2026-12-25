# Encaissements

<!--ID:FIN-03-->
<!--NAV:Pages finance-->

`/school/finance/payments`

Comment imputer ce versement à la bonne facture, une seule fois, avec le reçu juste ?

## Définition et objectif

Enregistrement des règlements partiels ou complets de toutes natures (espèces, chèques, virements, paiement en ligne), imputation aux factures, reçus, annulations et remboursements tracés.

## Parcours et présentation

Saisie guidée par famille avec solde avant/après, journal des encaissements rapprochés ou en attente, reçus consultables.

Recherche et ordre • Date décroissante, référence externe.

Informations à afficher • Référence, payeur, facture, moyen, date, montant, solde après.

Téléphone • Saisie en une colonne, solde toujours visible.

## Champs et contrôles

| Champ | Requis | Format ou source | Si le contrôle échoue |
|---|---|---|---|
| Famille / facture | Oui | Facture ouverte avec solde | Facture soldée refusée avec son solde |
| Montant | Oui | > 0, ≤ solde sauf trop-perçu traité séparément | « Le montant dépasse le reste dû » |
| Moyen | Oui | Espèces, chèque, virement, en ligne | Moyen invalide refusé |
| Référence externe | Si virement/chèque/en ligne | Unique dans l’école | « Cette référence est déjà enregistrée » avec la pièce existante |
| Date de valeur | Oui | JJ/MM/AAAA | Future injustifiée refusée selon la règle |

## Boutons et effets

| Commande | Effet | Conditions et refus |
|---|---|---|
| Enregistrer | Impute et calcule le solde après | Double clic = même encaissement rendu |
| Émettre le reçu | Document au payeur avec solde | Aucun reçu pour un encaissement non confirmé |
| Annuler / contrepasser | Écriture inverse motivée | Le solde est recalculé, jamais réécrit |
| Rembourser | Sortie d’argent tracée vers le payeur | Visa selon seuil |
| Exporter le journal | Mouvements rapprochés et en attente séparés | Droit d’export paiements |

## Règle de décision

Un versement en attente de rapprochement ne réduit pas le solde familial. La même référence externe ne peut pas être encaissée deux fois : la recherche propose le mouvement existant. Un paiement partiel de 20 000 MAD sur 31 500 MAD laisse 11 500 MAD, puis l’avoir de 1 500 MAD ramène le solde à 10 000 MAD.

Habilitation • Encaisser : R12 ou caissier habilité ; contrepasser et rembourser : seuils et séparation.

Destinataires • Payeur avec son reçu ; famille sur son solde dans son portail si activé.

## Permissions, cumul et délégations

Le caissier encaisse sans pouvoir valider ses propres contrepassations sensibles.

## Validation directe et par email

Encaissement confirmé dans la page ; remboursements et contrepassations sensibles selon les canaux configurés.

## Variantes selon la taille

Petite école : encaissements de l’Owner-caissier unique avec mêmes contrôles de doublon. Grande école : caisse par site, rapprochements quotidiens.

## Exemple de travail

Virement de 20 000 MAD (réf. …4821) déjà saisi en espèces par erreur : la seconde saisie est bloquée par la référence, le mouvement existant est proposé, un seul reçu subsiste.

## Erreurs, notifications, historique et mobile

Référence en doublon nommée avec la pièce. Reçu réémissible sans nouvel encaissement. Historique complet. Mobile : saisie guidée, erreurs près des champs.

## Contrôles de recette

1. Même référence deux fois : un seul encaissement, un seul reçu, soldes concordants.
2. Montant supérieur au solde : blocage avec le reste dû exact.
3. Contrepassation : solde revenu à l’état antérieur, trace conservée.
4. Rejouer les cinq essais communs.

## Continuer vers

- FIN-02 · Facturation
- FIN-05 · Caisse, dépenses et budgets

---

