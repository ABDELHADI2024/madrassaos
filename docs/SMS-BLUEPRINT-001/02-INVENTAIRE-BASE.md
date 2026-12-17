# Inventaire de départ — non exhaustif pour HEAD actuel
## Rôles
| ID | Code | Espace observé | Blueprint |
|---|---|---|---|
| 01 | super_admin | Super Admin | A SPECIFIER |
| 02 | group_owner | Groupe | A SPECIFIER |
| 03 | group_director | Groupe | A SPECIFIER |
| 04 | group_pedagogy | Groupe | A SPECIFIER |
| 05 | group_finance | Groupe | A SPECIFIER |
| 06 | group_administration | Groupe | A SPECIFIER |
| 07 | group_auditor | Groupe | A SPECIFIER |
| 08 | group_secretary | Groupe | A SPECIFIER |
| 09 | owner | Établissement | A SPECIFIER |
| 10 | director | Établissement | A SPECIFIER |
| 11 | pedagogic_director | Établissement | A SPECIFIER |
| 12 | finance | Établissement | A SPECIFIER |
| 13 | school_admin | Établissement | A SPECIFIER |
| 14 | secretary | Établissement | A SPECIFIER |
| 15 | admissions | Établissement | A SPECIFIER |
| 16 | hr | Établissement | A SPECIFIER |
| 17 | communication | Établissement | A SPECIFIER |
| 18 | surveillant_general | Établissement | A SPECIFIER |
| 19 | surveillant | Établissement | A SPECIFIER |
| 20 | teacher | Portail enseignant | A SPECIFIER |
| 21 | staff | Établissement | A SPECIFIER |
| 22 | transport_manager | Établissement | A SPECIFIER |
| 23 | canteen_manager | Établissement | A SPECIFIER |
| 24 | librarian | Établissement | A SPECIFIER |
| 25 | nurse | Établissement | A SPECIFIER |
| 26 | parent | Portail parent | A SPECIFIER |
| 27 | student | Portail élève | A SPECIFIER |

## Routes historiques à réconcilier
# 03 — Inventaire des pages et routes (réel code, HEAD f082c02)

Total : **92 routes** `page.tsx` sous `apps/web/src/app`. Généré depuis l'arborescence réelle.

| # | Route | Espace |
|---|-------|--------| 1 | `/` | Public |
| 2 | `/auth/accept-invitation` | Auth |
| 3 | `/auth/continue` | Auth |
| 4 | `/auth/login` | Auth |
| 5 | `/auth/owner-invitation` | Auth |
| 6 | `/auth/set-password` | Auth |
| 7 | `/group` | Groupe |
| 8 | `/group/admissions` | Groupe |
| 9 | `/group/communication` | Groupe |
| 10 | `/group/finance` | Groupe |
| 11 | `/group/hr` | Groupe |
| 12 | `/group/pedagogy` | Groupe |
| 13 | `/group/policies` | Groupe |
| 14 | `/platform` | Super Admin |
| 15 | `/platform/schools` | Super Admin |
| 16 | `/portal/parent` | Portail parent |
| 17 | `/portal/parent/bulletins` | Portail parent |
| 18 | `/portal/parent/cantine` | Portail parent |
| 19 | `/portal/parent/transport` | Portail parent |
| 20 | `/portal/student` | Portail élève |
| 21 | `/portal/student/library` | Portail élève |
| 22 | `/portal/student/timetable` | Portail élève |
| 23 | `/portal/teacher` | Portail enseignant |
| 24 | `/portal/teacher/agenda` | Portail enseignant |
| 25 | `/portal/teacher/attendance` | Portail enseignant |
| 26 | `/portal/teacher/grades` | Portail enseignant |
| 27 | `/portal/teacher/homework` | Portail enseignant |
| 28 | `/portal/teacher/messages` | Portail enseignant |
| 29 | `/portal/teacher/resources` | Portail enseignant |
| 30 | `/school` | Établissement |
| 31 | `/school/academics` | Établissement |
| 32 | `/school/academics/classes` | Établissement |
| 33 | `/school/academics/competencies` | Établissement |
| 34 | `/school/academics/evaluations` | Établissement |
| 35 | `/school/academics/exams` | Établissement |
| 36 | `/school/academics/programs` | Établissement |
| 37 | `/school/academics/subjects` | Établissement |
| 38 | `/school/academics/timetable` | Établissement |
| 39 | `/school/academics/years` | Établissement |
| 40 | `/school/admissions` | Établissement |
| 41 | `/school/admissions/enrollments` | Établissement |
| 42 | `/school/attendance` | Établissement |
| 43 | `/school/catalog` | Établissement |
| 44 | `/school/communication` | Établissement |
| 45 | `/school/communication/messages` | Établissement |
| 46 | `/school/communication/notifications` | Établissement |
| 47 | `/school/communication/tasks` | Établissement |
| 48 | `/school/dashboard` | Établissement |
| 49 | `/school/discipline` | Établissement |
| 50 | `/school/documents` | Établissement |
| 51 | `/school/finance` | Établissement |
| 52 | `/school/finance/accounting` | Établissement |
| 53 | `/school/finance/budgets` | Établissement |
| 54 | `/school/finance/cash` | Établissement |
| 55 | `/school/finance/expenses` | Établissement |
| 56 | `/school/finance/fees` | Établissement |
| 57 | `/school/finance/invoices` | Établissement |
| 58 | `/school/finance/payments` | Établissement |
| 59 | `/school/governance` | Établissement |
| 60 | `/school/governance/approvals` | Établissement |
| 61 | `/school/governance/audit` | Établissement |
| 62 | `/school/governance/delegations` | Établissement |
| 63 | `/school/governance/features` | Établissement |
| 64 | `/school/governance/memberships` | Établissement |
| 65 | `/school/governance/org` | Établissement |
| 66 | `/school/governance/permissions` | Établissement |
| 67 | `/school/governance/privacy` | Établissement |
| 68 | `/school/governance/roles` | Établissement |
| 69 | `/school/governance/security` | Établissement |
| 70 | `/school/governance/workflows` | Établissement |
| 71 | `/school/grades` | Établissement |
| 72 | `/school/homework` | Établissement |
| 73 | `/school/hr` | Établissement |
| 74 | `/school/hr/career` | Établissement |
| 75 | `/school/hr/employees` | Établissement |
| 76 | `/school/hr/leaves` | Établissement |
| 77 | `/school/hr/payroll` | Établissement |
| 78 | `/school/hr/qualifications` | Établissement |
| 79 | `/school/hr/recruitment` | Établissement |
| 80 | `/school/logistics` | Établissement |
| 81 | `/school/logistics/activities` | Établissement |
| 82 | `/school/logistics/canteen` | Établissement |
| 83 | `/school/logistics/facilities` | Établissement |
| 84 | `/school/logistics/infirmary` | Établissement |
| 85 | `/school/logistics/library` | Établissement |
| 86 | `/school/logistics/transport` | Établissement |
| 87 | `/school/massar` | Établissement |
| 88 | `/school/settings/branding` | Établissement |
| 89 | `/school/students` | Établissement |
| 90 | `/school/tasks` | Établissement |
| 91 | `/school/workspace` | Établissement |
| 92 | `/school/year-transition` | Établissement |
