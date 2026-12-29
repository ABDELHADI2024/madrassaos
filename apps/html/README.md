# Socle HTML SMS PRO (`apps/html`)

Surface HTML séparée de `apps/web` (Next.js) et de `sms-pro-html/` (prototype existant). Ces deux dossiers sont conservés.

État réel de ce lot : connexion locale, atterrissage par rôles seedés, cumul de deux rôles, refus sans appartenance, liste `students` isolée par école, création d’un élève, espace enseignant (classes affectées et élèves), espace parent (enfants liés, factures et paiements de la fiche si la RLS le permet), espace élève (fiche personnelle, factures et paiements de la fiche si la RLS le permet), liste et création de classes pour la direction, espace plateforme lisant `schools` / `school_groups` / `saas_*` et créant une école locale via `saas_create_school` si la RPC l’autorise, espace groupe lisant les écoles de `DEMO-HTML-GRP`, saisie d’évaluation dans `evaluations`, saisie de notes dans `grade_entries`, lecture et création de délégations dans `delegations`, saisie d’absence dans `attendance_records`, finance scolaire lisant `school_fee_schedules` / `school_invoices` / `school_payments`, espaces distincts surveillance, admissions, secrétariat, infirmerie, bibliothèque, cantine, transport, RH, communication, personnel et direction pédagogique lorsque les tables live existent, et hub `school-circuits.html` qui sonde les 20 circuits métier. Une table ou une RPC absente est marquée ABSENTE. Un circuit n’est FONCTIONNEL qu’après une écriture réelle relue. Une page d’espace de rôle s’ouvre seulement pour le rôle de cet espace, ou `director` / `owner` / `school_admin` / super admin. Les autorisations parentales s’écrivent depuis l’espace parent ; les demandes de documents depuis l’espace élève, car la RLS live refuse ces inserts à la direction. Ce n’est pas le produit entier et ce n’est pas la livraison des 244 sous-modules.

## Lancement local

Prérequis : Node 22, pnpm, stack **Supabase locale** sur `http://127.0.0.1:54321`. Aucun projet distant.

Le schéma Next.js local se charge hors `supabase start` naïf : Postgres 17, restore `supabase/live-baseline/restore-dev-v2.sql`, puis rejeu fichier par fichier de chaque migration dont le nom est antérieur ou égal à `20261229190000_html_delegation_delegate_accept.sql`. Recette : `bash apps/html/scripts/load-local-schema.sh`. Les 52 fichiers de `verified-post-checkpoint.txt` seuls sautent des migrations canoniques antérieures au dernier fichier du checkpoint, dont `20261207000001_lot03_rbac_roles_delegations.sql` (`has_permission(uuid, text)`) et `20261202181413_harden_admission_attendance_rpcs.sql` (`sms_review_attendance_justification`). Un fichier hors checkpoint déjà présent dans le restore peut échouer (`already exists`) ; l’échec est enregistré. Preuve attendue : `memberships`, `school_roles`, `schools.enabled_modules`, `has_permission(uuid, text)`, `sms_review_attendance_justification(uuid, uuid, uuid, text)`. La migration `20261229160000` qualifie `public.user_profiles` dans `is_school_member`. La migration `20261229170000` fait de même pour `is_school_admin` et `is_staff_member`, pour qu’un refus d’écriture remonte en RLS et non en `42P01`. La migration `20261229180000` coupe la récursion `announcements` / `announcement_targets` (`42P17`) sans élargir les écritures. La migration `20261229190000` autorise le délégataire nommé à accepter une délégation `pending` seulement s’il détient déjà chaque permission ; sinon le refus est explicite. Elle élargit le `WITH CHECK` de `v3_delegations_access` au seul délégataire nommé, sans ouvrir l’UPDATE à tout membre. Une permission nouvelle n’est toujours pas conférée par cette acceptation.

```bash
# à la racine du dépôt
pnpm install
cp apps/html/config.example.js apps/html/config.local.js
# renseigner uniquement la clé anon locale (`supabase status`), jamais une clé distante
pnpm --filter @sms-pro/html seed:demo
pnpm --filter @sms-pro/html dev
```

Ouvrir `http://127.0.0.1:4173/login.html`.

`config.local.js`, `demo-passwords.local.env`, `family-passwords.local.env` et `demo-test-notes.local.md` ne sont pas versionnés. Sans config, sans stack locale, ou avec des identifiants invalides, l’écran affiche l’erreur réelle. Aucun succès n’est simulé.

## Seed démo local

Le seed est local, fictif, hors production. E-mails : [DEMO-COMPTES.md](./DEMO-COMPTES.md). Les mots de passe restent uniquement dans les fichiers locaux ignorés par Git.

Le seed crée trois écoles (`DEMO-HTML-A`, `DEMO-HTML-B` dans le groupe `DEMO-HTML-GRP`, `DEMO-HTML-C` hors groupe), un compte plateforme, les 19 codes établissement, les 7 codes groupe, un cumul enseignant+parent, et un compte sans appartenance.

Il pose aussi, pour les écoles A et B, une année `2026-2027`, des classes, des inscriptions, les affectations `memberships.assigned_class_ids` / `classes.homeroom_teacher_id`, les liens parent (`students.parent_user_id` et `guardian_relationships` pour le cumul) et la fiche élève (`students.user_id`). Les rattachements `group_school_links` actifs concernent seulement A et B. Des évaluations `DEMO-EVAL-SEED-*` existent pour la saisie de notes. Aucune note n’est pré-écrite. Une matière `DEMO-MATH` et un créneau mardi `DEMO-A-6A` existent pour la saisie d’absence. Aucune absence n’est pré-écrite. Des tarifs `DEMO-FEE-SEED-A` et `DEMO-FEE-SEED-B` existent dans `school_fee_schedules`. Aucune facture scolaire ni aucun paiement scolaire n’est pré-écrit.

Les écoles sont créées `draft` puis passées en `trial` après plan d’essai, abonnement, facture à 0 et ouverture approuvée, pour respecter les gardes d’activation et d’ouverture.

Le seed est idempotent : une seconde exécution ne duplique pas les écoles, rôles, memberships ni évaluations seedées.

## Contrat de données

Schéma cible : migrations Next.js sous `supabase/migrations/`.

| Besoin | Source |
|---|---|
| Session | Supabase Auth local |
| Super Admin | RPC `is_platform_admin` |
| Rôles école cumulés | `memberships` + `school_roles` (`code`, `origin`, `route`) |
| Rôles groupe | `group_memberships`, `school_groups`, `group_school_links` |
| Écoles du groupe | RPC `get_group_consolidated_kpis` (lecture `schools` par `group_id` si la RLS l’autorise) |
| Console plateforme | `schools`, `school_groups`, `saas_plans`, `saas_subscriptions`, `saas_invoices` |
| Modules école | `schools.enabled_modules` (M01–M14) |
| Délégations | table `delegations` (liste + création direction sous RLS ; acceptation délégataire via `html_accept_delegation` si la permission est déjà détenue) |
| Absences | table `attendance_records` (+ `timetable_slots` si le créneau est exigé) |
| Élèves | table `students` (lecture + création sous RLS) |
| Classes | table `classes` + `academic_years` (liste + création direction sous RLS) |
| Vie scolaire minimale | table `evaluations` (saisie direction et enseignant, refus RLS pour un rôle non autorisé) |
| Notes | table `grade_entries` (équivalent réel de `grades` : `special_status`, 0 distinct d’absent/dispensé). `grades` n’a pas de GRANT INSERT authentifié. |
| Finance scolaire | `school_fee_schedules` (lecture + insert sous RLS), `school_invoices` et `school_payments` (lecture RLS). L’insert direct facture/paiement n’a pas de policy live : l’écriture passe par `sms_create_school_invoice` et `sms_record_school_payment`, puis relecture. Distinct de `saas_*`. Parent et élève lisent seulement leur fiche. |
| Espaces métier | Surveillance : `attendance_records` (+ justificatifs pour le surveillant général). Admissions / secrétariat : `admissions`, `enrollments`, `student_enrollments`. Infirmerie : `logistics_infirmary`. Bibliothèque : `library_books`, `library_loans`. Cantine : `canteen_menus`, `canteen_reservations`. Transport : `transport_routes`, `transport_enrollments`. RH : `hr_employees`, `hr_leaves`, `hr_contracts`. Communication : `announcements`, `messages`. Si une table manque après restore, l’écran écrit ABSENTE. Une page d’espace de rôle s’ouvre seulement pour le rôle de cet espace, ou direction / propriétaire / school_admin / super admin. |
| Circuits métier | Hub `school-circuits.html` : 20 codes canoniques. Chaque table et RPC est sondée. ABSENTE si manquante. FONCTIONNEL seulement après écriture relue, sans déclarer le circuit canonique terminé. Facturation : insert direct puis RPC facture et paiement. Dépenses : insert direct refusé, puis `sms_create_school_expense` et `sms_approve_school_expense`. Bulletins : génération `sms_generate_report_card_snapshot` puis `sms_publish_report_card_snapshot(p_school_id, p_snapshot_id, p_actor)`, sans bulletin certifié. Admission : `reviewing` puis `accepted` puis `sms_convert_admission`. Création école : `saas_create_school` locale pour le super admin, avec `p_country_code=MA` parce que `schools.country_code` est NOT NULL. Autorisations : `parent_authorizations` depuis `parent.html`. Documents : `student_requests` depuis `student.html`. |
| Affectations enseignant | `memberships.assigned_class_ids`, `classes.homeroom_teacher_id`, `enrollments` |
| Liens parent | `students.parent_user_id`, `guardian_relationships`, `student_guardians` |
| Fiche élève | `students.user_id` |
| Catalogue | `packages/types/src/catalog.ts` (9 pôles, 56 modules, 244 sous-modules, M01–M14). Écrans live déjà ouverts : PED-CUR, PED-EXM, PED-HOM, GOV-TSK, PED-TIM, PED-CMP, PED-DIS, COM-MSG, COM-NTF. Écrans de ce lot, sans déclarer les 56 modules livrés : PED-LMS `homework_submissions`, PED-ORI, COM-CAL, COM-SRV, LOG-ACT `logistics_activities`, LOG-AST `logistics_inventory`, LOG-FAC `logistics_facilities` / `rooms`, HR-WRK `hr_leaves`, FIN-FEE `school_fee_schedules`, FIN-DUN `school_invoices`, DOC-DMS `school_documents`, DOC-MSS export 7 colonnes et `massar_import_batches`. Une table absente s’affiche ABSENTE. L’espace enseignant affiche le libellé Enseignant. |
| 27 rôles | liste documentaire `docs/arch-027/02-MATRICE-27-ROLES.md` |

Le trigger actuel `tg_seed_default_school_roles` pose 8 codes. Le seed local ajoute les autres codes établissement acceptés par `school_roles` (contrainte unique `(school_id, code)`, pas de CHECK fermé sur le code) et les 7 codes groupe acceptés par `group_memberships.role_code`. Chaque code des 27 rôles a un compte local, un atterrissage et une lecture de membership. Cela ne livre pas les écrans métier des 244 sous-modules. L’enrôlement TOTP n’est activé que sur le conteneur Auth local. Un refus `mfa_totp_enroll_not_enabled` reste un refus réel. AAL2 n’est déclaré qu’après relecture de `getAuthenticatorAssuranceLevel`.

Tables à ne pas utiliser : `organizations`, `school_memberships`, `active_modules`, `gov_delegations`, `is_super_admin`.

Sans session : retour `login.html`. Session sans appartenance : `denied.html`. Un compte école qui ouvre `platform.html` est renvoyé vers `denied.html`.

Le cumul enseignant + parent atterrit sur `family.html` et ouvre `teacher.html` et `parent.html` avec le même compte.

La création d’élève, de classe, d’évaluation, de note, d’absence, de délégation et de tarif scolaire passe par l’insert authentifié. La facture et le paiement scolaires passent par les RPC live lorsque l’insert direct est refusé. Un refus RLS ou RPC est affiché tel quel. Aucun filtre JavaScript ne remplace la RLS.

C05 : le code de calcul existe dans `packages/domain`. L’écran notes affiche `0` comme note numérique et `absent` / `dispensé` comme statuts distincts. Aucun bulletin certifié n’est produit.

## Limites RLS connues

- Lecture `classes` encore ouverte aux membres de l’école. L’écran enseignant filtre les classes affectées. Ce filtre JavaScript n’est pas une RLS.
- Lecture `schools` non ouverte au mandat groupe (`v3_schools_owner_or_member_select`). L’espace groupe liste les écoles via `get_group_consolidated_kpis` et `group_school_links`.
- Lecture `evaluations` ouverte aux membres de l’école (`v4_eval_read`). L’écriture est refusée au secrétariat et au parent.
- Lecture `school_roles` ouverte aux membres de l’école : un compte seedé voit les 19 codes, tout en n’ayant que son membership.
- Lecture `grade_entries` : `v3_grade_entries_read` n’inclut pas `secretary`. Le secrétariat ne voit aucune note, et l’insert est refusé.
- Délégations : la policy live `delegations_guard_insert` (correctif CTO 04 présent dans le restore) exige que chaque permission déléguée soit un rôle ou une permission détenue par le délégant. La direction peut déléguer `students.read` et `role:director`. `role:secretary` est refusé à la direction. La migration LOT-03 qui assouplit ce garde n’est pas dans `verified-post-checkpoint.txt`. Le schéma n’a pas de statut `accepted`. Le délégataire nommé passe `pending` → `active` seulement s’il détient déjà chaque permission ; `role:director` vers le secrétaire est refusé explicitement et le statut relu reste `pending`.
- Absences : `finance` n’est pas un rôle d’écriture `attendance_records` ; l’insert est refusé `42501`. La lecture finance retourne 0 ligne. Le parent ne voit que les lignes autorisées par `is_parent_of_student`. Le trigger `sms_guard_attendance_scope` n’est pas présent après restore + rejeu local ; le seed pose quand même un créneau mardi.
- Parent et élève ne lisent une note que si l’évaluation est `published` ou `locked` (`v4_grade_entries_read_scope` LOT-10). Les évaluations de ce lot restent `draft`.
- Finance scolaire : `school_invoices_select_scoped` et `school_payments_select_scoped` autorisent `owner`, `director`, `finance`, `school_admin`, plus parent/élève sur leur propre fiche. Le secrétariat lit les tarifs (`school_fee_schedules_select_scoped`) et ne lit ni facture ni paiement. L’insert direct `school_invoices` / `school_payments` n’a pas de policy d’écriture. `school_fee_schedules_write_scoped` refuse le secrétariat.
- MFA AAL2 : activation TOTP uniquement dans le runtime Auth local. La config distante n’est pas modifiée.

## Écart avec le HTML existant

| Surface | État |
|---|---|
| `sms-pro-html/` sur `main` | Prototype. `login.html` n’authentifie pas. `config.js` pointe un projet distant. Pages de rôles surtout maquettes. |
| `sms-pro-html/v01.2` (hors `main`) | Auth réelle, autre schéma (`organizations`, `school_memberships`, catalogue 29 codes). Non copié ici. |
| `apps/html` | Socle local, schéma Next.js, seed démo local, config et mots de passe non versionnés. |

## Tests

```bash
pnpm --filter @sms-pro/html test
pnpm --filter @sms-pro/html test:local
```

Les tests unitaires couvrent le cumul de rôles, la garde d’URL locale, les droits students/classes/évaluations/notes/délégations/finance scolaire, C05 (`0` distinct d’absent), le catalogue des 20 circuits, le refus d’ouverture d’un espace de rôle, et le contrat de fichiers.

`pnpm test` à la racine exécute `@sms-pro/html test`. La CI GitHub n’a pas de Supabase local : si `http://127.0.0.1:54321` est absent, l’intégration n’est pas exécutée et n’est pas déclarée verte. Les tests unitaires restent exigés.

La recette locale utilise `test:local` (`SMS_HTML_REQUIRE_INTEGRATION=1`). Si la stack manque, la commande échoue. Aucun skip n’est accepté. Si la stack est joignable, config, seed et mots de passe locaux sont exigés. Un CRUD n’est déclaré réussi qu’après insert et relecture réels.
