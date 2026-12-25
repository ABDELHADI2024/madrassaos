# SMS-PRO-R08 — Circuits métier du Secrétaire du groupe

## Coordonner une demande familiale

1. R08 enregistre la référence du dossier et les écoles concernées (BP-GRP-002).
2. Il achemine la demande vers les admissions locales et suit leurs réponses par référence.
3. Un doublon est rapproché du dossier initial ; aucun second dossier silencieux.
4. La famille est informée de la suite par l’école qui a décidé ; R08 archive la correspondance complète.

```diagram
Enregistrer la référence et les écoles | R08 · BP-GRP-002
→
Transmettre aux admissions locales | R08 → R15 écoles
→
Suivre les réponses par référence | R08
→
Informer via l'école qui a décidé | École → famille
→
Archiver la correspondance | R08
```

## Préparer un rattachement

R08 prépare le dossier (école, motif, portée proposée) et le transmet à R02 ; la demande formelle et la décision appartiennent à R02 après consentement de l’Owner (CIRC-20, dossier R02). R08 suit ensuite les échéances et archive chaque étape.
