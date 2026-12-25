# SMS-PRO-R26 — Circuits métier du Parent

## Répondre à une autorisation (CIRC-14, cœur R26)

1. Choisir l’enfant concerné et lire l’objet, la date et les pièces.
2. Accepter ou refuser avec le mode autorisé et confirmer son identité.
3. Recevoir un accusé ; le responsable de l’activité voit la décision pour cet enfant.

Contrôle : un autre enfant ou un lien familial expiré ne doit pas être accessible.

```diagram
Choisir l'enfant, lire objet, date et pièces | R26 · PAR-04
→
Confirmer son identité | R26
→
Accepter ou refuser (mode autorisé) | R26
→
Accusé reçu, activité informée pour cet enfant | Système → école
```

## Paiement (chaîne 6, côté famille)

Facture émise par la finance → visible au parent de l’enfant concerné → paiement confirmé (une seule fois) → reçu téléchargeable, solde à zéro en finance et au portail. Un échec de paiement se retente sans doublon ni solde fictif.
