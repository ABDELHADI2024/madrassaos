# Mission 6 — Couverture fonctionnelle réelle

## Méthode
Comparaison entre le catalogue TypeScript (`packages/types/src/catalog.ts`) et les routes Next.js réellement implémentées dans `apps/web/src/app/`.

## Référentiel canonique
- **9 pôles** : GOV, PED, FIN, COM, LOG, HR, PIL, DOC, SEC
- **56 modules** : GOV(6) + PED(13) + FIN(7) + COM(7) + LOG(7) + HR(4) + PIL(4) + DOC(4) + SEC(4)
- **244 sous-modules** avec statut `implemented` / `partial` / `planned`
- **14 switches** M01-M14

## Routes réelles implémentées : 54
Routes avec `page.tsx` dans `apps/web/src/app/` :

| Domaine | Routes |
|---------|--------|
| Auth | /auth/login, /auth/continue, /auth/accept-invitation, /auth/owner-invitation |
| Groupe | /group |
| Platform | /platform |
| Portail | /portal/parent, /portal/student, /portal/teacher |
| École (dashboard) | /school/dashboard |
| Admissions | /school/admissions |
| Académique | /school/academics/classes, /school/academics/competencies, /school/academics/evaluations, /school/academics/subjects, /school/academics/timetable, /school/academics/years |
| Présences | /school/attendance |
| Catalogue | /school/catalog |
| Communication | /school/communication/messages, /school/communication/notifications, /school/communication/tasks, /school/communication |
| Discipline | /school/discipline |
| Documents | /school/documents |
| Finance | /school/finance/cash, /school/finance/expenses, /school/finance/fees, /school/finance/invoices, /school/finance/payments, /school/finance |
| Gouvernance | /school/governance/approvals, /school/governance/delegations, /school/governance/memberships, /school/governance/roles, /school/governance |
| Grades | /school/grades |
| Devoirs | /school/homework |
| RH | /school/hr/employees, /school/hr/leaves, /school/hr |
| Logistique | /school/logistics/activities, /school/logistics/canteen, /school/logistics/library, /school/logistics/transport, /school/logistics |
| Massar | /school/massar |
| Paramètres | /school/settings/branding |
| Espace de travail | /school/workspace |
| Rentrée | /school/year-transition |

## Couverture par pôle (réelle vs catalogue)

| Pôle | Modules catalogue | Routes réelles | Couverture | Lacunes principales |
|------|-------------------|----------------|------------|---------------------|
| GOV | 6 / 26 SM | /group, /school/governance/*, /school/settings/branding | Partielle | Pas de /school/governance/org (organigramme) |
| PED | 13 / 58 SM | /school/admissions, /school/students, /school/academics/*, /school/attendance, /school/homework, /school/grades | Partielle | Pas de /school/academics/programs, /school/academics/exams |
| FIN | 7 / 31 SM | /school/finance/* | Partielle | Pas de /school/finance/accounting, /school/finance/budgets |
| COM | 7 / 29 SM | /portal/*, /school/communication | Partielle | — |
| LOG | 7 / 30 SM | /school/logistics/canteen, /school/logistics/transport, /school/logistics/library, /school/logistics/activities | Partielle | Pas de routes dédiées pour infirmerie, inventaire, locaux |
| HR | 4 / 16 SM | /school/hr/employees, /school/hr/leaves, /school/hr | Faible | Pas de routes pour paie, développement RH |
| PIL | 4 / 17 SM | /school/year-transition | Faible | Pas de routes pour tableaux de bord, rapports, objectifs, risques |
| DOC | 4 / 17 SM | /school/logistics/library (Massar) | Faible | Pas de routes pour DMS, connecteurs API, import/migration |
| SEC | 4 / 18 SM | /school/governance/roles, /school/governance/memberships, /school/governance/approvals | Partielle | — |

## Sous-modules par statut (catalogue)
- `implemented` : majorité des sous-modules GOV, PED de base, FIN, COM portails, LOG canteen/transport/library
- `partial` : significatif (ex: GOV-EST-02, GOV-APR-04, FIN-FEE-04)
- `planned` : significatif (ex: PED-CUR-01, PED-TIM-05, PED-EXM-02 à 05, PED-LMS-01, FIN-PAY-03)

## Écarts identifiés
- **HR** : 4 modules, 16 sous-modules — couverture très faible (2 routes sur plusieurs attendues)
- **PIL** : 4 modules, 17 sous-modules — couverture très faible (1 route)
- **DOC** : 4 modules, 17 sous-modules — couverture très faible (sauf bibliothèque via logistique)
- Plusieurs sous-modules marqués `planned` sans implémentation

## Verdict
⚠️ PARTIAL — Le catalogue est complet (9 pôles/56 modules/244 sous-modules/14 switches) mais l'implémentation couvre principalement les domaines cœur (élèves, admissions, notes, présences, finances, portails). Les domaines secondaires (RH, pilotage, documents) sont sous-couverts. Aucun écart n'a été comblé par invention de fonctionnalités non spécifiées.
