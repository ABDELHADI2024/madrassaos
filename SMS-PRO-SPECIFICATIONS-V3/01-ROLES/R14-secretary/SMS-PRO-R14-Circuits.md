# SMS-PRO-R14 — Circuits métier du Secrétaire

## Délivrer une attestation

1. Vérifier le demandeur, son lien avec l’élève et l’année concernée.
2. Générer le document depuis la fiche élève et demander la signature prévue.
3. Remettre la version signée au bon destinataire et conserver sa référence.

Contrôle : une pièce manquante renvoie le dossier à compléter, jamais à signature.

```diagram
Vérifier demandeur, lien et année | R14 · SEC-03
→
Générer depuis la fiche élève | R14
→
Signature prévue apposée | Signataire désigné
→
Remise au destinataire nommé | R14 → famille
→
Référence conservée au dossier | Système
```

## Admissions (chaîne 3, préparation)

Famille dépose → secrétaire instruit les pièces et demande les compléments → dossier complet transmis au décideur désigné (R15/R10) → décision → inscription et information finance/famille par les circuits des rôles compétents.
