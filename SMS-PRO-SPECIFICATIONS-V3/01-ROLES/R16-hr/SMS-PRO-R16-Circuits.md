# SMS-PRO-R16 — Circuits métier du Responsable RH

## Intégrer une enseignante (chaîne 2, cœur RH)

1. Vérifier la candidature retenue, le poste et les dates du contrat.
2. Créer le dossier salarié, puis transmettre la demande de compte et d’affectation au responsable habilité (R13/Owner).
3. La direction pédagogique reçoit la disponibilité seulement après l’affectation aux classes.

Contrôle : un contrat saisi seul ne doit pas donner accès aux classes.

```diagram
Vérifier candidature, poste et dates | R16 · RH-01
→
Créer le dossier salarié et le contrat | R16
→
Transmettre compte et affectation | R16 → R13/Owner
→
Affectation décidée aux classes | R11
→
Disponibilité reçue par la direction pédagogique | R11
```

## Congés (CIRC-15) et départs (chaîne 10)

Demande instruite avec solde vérifié → décision du désigné → décompte appliqué une fois → remplacement préparé si poste critique. Départ : fin de contrat → réaffectation des responsabilités → fermeture des accès école par R13 → conservation de l’historique. La paie suit la jointure R12 (variables RH transmises avant cutoff, paiement unique par période).
