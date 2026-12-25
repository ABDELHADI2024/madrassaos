# SMS-PRO-R12 — Scénarios d’acceptation du Responsable financier

Montants fictifs en MAD, école DEMO1.

| ID | Scénario | Résultat attendu |
|---|---|---|
| RF-01 | Facture 31 500 MAD, encaissement partiel 20 000 MAD par virement réf. …4821 | Solde 11 500 MAD, reçu émis, solde portail concordant |
| RF-02 | Même référence …4821 ressaisie | Blocage avec le mouvement existant, un seul reçu |
| RF-03 | Avoir de 1 500 MAD sur trop-perçu | Avoir lié validé, solde 10 000 MAD, facture d’origine intacte |
| RF-04 | Encaissement supérieur au reste dû | Blocage « dépasse le reste dû », traitement séparé proposé |
| RF-05 | Échéancier ne sommant pas à la grille | Refus avec l’écart chiffré |
| RF-06 | Plan d’apurement 2 × 5 000 MAD sur solde 10 000 MAD | Accepté daté, relances globales suspendues pour le dossier |
| RF-07 | Clôture de caisse avec écart −50 MAD expliqué | Clôture avec justificatif joint ; écart inexpliqué = refus |
| RF-08 | Validation de sa propre dépense sensible | Refus de séparation |
| RF-09 | Écriture en période arrêtée | Refus, contrepassation en période ouverte proposée |
| RF-10 | Second paiement de la même paie PAY-2027-01 | Bloqué par référence, aucun bulletin doublon |
| RF-11 | Fratrie + bourse sur une famille simulée | Détail ligne par ligne dans l’ordre documenté, total 31 500 MAD |
