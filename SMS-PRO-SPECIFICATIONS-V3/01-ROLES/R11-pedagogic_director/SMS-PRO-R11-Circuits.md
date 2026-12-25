# SMS-PRO-R11 — Circuits métier du Directeur pédagogique

## Publier un bulletin (chaîne 4)

Enseignant saisit les notes → R11 vérifie complétude, coefficients et appréciations → écarts renvoyés aux enseignants avec motifs → version consolidée validée (R11, visa du directeur selon la règle) → publication aux élèves et parents liés. Une correction après publication produit une nouvelle version tracée ; la version précédente reste consultable au journal et les portails basculent ensemble.

```diagram
Notes saisies par les enseignants | R20
→
Vérification complétude et coefficients | R11 · PED-03
→
Écarts renvoyés avec motifs | R11 → R20
→
Version consolidée validée | R11 (+ R10 selon la règle)
→
Bulletins publiés aux portails concernés | Système → R26/R27
```

## Organisation pédagogique (CIRC-03) et planning (CIRC-04)

R11 construit années/cycles/classes/matières/coefficients, affecte les enseignants, génère les emplois du temps sans conflit et les valide avant publication. Les sorties alimentent les devoirs (CIRC-06), les notes (CIRC-07) et les bulletins (CIRC-08) côté enseignants et portails.
