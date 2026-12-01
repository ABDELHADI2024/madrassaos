# Lot G — Couverture fonctionnelle

## Référentiel canonique (@sms-pro/types/src/catalog.ts)
- **9 pôles** : GOV, PED, FIN, COM, LOG, HR, PIL, DOC, SEC
- **56 modules** : GOV(6) + PED(13) + FIN(7) + COM(7) + LOG(7) + HR(4) + PIL(4) + DOC(4) + SEC(4)
- **244 sous-modules** (catalog SUBMODULE_CATALOG)
- **14 switches commerciaux** : M01-M14

## Couverture par pôle (d'après les routes implémentées)

| Pôle | Modules | Sous-modules | Routes implémentées | Couverture |
|------|---------|--------------|---------------------|------------|
| GOV | 6 | 26 | /school/governance/*, /group/*, /school/settings/*, /school/academics/years, /school/tasks | Partielle |
| PED | 13 | 58 | /school/admissions, /school/students, /school/academics/*, /school/attendance, /school/homework, /school/grades | Partielle |
| FIN | 7 | 31 | /school/finance/* | Partielle |
| COM | 7 | 29 | /portal/*, /school/communication | Partielle |
| LOG | 7 | 30 | /school/logistics/canteen, /school/logistics/transport, /school/logistics/library | Partielle |
| HR | 4 | 16 | (aucune route dédiée détectée) | Faible |
| PIL | 4 | 17 | /school/academics/rollover | Faible |
| DOC | 4 | 17 | /school/logistics/library (Massar) | Faible |
| SEC | 4 | 18 | /school/governance/roles, /school/governance/memberships, /school/governance/approvals | Partielle |

## Modules commerciaux (14)
M01-M14 tous référencés dans le catalogue et dans les migrations SQL (saas workflow, M01/M02 obligatoires).

## Sous-modules par statut d'implémentation
Le catalogue définit 3 statuts : `implemented`, `partial`, `planned`.
- Nombre de sous-modules `implemented` : majorité des sous-modules GOV, PED de base, FIN, COM portails, LOG canteen/transport/library
- Nombre de sous-modules `partial` : significatif (ex: GOV-EST-02, GOV-APR-04, FIN-FEE-04, etc.)
- Nombre de sous-modules `planned` : significatif (ex: PED-CUR-01, PED-TIM-05, PED-EXM-02 à 05, PED-LMS-01, FIN-PAY-03, etc.)

## Écarts identifiés
- HR (4 modules, 16 sous-modules) : aucune route dédiée implémentée
- PIL (4 modules, 17 sous-modules) : couverture très limitée
- DOC (4 modules, 17 sous-modules) : couverture très limitée (sauf bibliothèque)
- Plusieurs sous-modules marqués `planned` sans implémentation

## Conclusion
Le référentiel fonctionnel (9 pôles / 56 modules / 244 sous-modules / 14 switches) est entièrement défini dans `@sms-pro/types`. L'implémentation couvre les domaines cœur (élèves, admissions, notes, présences, finances, portails) mais laisse plusieurs domaines secondaires (RH, pilotage, documents) à couvrir. Aucun écart n'a été comblé par invention de fonctionnalités non spécifiées.
