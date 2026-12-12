# Lots 3+5+6 — Données scolaires semées et autopsie des portails (preuves réelles)

## Semence réalisée (École Démonstration uniquement, Supabase DEV)
Année créée **via l'UI** (`/school/academics/years`, `saved=1`) puis activations/insertions SQL DEV
(chaîne minimale cohérente) : année 2026-2027 ACTIVE → classe « 6ème A » (+ homeroom/main teacher)
→ matières Mathématiques (coef 3) / Français (coef 2) → enregistrements `teachers` + `class_subjects`
+ `class_subject_coefficients` + `memberships.assigned_class_ids/assigned_subject_ids` du compte enseignant
→ salle « Salle 12 » + 2 créneaux lundi 08:00-09:00 / 09:00-10:00 → élève « Yasmine Alami »
(`students.user_id` = compte student, `parent_user_id` = compte parent) → `guardians` (user_id parent)
+ `student_guardians` (primary/financial) → `enrollments` enrolled → assiduité absent du 2026-12-14
(slot-bound, garde `sms_guard_attendance_scope`) → devoir publié Mathématiques → évaluation
« Contrôle continu 1 » **published** + note numérique 16,5 → tarif 6ème + facture FAC-2026-001 payée
4 000 MAD + paiement transfer → autorisation parentale en attente → message enseignant→parent.
Aucune autre école touchée (3 écoles préexistantes inchangées).

## Portail Élève — `/portal/student` (réel, capture LOT5-student-seeded.png)
✅ H1 « Yasmine Alami », matricule EL-2026-001 (dossier lié confirmé).
- Devoirs publiés (1) : « Exercices fractions » + formulaire de rendu (textarea + « Rendre le devoir »).
- Mon Assiduité (1) : 2026-12-14 absent.
- Mes Demandes : formulaire complet (type/objet/précisions + « Envoyer la demande »).
- Lien « Mon emploi du temps → » vers `/portal/student/timetable`.
- ❌ **PORT-002** : « Résultats publiés (0) » alors qu'une évaluation published + note 16,5 existent en base
  (`canStudentViewGrade('published')=true` prouvé par test domaine). Cause probable : jointure/RLS
  `evaluations!inner` côté portail (données null silencieuses).
- Navigation app-shell : 2 liens seulement (Portails→Élève, Paramètres→Branding) — **confirmé non
  bloquant** : le contenu fonctionnel est dans la page unique, pas dans le menu.

## Portail Parent — `/portal/parent` (réel, capture LOT5-parent-seeded.png)
✅ H1 « Suivi de Yasmine Alami », sélecteur enfant actif École Démonstration (lien `guardians.user_id` confirmé).
- KPI finance : Net facturé 4 000,00 MAD / Total réglé 4 000,00 MAD / Reste 0,00 MAD ✅ circulation facture→paiement visible.
- Devoirs publiés (1) ✅, Emploi du temps (2) lundi 08-09 Maths + 09-10 Français, Salle 12 ✅.
- Assiduité : absent 2026-12-14 + formulaire justificatif (select absence, motif, fichier, « Soumettre ») ✅.
- Factures (1) FAC-2026-001 paid + Paiements & Reçus (1) transfer ✅.
- Autorisations + messagerie : formulaires présents (code) ; liste autorisations non relue en crawl tronqué.
- ❌ PORT-002 : « Résultats publiés (0) » malgré note publiée en base (même cause probable).

## Portail Enseignant — `/portal/teacher` (réel)
❌ **PORT-003** : « Accès refusé : rôle Enseignant ou Direction requis » alors que :
membership `teacher` active, `teachers` lié, `class_subjects` ×2, `class_subject_coefficients` ×2,
`memberships.assigned_class_ids/subject_ids`, créneaux avec `teacher_user_id`.
Le code (`portal/teacher/lib.ts:52`) exige `roleCodes.includes('teacher')` via
`getEffectivePermissionsForUser` (`lib/rbac.ts` : memberships→school_roles.code).
Piste : la lecture `memberships`/`school_roles` en session teacher est filtrée par RLS
(`v3_memberships_read` dépend de `has_school_membership` lui-même calculé depuis `memberships` —
récursion silencieuse → liste vide → rôle introuvable). À corriger côté policies/GRANT
(les GRANT FONC-008 ont couvert les tables école, pas `school_roles`/`role_permissions`).
Conséquence : sous-pages attendance/homework/grades/messages inaccessibles en réel malgré le code complet.

## Parcours bout-en-bout (Lot 6) — état réel
| Parcours | État |
|---|---|
| Admission → inscription | Non exercé via UI (RPC `sms_convert_admission` existe) ; inscription directe prouvée par enrollment semé |
| Association parent-enfant | ✅ prouvée (portail parent + KPI) |
| Dossier élève ↔ compte Élève | ✅ prouvée (`students.user_id`) |
| Affectation enseignant-classe | Données en place ; ❌ portail refuse l'accès (PORT-003) |
| Emploi du temps | ✅ visible parent ; élève via lien dédié |
| Présences/absences | ✅ visible élève+parent ; saisie enseignant bloquée par PORT-003 |
| Devoirs | ✅ publiés visibles élève+parent |
| Notes / bulletins | ❌ invisibles portails (PORT-002) ; snapshot RPC non exercé |
| Factures / encaissements | ✅ visibles parent (paid 4 000 MAD) |
| Notifications | Code présent (journal) ; non exercé de bout en bout |
| Documents | Code présent (GED) ; non exercé de bout en bout |

## Corrections Lots 2-3 (détail 05)
FONC-005 imports circulaires UI (f162276) · FONC-006 DataTable RSC (aecfc24, vérifié navigateur) ·
FONC-007 statut année `draft` aligné contrainte DEV (ba91962) ·
FONC-008 GRANT `authenticated` tables école (45f2a9d, appliquée DEV via API Management + migration).
Types bloquants restants : PORT-002 (notes portails), PORT-003 (accès enseignant), MOCK-001, GRP-001,
LAND-001, MENU-001/002, `/governance/memberships` redirection, `/academics/programs` erreur serveur.
