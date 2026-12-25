## CIRC-04 — — Planning et emploi du temps — Planning et emploi du temps

- **Objectif** : des emplois du temps publiables sans conflit d’enseignant, de classe ou de salle.
- **Acteurs** : R11 (construction/validation), enseignants (disponibilités), direction pour les arbitrages.
- **Étapes** : 1) Saisie des contraintes (disponibilités, salles, capacités). 2) Génération assistée ou saisie manuelle. 3) Contrôle des conflits nommé ligne par ligne. 4) Validation et publication versionnée aux classes/enseignants. 5) Remplacements ponctuels datés sans réécrire la grille d’origine.
- **Statuts** : Brouillon → En conflit → Validée → Publiée ; remplacement daté superposé tracé.

```diagram
Contraintes saisies | R11
→
Génération ou saisie des créneaux | R11
→
Conflits nommés et levés | R11
→
Validation et publication versionnées | R11 → classes/enseignants
```

