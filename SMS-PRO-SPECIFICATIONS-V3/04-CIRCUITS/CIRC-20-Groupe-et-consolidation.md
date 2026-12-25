## CIRC-20 — — Groupe et consolidation — Groupe et consolidation

- **Objectif** : rattacher une école au groupe sur consentement versionné, consolider les seuls domaines consentis, retirer proprement.
- **Acteurs** : propriétaire du groupe (R02), Owner de l’école (consentement), responsables de groupe mandatés (R03–R08), auditeur en lecture.
- **Étapes** : 1) Demande motivée avec domaines et durée. 2) Consentement total, partiel ou refus motivé de l’Owner. 3) Activation sur la seule portée consentie. 4) Consolidations et exports bornés aux domaines et personnes mandatées. 5) Retrait/révocation : arrêt immédiat des remontées futures, historique conservé.

```diagram
Demande de rattachement motivée | R02 · BP-GRP-009
→
Consentement total, partiel ou refus | Owner école
→
Activation sur la portée consentie | R02
→
Consolidations bornées aux mandats | R03–R08
→
Retrait ou révocation : arrêt des remontées | Owner/R02
```

## Tests de référence des circuits

Chaque circuit est rejoué dans les fichiers Tests-Acceptation des rôles concernés (mêmes identifiants de scénarios) : ouverture (R09), admissions (R15), organisation et notes (R11/R20), absences/discipline (R18/R19), facturation/dépenses (R12), documents (R14/R09), autorisations (R26), congés (R16), transport/cantine/bibliothèque/santé (R22–R25), groupe (R02). Les cinq essais transversaux du dossier R02 s’appliquent à tous les circuits.
