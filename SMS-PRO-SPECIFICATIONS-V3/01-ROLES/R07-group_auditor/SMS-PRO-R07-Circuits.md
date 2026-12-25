# SMS-PRO-R07 — Circuits métier de l’Auditeur du groupe

## Vérifier un mandat (parcours type)

1. R07 choisit école, acteur et période dans le journal (BP-GRP-010).
2. Il compare l’action enregistrée avec le mandat et le consentement valables à cette date.
3. Il qualifie : conforme, ou anomalie (hors mandat, consentement expiré, séparation violée, export injustifié).
4. Il exporte les éléments autorisés (extrait masqué du journal seulement) et transmet le constat à R02 avec les références.
5. R02 décide des suites ; R07 ne modifie ni l’action ni la preuve.

```diagram
Choisir école, acteur et période au journal | R07 · BP-GRP-010
→
Comparer au mandat valable à la date | R07
→
Qualifier conforme ou anomalie avec références | R07
→
Transmettre le constat à R02 | R07 → R02
→
Décision de suite par le propriétaire | R02
```

## Interdictions vérifiées à chaque contrôle

Toute tentative de modification de la pièce auditée — y compris par l’auditeur lui-même — est refusée et journalisée comme alerte. L’auditeur n’initie aucun circuit métier et ne valide rien.
