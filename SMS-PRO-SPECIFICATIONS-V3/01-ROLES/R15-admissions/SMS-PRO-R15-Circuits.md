# SMS-PRO-R15 — Circuits métier du Responsable admissions

## Inscrire un nouvel élève (CIRC-02, cœur de R15)

1. Rechercher les doublons et contrôler les pièces de la famille.
2. Soumettre le dossier complet au directeur ; enregistrer classe et responsables après accord.
3. Déclencher les frais prévus vers la finance et préparer les deux accès personnels Parent et Élève, activés seulement après vérification des liens.

Contrôle : un refus conserve le motif sans ouvrir de scolarité ni créer de facture définitive.

```diagram
Rechercher doublons et contrôler les pièces | R15 · ADM-AD-01
→
Soumettre le dossier complet au directeur | R15 → R10
→
Décision rendue (acceptation, refus motivé, attente) | R10
→
Inscription en classe + responsables reconnus | R15
→
Frais transmis à la finance, accès famille vérifiés | R15 → R12/R26/R27
```

## Chaînes liées

- Chaîne 3 : parent → admissions → secrétaire (compléments) → directeur (décision) → finance (frais) → classe → parent/élève (accès vérifiés).
- Liste d’attente : place libérée → proposition du premier rang au décideur → nouvelle décision exigée, jamais d’entrée automatique.
