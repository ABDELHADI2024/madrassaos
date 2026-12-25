# SMS-PRO-R05 — Circuits métier du Responsable financier du groupe

## Consolider les encaissements (quotidien)

1. R05 choisit période, devise et écoles autorisées (consentement finance).
2. Il rapproche les totaux transmis avec les soldes déclarés par les R12.
3. Tout écart est justifié par le R12 concerné et versé au rapprochement daté.
4. L’état distingué confirmé / provisoire est présenté ; les écritures de consolidation sont préparées puis validées hors demande propre, dans le plafond du mandat.
5. Au-delà du plafond, transmission à R02. Aucune écriture d’école n’est créée ni corrigée par le groupe.

```diagram
Choisir période, devise et écoles consenties | R05 · BP-GRP-004
→
Rapprocher totaux transmis et soldes déclarés | R05 + R12 écoles
→
Instruire les écarts avec justification datée | R12 → R05
→
Valider la consolidation (plafond, hors demande propre) | R05 ou R02 au-delà
→
État confirmé/provisoire publié au tableau de bord | Système → R02/R03
```

## Chaîne 6 — Finance (place de R05)

Tarification et facturation restent dans les écoles (R12). R05 reçoit les agrégats confirmés des écoles consenties, consolide, valide la consolidation du groupe et exporte. La sortie « état de groupe confirmé » entre dans le pilotage de R02 ; l’entrée « soldes déclarés des écoles » vient de R12 au titre de CIRC-11/12 côté école.
