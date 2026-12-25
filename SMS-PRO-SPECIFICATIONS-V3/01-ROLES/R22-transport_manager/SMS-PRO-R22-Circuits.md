# SMS-PRO-R22 — Circuits métier du Responsable transport

## Affecter un élève au transport (CIRC-16, cœur R22)

1. Vérifier l’arrêt demandé, les trajets et les places disponibles.
2. Affecter l’élève à la ligne et au véhicule, puis vérifier les horaires.
3. Communiquer les horaires à la famille et transmettre le service facturable à la finance.

Contrôle : si la capacité est atteinte, proposer une liste d’attente — jamais de dépassement.

```diagram
Vérifier arrêt, trajets et places | R22 · TR-02
→
Affecter ligne et véhicule (ou attente datée) | R22
→
Vérifier et communiquer les horaires | R22 → famille
→
Transmettre le service à la finance | R22 → R12
→
Pointer montées et descentes | Chauffeur/R22
```

## Chaîne 8 (services) — transport

Inscription transport → responsable du service → affectation → trajet pointé → facturation par la finance → parent informé et paiement dans son portail.
