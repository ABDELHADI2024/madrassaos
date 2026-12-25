# SMS-PRO-R23 — Circuits métier du Responsable cantine

## Servir un repas réservé (CIRC-17, cœur R23)

1. Vérifier la réservation, la date et les consignes alimentaires utiles.
2. Pointer le passage et transmettre le nombre de repas servis.
3. Le parent retrouve le service consommé et la finance reçoit le décompte.

Contrôle : un second pointage ne crée ni repas ni frais supplémentaires.

```diagram
Vérifier réservation, date et régime déclaré | R23 · CAN-02
→
Pointer le passage (une seule fois) | R23/cuisine
→
Transmettre le décompte des repas servis | R23 → R12
→
Factures cantine et historique parent | R12 → R26
```

## Chaîne 8 (services) — cantine

Inscription cantine → confirmation de réservation → consommation pointée → décompte → facturation finance → paiement parent dans son portail.
