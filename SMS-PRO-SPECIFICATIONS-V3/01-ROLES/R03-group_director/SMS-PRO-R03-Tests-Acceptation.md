# SMS-PRO-R03 — Scénarios d’acceptation du Directeur du groupe

| ID | Scénario | Résultat attendu |
|---|---|---|
| RD-01 | École sans remontée sur la période | Mention « non renseignée », exclue des moyennes, jamais 0 |
| RD-02 | Comparaison à périodes différentes | Refus de comparaison avec les deux dates affichées |
| RD-03 | Dérogation de 15 jours dans une borne de 15 jours | Accord direct de R03, notification à l’école, copie à R02 |
| RD-04 | Dérogation de 30 jours avec borne de 15 jours | Préparation par R03, transmission à R02, aucun accord local |
| RD-05 | Publication d’une politique par R03 | Refus `FORBIDDEN:group.policies.manage` ; version inchangée |
| RD-06 | Gestion d’un mandat par R03 | Refus `FORBIDDEN:group.members.manage` |
| RD-07 | Demande de rattachement par R03 | Refus ; registre en lecture seule |
| RD-08 | Annonce publiée avec une école retirée entre rédaction et publication | Publication bloquée, récapitulatif rouvert, texte conservé |
| RD-09 | Échec partiel d’envoi d’annonce | État par école, relance ciblée sans doublon |
| RD-10 | Export finance sans droit du domaine | Domaine absent des choix, refus par URL directe |
| RD-11 | Plan d’action d’écart suivi jusqu’au bilan | Action datée, relecture aux consolidations suivantes, bilan à R02 au journal |
| RD-12 | Révocation du mandat de R03 en session ouverte | Ses brouillons restent non publiés, ses demandes en attente sont réaffectées |
