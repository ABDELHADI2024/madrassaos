# SMS-PRO-R19 — Circuits métier du Surveillant

## Signaler un retard (parcours type)

1. Choisir son secteur, la classe et le créneau.
2. Noter l’heure et le motif communiqué, puis transmettre au surveillant général.
3. Le suivi de présence affiche le retard en attente de traitement.

Contrôle : un second signalement du même créneau est rapproché du premier.

```diagram
Choisir secteur, classe et créneau | R19 · SURV-02
→
Noter heure et motif communiqué | R19
→
Transmettre au surveillant général | R19 → R18
→
Retard affiché en attente de traitement | R18
```

## Absences (CIRC-09, amont)

Appel de la classe affectée → absents signalés avec motif communiqué → R18 regroupe, vérifie les justificatifs et statue. Le surveillant ne valide jamais seul une absence ou un incident.
