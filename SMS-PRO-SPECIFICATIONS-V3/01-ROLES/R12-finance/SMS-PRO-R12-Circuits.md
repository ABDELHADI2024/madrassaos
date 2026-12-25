# SMS-PRO-R12 — Circuits métier du Responsable financier

## Encaisser un règlement partiel (parcours type)

1. Retrouver la facture de la famille et contrôler le solde (avant).
2. Saisir montant, moyen et référence externe unique, puis confirmer l’encaissement.
3. Émettre le reçu et afficher le solde actualisé à la famille habilitée.

Contrôle : bloquer un second encaissement de la même référence ; toute correction laisse une trace (contrepassation ou avoir).

```diagram
Retrouver facture et solde | R12 · FIN-02/03
→
Saisir montant, moyen, référence unique | R12
→
Confirmer et imputer (solde après) | R12
→
Reçu émis à la famille | Système → famille
→
Rapprochement caisse/banque | R12 · FIN-05
```

## Facturation (CIRC-11) et dépenses (CIRC-12) côté école

Grille publiée (FIN-01) → factures émises (FIN-02) → encaissements rapprochés (FIN-03) → impayés relancés et plans (FIN-04) → caisse équilibrée, dépenses validées dans les enveloppes (FIN-05) → comptabilité arrêtée et exportée (FIN-06) → agrégats consentis au groupe (R05). Sortie exacte vers le portail parent : factures, soldes et reçus des seuls enfants liés.
