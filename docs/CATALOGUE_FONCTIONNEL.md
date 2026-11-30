# Catalogue Fonctionnel Canonique — SMS-PRO-V1 (MadrassaOS)

Ce document récapitule le référentiel complet préservé dans `packages/types/src/catalog.ts` :
- **9 Pôles**
- **56 Modules**
- **244 Sous-modules**
- **14 Interrupteurs d'abonnement plateforme (`M01` à `M14`)**

## 1. Les 9 Pôles et leurs 56 Modules

| Pôle | Libellé | Modules | Sous-modules |
|---|---|---|---|
| `GOV` | Gouvernance et administration | 6 (`GOV-ORG`, `GOV-NOM`, `GOV-APR`, `GOV-EST`, `GOV-GRP`, `GOV-TSK`) | 26 |
| `PED` | Pédagogie et vie scolaire | 13 (`PED-ADM`, `PED-STU`, `PED-CLS`, `PED-CUR`, `PED-TIM`, `PED-ATT`, `PED-HOM`, `PED-GRD`, `PED-CMP`, `PED-EXM`, `PED-LMS`, `PED-DIS`, `PED-ORI`) | 58 |
| `FIN` | Finance scolaire et comptabilité | 7 (`FIN-FEE`, `FIN-INV`, `FIN-PAY`, `FIN-DUN`, `FIN-CSH`, `FIN-ACC`, `FIN-BUD`) | 31 |
| `COM` | Communication et portails | 7 (`COM-PRT`, `COM-SPO`, `COM-TPO`, `COM-MSG`, `COM-NTF`, `COM-CAL`, `COM-SRV`) | 29 |
| `LOG` | Logistique et services | 7 (`LOG-CAN`, `LOG-TRN`, `LOG-LIB`, `LOG-HLT`, `LOG-ACT`, `LOG-AST`, `LOG-FAC`) | 30 |
| `HR` | Ressources humaines | 4 (`HR-EMP`, `HR-WRK`, `HR-PAYR`, `HR-HRD`) | 16 |
| `PIL` | Direction et pilotage | 4 (`PIL-DAS`, `PIL-REP`, `PIL-OBJ`, `PIL-RSK`) | 17 |
| `DOC` | Documents et intégrations | 4 (`DOC-DMS`, `DOC-MSS`, `DOC-API`, `DOC-MIG`) | 17 |
| `SEC` | Sécurité et traçabilité | 4 (`SEC-IAM`, `SEC-AUD`, `SEC-PRV`, `SEC-BCP`) | 18 |

> Note : Le détail interactif des 244 sous-modules (avec filtrage par pôle, statut `implemented` / `partial` / `planned` et recherche FR/AR/EN) est consultable directement dans l'application Web sur `/school/catalog` et vérifié par test unitaire dans `packages/types/src/catalog.test.ts`.
