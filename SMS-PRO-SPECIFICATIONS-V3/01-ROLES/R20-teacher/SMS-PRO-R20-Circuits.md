# SMS-PRO-R20 — Circuits métier de l’Enseignant

## Évaluer une classe (CIRC-07/08, cœur R20)

1. Créer une évaluation pour une classe et une matière affectées.
2. Saisir les notes en distinguant absence et zéro, puis soumettre la série à la direction pédagogique.
3. Après validation et publication, chaque élève reçoit son résultat individuel.

Contrôle : un élève hors classe ou une période verrouillée interdit la saisie.

```diagram
Créer l'évaluation (classe et matière affectées) | R20 · ENS-04
→
Saisir notes, absences distinctes des zéros | R20
→
Soumettre la série au directeur pédagogique | R20 → R11
→
Validation et publication | R11/R10
→
Résultat individuel par élève | Système → R26/R27
```

## Devoirs (CIRC-06) et présences (CIRC-09 amont)

Consigne publiée à la classe → rendus datés → corrections retournées aux élèves concernés. Appel du créneau → absences transmises au surveillant général pour justification. Le cahier de texte publie les contenus aux élèves et parents de la classe selon la règle de l’école.
