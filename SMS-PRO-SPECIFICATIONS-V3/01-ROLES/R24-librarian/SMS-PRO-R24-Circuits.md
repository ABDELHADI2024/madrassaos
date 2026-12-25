# SMS-PRO-R24 — Circuits métier du Bibliothécaire

## Prêter puis récupérer un ouvrage (CIRC-18, cœur R24)

1. Identifier le lecteur et scanner un exemplaire disponible.
2. Enregistrer le prêt, l’échéance et, si nécessaire, une relance.
3. Pointer le retour et avertir le prochain réservataire.

Contrôle : un exemplaire déjà prêté ne peut pas être attribué une deuxième fois.

```diagram
Identifier le lecteur, scanner l'exemplaire | R24 · BIB-01
→
Enregistrer prêt et échéance | R24
→
Relance si retard | R24 → lecteur
→
Retour pointé, réservataire averti | R24
```
