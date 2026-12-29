# Comptes de démonstration locale

Ces comptes servent uniquement à la recette **locale** du socle HTML. Ils sont fictifs, hors production, et ne doivent jamais être créés sur un projet distant.

Les mots de passe ne sont **pas** dans Git. Ils existent seulement :
- dans `apps/html/demo-passwords.local.env` (ignoré par Git) ;
- dans `apps/html/demo-test-notes.local.md` (ignoré par Git).

Création : stack Supabase locale, puis `pnpm --filter @sms-pro/html seed:demo`.

## Codes `school_roles` seedés (19 codes établissement)

| Code | E-mail | Atterrissage attendu |
|---|---|---|
| `owner` | `demo.ecole-a.owner@sms-html.local` | `school.html` titre propriétaire ; membership `owner` lu |
| `director` | `demo.ecole-a.direction@sms-html.local` | `school.html` titre direction ; notes `school-grades.html` ; absences `school-attendance.html` ; délégations `school-delegations.html` ; finance `school-finance.html` |
| `pedagogic_director` | `demo.ecole-a.pedago@sms-html.local` | `school-pedagogy.html` ; classes, évaluations et notes lues sous RLS |
| `school_admin` | `demo.ecole-a.admin@sms-html.local` | `school.html` titre administration ; membership `school_admin` lu |
| `secretary` | `demo.ecole-a.secretaire@sms-html.local` | `school-secretariat.html` ; `admissions` / `enrollments` tentés ; écriture notes refusée par RLS |
| `finance` | `demo.ecole-a.finance@sms-html.local` | `school-finance.html` ; écriture `attendance_records` refusée par RLS |
| `admissions` | `demo.ecole-a.admissions@sms-html.local` | `school-admissions.html` ; `admissions` / `enrollments` tentés sous RLS |
| `hr` | `demo.ecole-a.rh@sms-html.local` | `school-hr.html` ; `hr_employees` / `hr_leaves` / `hr_contracts` si présentes |
| `communication` | `demo.ecole-a.communication@sms-html.local` | `school-communication.html` ; `announcements` / `messages` si présentes |
| `surveillant_general` | `demo.ecole-a.surveillant.general@sms-html.local` | `school-surveillance.html` ; absences et justificatifs si la RLS le permet |
| `surveillant` | `demo.ecole-a.surveillant@sms-html.local` | `school-surveillance.html` ; absences si la RLS le permet |
| `staff` | `demo.ecole-a.staff@sms-html.local` | `school-staff.html` ; absences tentées sous RLS |
| `transport_manager` | `demo.ecole-a.transport@sms-html.local` | `school-transport.html` ; `transport_routes` / `transport_enrollments` si présentes |
| `canteen_manager` | `demo.ecole-a.cantine@sms-html.local` | `school-canteen.html` ; `canteen_menus` / `canteen_reservations` si présentes |
| `librarian` | `demo.ecole-a.bibliotheque@sms-html.local` | `school-library.html` ; `library_books` / `library_loans` si présentes |
| `nurse` | `demo.ecole-a.infirmerie@sms-html.local` | `school-nurse.html` ; `logistics_infirmary` si présente |
| `teacher` | `demo.ecole-a.enseignant@sms-html.local` | `family.html` puis `teacher.html` ; saisie d’évaluation, de note et d’absence |
| `parent` | `demo.ecole-a.parent@sms-html.local` | `family.html` puis `parent.html` ; absences, factures et paiements limités par la RLS ; aucune écriture finance |
| `student` | `demo.ecole-a.eleve@sms-html.local` | `family.html` puis `student.html` ; factures et paiements de sa fiche si la RLS le permet |

## Codes groupe seedés (7)

| Code | E-mail | Atterrissage attendu |
|---|---|---|
| `group_owner` | `demo.group.owner@sms-html.local` | `group.html` ; écoles de `DEMO-HTML-GRP` seulement |
| `group_director` | `demo.group.director@sms-html.local` | `group.html` ; membership `group_director` lu |
| `group_pedagogy` | `demo.group.pedagogy@sms-html.local` | `group.html` ; membership `group_pedagogy` lu |
| `group_finance` | `demo.group.finance@sms-html.local` | `group.html` ; membership `group_finance` lu |
| `group_administration` | `demo.group.admin@sms-html.local` | `group.html` ; membership `group_administration` lu |
| `group_auditor` | `demo.group.auditor@sms-html.local` | `group.html` ; membership `group_auditor` lu |
| `group_secretary` | `demo.group.secretary@sms-html.local` | `group.html` ; membership `group_secretary` lu |

## Autres comptes déjà livrés

| Usage | E-mail | Atterrissage attendu |
|---|---|---|
| Plateforme | `demo.platform@sms-html.local` | `platform.html` ; écoles et groupe lus en base |
| Cumul enseignant + parent, école A | `demo.ecole-a.cumul@sms-html.local` | `family.html`, rôles `parent` et `teacher` |
| Direction école B | `demo.ecole-b.direction@sms-html.local` | `school.html` |
| Parent école B | `demo.ecole-b.parent@sms-html.local` | `family.html` puis `parent.html` |
| Élève école B | `demo.ecole-b.eleve@sms-html.local` | `family.html` puis `student.html` |
| Enseignant école B | `demo.ecole-b.enseignant@sms-html.local` | `family.html` puis `teacher.html` |
| Compte sans appartenance | `demo.sans-appartenance@sms-html.local` | `denied.html` |

Les 27 codes documentaires ont chacun un compte local. Cela ne livre pas les 244 sous-modules. MFA AAL2 n’est pas exercée.

Écoles de démo : `DEMO-HTML-A` et `DEMO-HTML-B` dans le groupe `DEMO-HTML-GRP` ; `DEMO-HTML-C` hors groupe.

Jeu local seedé (hors Git pour les secrets) :
- École A : classes `DEMO-A-6A` (enseignant A et cumul) et `DEMO-A-6B` (non affectée à ces enseignants) ; élèves `DEMO-A-001` Amina (6A, fiche `demo.ecole-a.eleve`, parent A, lien cumul) et `DEMO-A-002` Yanis (6B, parent A) ; évaluations `DEMO-EVAL-SEED-A`, `DEMO-EVAL-SEED-A-ABS`, `DEMO-EVAL-SEED-A-6B` ; matière `DEMO-MATH` ; créneau mardi 08:00–09:00 pour `DEMO-A-6A` ; tarif `DEMO-FEE-SEED-A`.
- École B : classe `DEMO-B-6A` ; élève `DEMO-B-001` Lina (fiche `demo.ecole-b.eleve`, parent B) ; tarif `DEMO-FEE-SEED-B`.
- École C : hors groupe, sans classe seedée ; sert à prouver qu’un compte groupe ne la voit pas.
