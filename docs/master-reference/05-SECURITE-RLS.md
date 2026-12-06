# MADRASSAOS — Sécurité et RLS (REF-004)

Date 2026-12-06. DEV sms-pro-dev. Statut intermédiaire A/B1/B2/B3/B4/B5/B6/C. Lecture seule, métadonnées et corps de helpers ; aucun test JWT ni modification. Référence : 04-BASE-DE-DONNEES.md, commit c0a093f5e56ccf846e707df4d99b4bfb7d84194f.

## 1. REF-004-A — Architecture de sécurité

Compteurs live : 95 tables publiques, 95 RLS activées, 359 politiques. RLS activée ne prouve pas l'isolation. Le modèle cible comporte quatre espaces, non une hiérarchie de privilèges automatiquement hérités.

| Espace | Cible métier | État constaté / contrôle |
|---|---|---|
| Plateforme | Gouvernance SaaS, abonnements, administration globale | is_platform_admin et exceptions explicites dans les politiques ; vérifier autorité, audit et moindre privilège |
| Groupe | Agrégats des écoles rattachées, accès individuel explicite, rôles séparés | Tables dont le nom contient group : school_groups ; présence de table ne prouve pas un modèle de permissions groupe ; à approfondir F |
| Établissement | school_id, adhésion active, rôles et responsabilités, modules, affectations | Helpers historiques et v4 coexistent ; vérifier parité et intégrité des relations |
| Famille/Élève | Liens parent-enfant et identité élève, aucun droit global école | is_parent_of_student/is_student_self présents ; vérifier chaque parcours et lien actif |

Principes : auth.uid() identifie le sujet ; contexte UI/école sélectionnée n'est pas une autorisation. Les grants et RLS sont cumulatifs ; PUBLIC couvre tous les rôles ; les permissives applicables sont OR, les restrictives AND, au moins une permissive doit autoriser. USING filtre les lignes existantes ; WITH CHECK contrôle les nouvelles lignes ; pour ALL/UPDATE sans WITH CHECK explicite, USING est repris. DELETE ne vérifie pas WITH CHECK. Les propriétaires et rôles BYPASSRLS peuvent contourner RLS selon configuration ; SECURITY DEFINER nécessite revue des privilèges effectifs. Les vues, Storage, JWT, grants, MFA et rôles personnalisés seront examinés en E. Ne jamais exposer service_role côté client. Séparer finance SaaS et scolaire ; délégations explicites, datées, révocables, sans cascade ; groupe sans accès individuel implicite. Cible métier à distinguer de l'implémentation.

### Preuves SQL — helpers structurants

#### has_school_membership

```sql
CREATE OR REPLACE FUNCTION public.has_school_membership(p_school_id uuid)
 RETURNS boolean
 LANGUAGE sql
 STABLE SECURITY DEFINER
 SET search_path TO 'public'
AS $function$ SELECT public.v4_is_member(p_school_id); $function$

```

#### is_parent_of_student

```sql
CREATE OR REPLACE FUNCTION public.is_parent_of_student(p_student_id uuid)
 RETURNS boolean
 LANGUAGE sql
 STABLE SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
  SELECT EXISTS (
    SELECT 1 FROM public.student_guardians sg
    JOIN public.guardians g ON g.id = sg.guardian_id
    WHERE sg.student_id = p_student_id AND g.user_id = auth.uid()
  ) OR EXISTS (
    SELECT 1 FROM public.guardian_relationships gr
    WHERE gr.student_id = p_student_id AND gr.guardian_user_id = auth.uid() AND gr.is_active = TRUE
  ) OR EXISTS (
    SELECT 1 FROM public.students s
    WHERE s.id = p_student_id AND s.parent_user_id = auth.uid()
  );
$function$

```

#### is_platform_admin

```sql
CREATE OR REPLACE FUNCTION public.is_platform_admin()
 RETURNS boolean
 LANGUAGE sql
 STABLE SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
  SELECT EXISTS (
    SELECT 1 FROM public.platform_admins
    WHERE user_id = auth.uid() AND is_active = TRUE
  ) OR public.is_super_admin();
$function$

```

#### is_student_self

```sql
CREATE OR REPLACE FUNCTION public.is_student_self(p_student_id uuid)
 RETURNS boolean
 LANGUAGE sql
 STABLE SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
  SELECT EXISTS (
    SELECT 1 FROM public.students s
    WHERE s.id = p_student_id AND s.user_id = auth.uid()
  );
$function$

```

#### v4_has_role

```sql
CREATE OR REPLACE FUNCTION public.v4_has_role(p_school uuid, p_roles text[])
 RETURNS boolean
 LANGUAGE sql
 STABLE SECURITY DEFINER
 SET search_path TO ''
AS $function$ SELECT public.v4_user_roles(p_school) && p_roles; $function$

```

#### v4_is_member

```sql
CREATE OR REPLACE FUNCTION public.v4_is_member(p_school uuid)
 RETURNS boolean
 LANGUAGE sql
 STABLE SECURITY DEFINER
 SET search_path TO ''
AS $function$ SELECT cardinality(public.v4_user_roles(p_school)) > 0; $function$

```

#### v4_teacher_can

```sql
CREATE OR REPLACE FUNCTION public.v4_teacher_can(p_school uuid, p_class uuid, p_subject uuid DEFAULT NULL::uuid)
 RETURNS boolean
 LANGUAGE sql
 STABLE SECURITY DEFINER
 SET search_path TO ''
AS $function$
  SELECT public.is_platform_admin()
    OR public.v4_is_management(p_school)
    OR (
      public.v4_has_role(p_school, ARRAY['teacher']) AND p_class IS NOT NULL AND (
        EXISTS (
          SELECT 1 FROM public.memberships m JOIN public.school_roles sr ON sr.id = m.role_id
           WHERE m.school_id = p_school AND m.user_id = auth.uid() AND m.status = 'active'
             AND sr.code = 'teacher' AND p_class = ANY (m.assigned_class_ids)
             AND (p_subject IS NULL OR cardinality(m.assigned_subject_ids) = 0 OR p_subject = ANY (m.assigned_subject_ids))
        )
        OR EXISTS (
          SELECT 1 FROM public.class_subject_coefficients c
           WHERE c.school_id = p_school AND c.class_id = p_class AND c.teacher_user_id = auth.uid()
             AND (p_subject IS NULL OR c.subject_id = p_subject)
        )
        OR EXISTS (
          SELECT 1 FROM public.timetable_slots t
           WHERE t.school_id = p_school AND t.class_id = p_class AND t.teacher_user_id = auth.uid()
             AND (p_subject IS NULL OR t.subject_id = p_subject)
        )
        OR (p_subject IS NULL AND EXISTS (
          SELECT 1 FROM public.classes k WHERE k.id = p_class AND k.homeroom_teacher_id = auth.uid()
        ))
      )
    );
$function$

```

Ces corps sont reproduits depuis DEV ; analyse complète des dépendances et privilèges en C/D. Tests attendus : anon, parent A/B, élève, enseignant assigné/non assigné, finance, owner, groupe sans délégation, plateforme, école étrangère, module désactivé ; tester lecture et mutation, ancien/nouveau school_id et relations croisées. Aucun test exécuté.

## 2. REF-004-B — Inventaire et évaluation RLS

Ordre stable tablename, policyname ; lots de 20. Les expressions sont reproduites telles que pg_policies les renvoie. Évaluation statique locale, pas verdict effectif ; les autres politiques de la table, grants et helpers peuvent changer le résultat. ALL couvre les quatre opérations demandées.

### REF-004-B1 — Politiques 1 à 60

#### Politique 1 — academic_years / v1_membership_read

- Opération : SELECT ; mode : PERMISSIVE ; rôles : `{authenticated}`.
- USING :
```sql
v4_has_role(school_id, ARRAY['school_admin'::text, 'director'::text, 'staff'::text, 'finance'::text])
```
- WITH CHECK :
```sql
-- absent
```
- Évaluation : Autorisation OR avec les autres permissives applicables ; vérifier élargissement cumulé. Périmètre école présent ; vérifier appartenance active, cohérence des FK et changement de school_id.

#### Politique 2 — academic_years / v3_academic_years_manage

- Opération : ALL ; mode : PERMISSIVE ; rôles : `{authenticated}`.
- USING :
```sql
(is_platform_admin() OR has_school_membership(school_id))
```
- WITH CHECK :
```sql
(is_platform_admin() OR is_school_owner(school_id) OR has_school_role(school_id, ARRAY['owner'::text, 'director'::text, 'pedagogic_director'::text, 'school_admin'::text]))
```
- Évaluation : Autorisation OR avec les autres permissives applicables ; vérifier élargissement cumulé. Couvre SELECT/INSERT/UPDATE/DELETE ; DELETE dépend de USING, pas de WITH CHECK. Périmètre école présent ; vérifier appartenance active, cohérence des FK et changement de school_id. Chemin historique ou helper à comparer au modèle v4 ; pas de preuve de parité. P0 candidat : USING accepte tout membre ; DELETE potentiellement trop large, WITH CHECK ne le protège pas.

#### Politique 3 — admissions / v3_admissions_access

- Opération : ALL ; mode : PERMISSIVE ; rôles : `{authenticated}`.
- USING :
```sql
(is_platform_admin() OR has_school_role(school_id, ARRAY['owner'::text, 'director'::text, 'pedagogic_director'::text, 'school_admin'::text, 'staff'::text]))
```
- WITH CHECK :
```sql
(is_platform_admin() OR has_school_role(school_id, ARRAY['owner'::text, 'director'::text, 'pedagogic_director'::text, 'school_admin'::text, 'staff'::text]))
```
- Évaluation : Autorisation OR avec les autres permissives applicables ; vérifier élargissement cumulé. Couvre SELECT/INSERT/UPDATE/DELETE ; DELETE dépend de USING, pas de WITH CHECK. Périmètre école présent ; vérifier appartenance active, cohérence des FK et changement de school_id. Chemin historique ou helper à comparer au modèle v4 ; pas de preuve de parité.

#### Politique 4 — admissions / v4_admissions_access

- Opération : ALL ; mode : PERMISSIVE ; rôles : `{authenticated}`.
- USING :
```sql
v4_has_role(school_id, ARRAY['secretary'::text, 'admissions'::text])
```
- WITH CHECK :
```sql
v4_has_role(school_id, ARRAY['secretary'::text, 'admissions'::text])
```
- Évaluation : Autorisation OR avec les autres permissives applicables ; vérifier élargissement cumulé. Couvre SELECT/INSERT/UPDATE/DELETE ; DELETE dépend de USING, pas de WITH CHECK. Périmètre école présent ; vérifier appartenance active, cohérence des FK et changement de school_id.

#### Politique 5 — admissions / v4_module_guard

- Opération : ALL ; mode : RESTRICTIVE ; rôles : `{authenticated}`.
- USING :
```sql
(( SELECT is_platform_admin() AS is_platform_admin) OR v4_module_enabled(school_id, 'M02'::text))
```
- WITH CHECK :
```sql
(( SELECT is_platform_admin() AS is_platform_admin) OR v4_module_enabled(school_id, 'M02'::text))
```
- Évaluation : Garde AND avec les autres restrictions applicables ; ne confère aucun accès seule. Couvre SELECT/INSERT/UPDATE/DELETE ; DELETE dépend de USING, pas de WITH CHECK. Périmètre école présent ; vérifier appartenance active, cohérence des FK et changement de school_id. Garde abonnement/module avec exception plateforme ; vérifier comportement module désactivé.

#### Politique 6 — announcement_targets / P0 managers delete announcement_targets

- Opération : DELETE ; mode : PERMISSIVE ; rôles : `{public}`.
- USING :
```sql
is_school_manager(school_id)
```
- WITH CHECK :
```sql
-- absent
```
- Évaluation : PUBLIC inclut anon ; vérifier grants et refus des helpers sans identité. Une restriction TO authenticated ne couvre pas anon. Autorisation OR avec les autres permissives applicables ; vérifier élargissement cumulé. Périmètre école présent ; vérifier appartenance active, cohérence des FK et changement de school_id. Chemin historique ou helper à comparer au modèle v4 ; pas de preuve de parité.

#### Politique 7 — announcement_targets / P0 managers insert announcement_targets

- Opération : INSERT ; mode : PERMISSIVE ; rôles : `{public}`.
- USING :
```sql
-- absent
```
- WITH CHECK :
```sql
is_school_manager(school_id)
```
- Évaluation : PUBLIC inclut anon ; vérifier grants et refus des helpers sans identité. Une restriction TO authenticated ne couvre pas anon. Autorisation OR avec les autres permissives applicables ; vérifier élargissement cumulé. Périmètre école présent ; vérifier appartenance active, cohérence des FK et changement de school_id. Chemin historique ou helper à comparer au modèle v4 ; pas de preuve de parité.

#### Politique 8 — announcement_targets / P0 managers update announcement_targets

- Opération : UPDATE ; mode : PERMISSIVE ; rôles : `{public}`.
- USING :
```sql
is_school_manager(school_id)
```
- WITH CHECK :
```sql
is_school_manager(school_id)
```
- Évaluation : PUBLIC inclut anon ; vérifier grants et refus des helpers sans identité. Une restriction TO authenticated ne couvre pas anon. Autorisation OR avec les autres permissives applicables ; vérifier élargissement cumulé. Périmètre école présent ; vérifier appartenance active, cohérence des FK et changement de school_id. Chemin historique ou helper à comparer au modèle v4 ; pas de preuve de parité.

#### Politique 9 — announcement_targets / P0 staff read announcement_targets

- Opération : SELECT ; mode : PERMISSIVE ; rôles : `{public}`.
- USING :
```sql
(is_super_admin() OR is_school_staff(school_id))
```
- WITH CHECK :
```sql
-- absent
```
- Évaluation : PUBLIC inclut anon ; vérifier grants et refus des helpers sans identité. Une restriction TO authenticated ne couvre pas anon. Autorisation OR avec les autres permissives applicables ; vérifier élargissement cumulé. Périmètre école présent ; vérifier appartenance active, cohérence des FK et changement de school_id. Chemin historique ou helper à comparer au modèle v4 ; pas de preuve de parité.

#### Politique 10 — announcement_targets / v4_tenant_boundary

- Opération : ALL ; mode : RESTRICTIVE ; rôles : `{authenticated}`.
- USING :
```sql
(( SELECT is_platform_admin() AS is_platform_admin) OR v4_is_member(school_id))
```
- WITH CHECK :
```sql
(( SELECT is_platform_admin() AS is_platform_admin) OR v4_is_member(school_id))
```
- Évaluation : Garde AND avec les autres restrictions applicables ; ne confère aucun accès seule. Couvre SELECT/INSERT/UPDATE/DELETE ; DELETE dépend de USING, pas de WITH CHECK. Périmètre école présent ; vérifier appartenance active, cohérence des FK et changement de school_id.

#### Politique 11 — announcements / P0 managers delete announcements

- Opération : DELETE ; mode : PERMISSIVE ; rôles : `{public}`.
- USING :
```sql
is_school_manager(school_id)
```
- WITH CHECK :
```sql
-- absent
```
- Évaluation : PUBLIC inclut anon ; vérifier grants et refus des helpers sans identité. Une restriction TO authenticated ne couvre pas anon. Autorisation OR avec les autres permissives applicables ; vérifier élargissement cumulé. Périmètre école présent ; vérifier appartenance active, cohérence des FK et changement de school_id. Chemin historique ou helper à comparer au modèle v4 ; pas de preuve de parité.

#### Politique 12 — announcements / P0 managers insert announcements

- Opération : INSERT ; mode : PERMISSIVE ; rôles : `{public}`.
- USING :
```sql
-- absent
```
- WITH CHECK :
```sql
is_school_manager(school_id)
```
- Évaluation : PUBLIC inclut anon ; vérifier grants et refus des helpers sans identité. Une restriction TO authenticated ne couvre pas anon. Autorisation OR avec les autres permissives applicables ; vérifier élargissement cumulé. Périmètre école présent ; vérifier appartenance active, cohérence des FK et changement de school_id. Chemin historique ou helper à comparer au modèle v4 ; pas de preuve de parité.

#### Politique 13 — announcements / P0 managers update announcements

- Opération : UPDATE ; mode : PERMISSIVE ; rôles : `{public}`.
- USING :
```sql
is_school_manager(school_id)
```
- WITH CHECK :
```sql
is_school_manager(school_id)
```
- Évaluation : PUBLIC inclut anon ; vérifier grants et refus des helpers sans identité. Une restriction TO authenticated ne couvre pas anon. Autorisation OR avec les autres permissives applicables ; vérifier élargissement cumulé. Périmètre école présent ; vérifier appartenance active, cohérence des FK et changement de school_id. Chemin historique ou helper à comparer au modèle v4 ; pas de preuve de parité.

#### Politique 14 — announcements / P0 staff read announcements

- Opération : SELECT ; mode : PERMISSIVE ; rôles : `{public}`.
- USING :
```sql
(is_super_admin() OR is_school_staff(school_id))
```
- WITH CHECK :
```sql
-- absent
```
- Évaluation : PUBLIC inclut anon ; vérifier grants et refus des helpers sans identité. Une restriction TO authenticated ne couvre pas anon. Autorisation OR avec les autres permissives applicables ; vérifier élargissement cumulé. Périmètre école présent ; vérifier appartenance active, cohérence des FK et changement de school_id. Chemin historique ou helper à comparer au modèle v4 ; pas de preuve de parité.

#### Politique 15 — announcements / v4_tenant_boundary

- Opération : ALL ; mode : RESTRICTIVE ; rôles : `{authenticated}`.
- USING :
```sql
(( SELECT is_platform_admin() AS is_platform_admin) OR v4_is_member(school_id))
```
- WITH CHECK :
```sql
(( SELECT is_platform_admin() AS is_platform_admin) OR v4_is_member(school_id))
```
- Évaluation : Garde AND avec les autres restrictions applicables ; ne confère aucun accès seule. Couvre SELECT/INSERT/UPDATE/DELETE ; DELETE dépend de USING, pas de WITH CHECK. Périmètre école présent ; vérifier appartenance active, cohérence des FK et changement de school_id.

#### Politique 16 — approval_requests / v3_approval_requests_access

- Opération : ALL ; mode : PERMISSIVE ; rôles : `{authenticated}`.
- USING :
```sql
(((domain = 'saas'::approval_domain) AND is_platform_admin()) OR ((domain = 'school'::approval_domain) AND (is_platform_admin() OR is_school_owner(school_id) OR has_school_membership(school_id))))
```
- WITH CHECK :
```sql
(((domain = 'saas'::approval_domain) AND is_platform_admin()) OR ((domain = 'school'::approval_domain) AND (is_platform_admin() OR is_school_owner(school_id) OR has_school_membership(school_id))))
```
- Évaluation : Autorisation OR avec les autres permissives applicables ; vérifier élargissement cumulé. Couvre SELECT/INSERT/UPDATE/DELETE ; DELETE dépend de USING, pas de WITH CHECK. Périmètre école présent ; vérifier appartenance active, cohérence des FK et changement de school_id. Chemin historique ou helper à comparer au modèle v4 ; pas de preuve de parité. P0 candidat : membre scolaire peut potentiellement modifier/supprimer une demande ; contrôler transitions et séparation demandeur/approbateur.

#### Politique 17 — attendance / School members can delete attendance

- Opération : DELETE ; mode : PERMISSIVE ; rôles : `{public}`.
- USING :
```sql
(EXISTS ( SELECT 1
   FROM user_profiles up
  WHERE ((up.user_id = auth.uid()) AND (up.school_id = attendance.school_id))))
```
- WITH CHECK :
```sql
-- absent
```
- Évaluation : PUBLIC inclut anon ; vérifier grants et refus des helpers sans identité. Une restriction TO authenticated ne couvre pas anon. Autorisation OR avec les autres permissives applicables ; vérifier élargissement cumulé. Périmètre école présent ; vérifier appartenance active, cohérence des FK et changement de school_id. Chemin historique ou helper à comparer au modèle v4 ; pas de preuve de parité.

#### Politique 18 — attendance / School members can insert attendance

- Opération : INSERT ; mode : PERMISSIVE ; rôles : `{public}`.
- USING :
```sql
-- absent
```
- WITH CHECK :
```sql
(EXISTS ( SELECT 1
   FROM user_profiles up
  WHERE ((up.user_id = auth.uid()) AND (up.school_id = attendance.school_id))))
```
- Évaluation : PUBLIC inclut anon ; vérifier grants et refus des helpers sans identité. Une restriction TO authenticated ne couvre pas anon. Autorisation OR avec les autres permissives applicables ; vérifier élargissement cumulé. Périmètre école présent ; vérifier appartenance active, cohérence des FK et changement de school_id. Chemin historique ou helper à comparer au modèle v4 ; pas de preuve de parité.

#### Politique 19 — attendance / School members can read attendance

- Opération : SELECT ; mode : PERMISSIVE ; rôles : `{public}`.
- USING :
```sql
(is_super_admin() OR (EXISTS ( SELECT 1
   FROM user_profiles up
  WHERE ((up.user_id = auth.uid()) AND (up.school_id = attendance.school_id)))))
```
- WITH CHECK :
```sql
-- absent
```
- Évaluation : PUBLIC inclut anon ; vérifier grants et refus des helpers sans identité. Une restriction TO authenticated ne couvre pas anon. Autorisation OR avec les autres permissives applicables ; vérifier élargissement cumulé. Périmètre école présent ; vérifier appartenance active, cohérence des FK et changement de school_id. Chemin historique ou helper à comparer au modèle v4 ; pas de preuve de parité.

#### Politique 20 — attendance / School members can update attendance

- Opération : UPDATE ; mode : PERMISSIVE ; rôles : `{public}`.
- USING :
```sql
(EXISTS ( SELECT 1
   FROM user_profiles up
  WHERE ((up.user_id = auth.uid()) AND (up.school_id = attendance.school_id))))
```
- WITH CHECK :
```sql
-- absent
```
- Évaluation : PUBLIC inclut anon ; vérifier grants et refus des helpers sans identité. Une restriction TO authenticated ne couvre pas anon. Autorisation OR avec les autres permissives applicables ; vérifier élargissement cumulé. WITH CHECK absent : USING sert de contrôle implicite sur la nouvelle ligne. Périmètre école présent ; vérifier appartenance active, cohérence des FK et changement de school_id. Chemin historique ou helper à comparer au modèle v4 ; pas de preuve de parité.

#### Politique 21 — attendance / v3_attendance_staff_delete_guard

- Opération : DELETE ; mode : RESTRICTIVE ; rôles : `{authenticated}`.
- USING :
```sql
(is_platform_admin() OR is_school_owner(school_id))
```
- WITH CHECK :
```sql
-- absent
```
- Évaluation : Garde AND avec les autres restrictions applicables ; ne confère aucun accès seule. Périmètre école présent ; vérifier appartenance active, cohérence des FK et changement de school_id.

#### Politique 22 — attendance / v3_attendance_staff_insert_guard

- Opération : INSERT ; mode : RESTRICTIVE ; rôles : `{authenticated}`.
- USING :
```sql
-- absent
```
- WITH CHECK :
```sql
(is_platform_admin() OR is_school_owner(school_id) OR has_school_role(school_id, ARRAY['owner'::text, 'director'::text, 'pedagogic_director'::text, 'school_admin'::text, 'teacher'::text, 'staff'::text]))
```
- Évaluation : Garde AND avec les autres restrictions applicables ; ne confère aucun accès seule. Périmètre école présent ; vérifier appartenance active, cohérence des FK et changement de school_id. Chemin historique ou helper à comparer au modèle v4 ; pas de preuve de parité.

#### Politique 23 — attendance / v3_attendance_staff_update_guard

- Opération : UPDATE ; mode : RESTRICTIVE ; rôles : `{authenticated}`.
- USING :
```sql
(is_platform_admin() OR is_school_owner(school_id) OR has_school_role(school_id, ARRAY['owner'::text, 'director'::text, 'pedagogic_director'::text, 'school_admin'::text, 'teacher'::text, 'staff'::text]))
```
- WITH CHECK :
```sql
(is_platform_admin() OR is_school_owner(school_id) OR has_school_role(school_id, ARRAY['owner'::text, 'director'::text, 'pedagogic_director'::text, 'school_admin'::text, 'teacher'::text, 'staff'::text]))
```
- Évaluation : Garde AND avec les autres restrictions applicables ; ne confère aucun accès seule. Périmètre école présent ; vérifier appartenance active, cohérence des FK et changement de school_id. Chemin historique ou helper à comparer au modèle v4 ; pas de preuve de parité.

#### Politique 24 — attendance / v4_tenant_boundary

- Opération : ALL ; mode : RESTRICTIVE ; rôles : `{authenticated}`.
- USING :
```sql
(( SELECT is_platform_admin() AS is_platform_admin) OR v4_is_member(school_id))
```
- WITH CHECK :
```sql
(( SELECT is_platform_admin() AS is_platform_admin) OR v4_is_member(school_id))
```
- Évaluation : Garde AND avec les autres restrictions applicables ; ne confère aucun accès seule. Couvre SELECT/INSERT/UPDATE/DELETE ; DELETE dépend de USING, pas de WITH CHECK. Périmètre école présent ; vérifier appartenance active, cohérence des FK et changement de school_id.

#### Politique 25 — attendance_justifications / v3_attendance_justifications_access

- Opération : ALL ; mode : PERMISSIVE ; rôles : `{authenticated}`.
- USING :
```sql
(is_platform_admin() OR (submitted_by = auth.uid()) OR has_school_role(school_id, ARRAY['owner'::text, 'director'::text, 'pedagogic_director'::text, 'school_admin'::text, 'teacher'::text, 'staff'::text]))
```
- WITH CHECK :
```sql
(is_platform_admin() OR (submitted_by = auth.uid()) OR has_school_role(school_id, ARRAY['owner'::text, 'director'::text, 'pedagogic_director'::text, 'school_admin'::text, 'teacher'::text, 'staff'::text]))
```
- Évaluation : Autorisation OR avec les autres permissives applicables ; vérifier élargissement cumulé. Couvre SELECT/INSERT/UPDATE/DELETE ; DELETE dépend de USING, pas de WITH CHECK. Périmètre école présent ; vérifier appartenance active, cohérence des FK et changement de school_id. Chemin historique ou helper à comparer au modèle v4 ; pas de preuve de parité. Soumission par identité seule dans la permissive ; vérifier combinaison avec gardes INSERT/UPDATE/DELETE et lecture inter-écoles.

#### Politique 26 — attendance_justifications / v4_justif_delete_guard

- Opération : DELETE ; mode : RESTRICTIVE ; rôles : `{authenticated}`.
- USING :
```sql
(is_platform_admin() OR v4_is_management(school_id))
```
- WITH CHECK :
```sql
-- absent
```
- Évaluation : Garde AND avec les autres restrictions applicables ; ne confère aucun accès seule. Périmètre école présent ; vérifier appartenance active, cohérence des FK et changement de school_id.

#### Politique 27 — attendance_justifications / v4_justif_family_insert

- Opération : INSERT ; mode : PERMISSIVE ; rôles : `{authenticated}`.
- USING :
```sql
-- absent
```
- WITH CHECK :
```sql
((submitted_by = auth.uid()) AND (EXISTS ( SELECT 1
   FROM attendance_records ar
  WHERE ((ar.id = attendance_justifications.attendance_record_id) AND (ar.school_id = attendance_justifications.school_id) AND (is_parent_of_student(ar.student_id) OR is_student_self(ar.student_id))))))
```
- Évaluation : Autorisation OR avec les autres permissives applicables ; vérifier élargissement cumulé. Périmètre école présent ; vérifier appartenance active, cohérence des FK et changement de school_id. Lien famille/élève explicite ; vérifier identité, relation active et cohérence école/élève.

#### Politique 28 — attendance_justifications / v4_justif_insert_guard

- Opération : INSERT ; mode : RESTRICTIVE ; rôles : `{authenticated}`.
- USING :
```sql
-- absent
```
- WITH CHECK :
```sql
(is_platform_admin() OR v4_has_responsibility(school_id, 'attendance.justification.review'::text) OR (EXISTS ( SELECT 1
   FROM attendance_records ar
  WHERE ((ar.id = attendance_justifications.attendance_record_id) AND (ar.school_id = attendance_justifications.school_id) AND (is_parent_of_student(ar.student_id) OR is_student_self(ar.student_id))))))
```
- Évaluation : Garde AND avec les autres restrictions applicables ; ne confère aucun accès seule. Périmètre école présent ; vérifier appartenance active, cohérence des FK et changement de school_id. Lien famille/élève explicite ; vérifier identité, relation active et cohérence école/élève.

#### Politique 29 — attendance_justifications / v4_justif_read

- Opération : SELECT ; mode : PERMISSIVE ; rôles : `{authenticated}`.
- USING :
```sql
(is_platform_admin() OR (submitted_by = auth.uid()) OR v4_has_responsibility(school_id, 'attendance.justification.review'::text) OR (EXISTS ( SELECT 1
   FROM attendance_records ar
  WHERE ((ar.id = attendance_justifications.attendance_record_id) AND (is_parent_of_student(ar.student_id) OR v4_teacher_can(ar.school_id, ar.class_id, NULL::uuid))))))
```
- WITH CHECK :
```sql
-- absent
```
- Évaluation : Autorisation OR avec les autres permissives applicables ; vérifier élargissement cumulé. Périmètre école présent ; vérifier appartenance active, cohérence des FK et changement de school_id. Lien famille/élève explicite ; vérifier identité, relation active et cohérence école/élève. Affectation enseignant explicite ; tester classe/matière non assignées et créneau absent.

#### Politique 30 — attendance_justifications / v4_justif_review

- Opération : UPDATE ; mode : PERMISSIVE ; rôles : `{authenticated}`.
- USING :
```sql
v4_has_responsibility(school_id, 'attendance.justification.review'::text)
```
- WITH CHECK :
```sql
v4_has_responsibility(school_id, 'attendance.justification.review'::text)
```
- Évaluation : Autorisation OR avec les autres permissives applicables ; vérifier élargissement cumulé. Périmètre école présent ; vérifier appartenance active, cohérence des FK et changement de school_id.

#### Politique 31 — attendance_justifications / v4_justif_update_guard

- Opération : UPDATE ; mode : RESTRICTIVE ; rôles : `{authenticated}`.
- USING :
```sql
(is_platform_admin() OR v4_has_responsibility(school_id, 'attendance.justification.review'::text))
```
- WITH CHECK :
```sql
-- absent
```
- Évaluation : Garde AND avec les autres restrictions applicables ; ne confère aucun accès seule. WITH CHECK absent : USING sert de contrôle implicite sur la nouvelle ligne. Périmètre école présent ; vérifier appartenance active, cohérence des FK et changement de school_id.

#### Politique 32 — attendance_justifications / v4_module_guard

- Opération : ALL ; mode : RESTRICTIVE ; rôles : `{authenticated}`.
- USING :
```sql
(( SELECT is_platform_admin() AS is_platform_admin) OR v4_module_enabled(school_id, 'M04'::text))
```
- WITH CHECK :
```sql
(( SELECT is_platform_admin() AS is_platform_admin) OR v4_module_enabled(school_id, 'M04'::text))
```
- Évaluation : Garde AND avec les autres restrictions applicables ; ne confère aucun accès seule. Couvre SELECT/INSERT/UPDATE/DELETE ; DELETE dépend de USING, pas de WITH CHECK. Périmètre école présent ; vérifier appartenance active, cohérence des FK et changement de school_id. Garde abonnement/module avec exception plateforme ; vérifier comportement module désactivé.

#### Politique 33 — attendance_records / v3_attendance_records_read

- Opération : SELECT ; mode : PERMISSIVE ; rôles : `{authenticated}`.
- USING :
```sql
(is_platform_admin() OR is_parent_of_student(student_id) OR is_student_self(student_id) OR has_school_role(school_id, ARRAY['owner'::text, 'director'::text, 'pedagogic_director'::text, 'school_admin'::text, 'teacher'::text, 'staff'::text]))
```
- WITH CHECK :
```sql
-- absent
```
- Évaluation : Autorisation OR avec les autres permissives applicables ; vérifier élargissement cumulé. Périmètre école présent ; vérifier appartenance active, cohérence des FK et changement de school_id. Lien famille/élève explicite ; vérifier identité, relation active et cohérence école/élève. Chemin historique ou helper à comparer au modèle v4 ; pas de preuve de parité.

#### Politique 34 — attendance_records / v3_attendance_records_write

- Opération : ALL ; mode : PERMISSIVE ; rôles : `{authenticated}`.
- USING :
```sql
(is_platform_admin() OR has_school_role(school_id, ARRAY['owner'::text, 'director'::text, 'pedagogic_director'::text, 'school_admin'::text, 'teacher'::text, 'staff'::text]))
```
- WITH CHECK :
```sql
(is_platform_admin() OR has_school_role(school_id, ARRAY['owner'::text, 'director'::text, 'pedagogic_director'::text, 'school_admin'::text, 'teacher'::text, 'staff'::text]))
```
- Évaluation : Autorisation OR avec les autres permissives applicables ; vérifier élargissement cumulé. Couvre SELECT/INSERT/UPDATE/DELETE ; DELETE dépend de USING, pas de WITH CHECK. Périmètre école présent ; vérifier appartenance active, cohérence des FK et changement de school_id. Chemin historique ou helper à comparer au modèle v4 ; pas de preuve de parité.

#### Politique 35 — attendance_records / v4_attendance_records_read_scope

- Opération : SELECT ; mode : RESTRICTIVE ; rôles : `{authenticated}`.
- USING :
```sql
(is_platform_admin() OR v4_has_role(school_id, ARRAY['owner'::text, 'director'::text, 'pedagogic_director'::text, 'school_admin'::text, 'secretary'::text, 'staff'::text]) OR v4_teacher_can(school_id, class_id, NULL::uuid) OR is_parent_of_student(student_id) OR is_student_self(student_id))
```
- WITH CHECK :
```sql
-- absent
```
- Évaluation : Garde AND avec les autres restrictions applicables ; ne confère aucun accès seule. Périmètre école présent ; vérifier appartenance active, cohérence des FK et changement de school_id. Lien famille/élève explicite ; vérifier identité, relation active et cohérence école/élève. Affectation enseignant explicite ; tester classe/matière non assignées et créneau absent.

#### Politique 36 — attendance_records / v4_attendance_records_secretary

- Opération : ALL ; mode : PERMISSIVE ; rôles : `{authenticated}`.
- USING :
```sql
v4_has_role(school_id, ARRAY['secretary'::text])
```
- WITH CHECK :
```sql
v4_has_role(school_id, ARRAY['secretary'::text])
```
- Évaluation : Autorisation OR avec les autres permissives applicables ; vérifier élargissement cumulé. Couvre SELECT/INSERT/UPDATE/DELETE ; DELETE dépend de USING, pas de WITH CHECK. Périmètre école présent ; vérifier appartenance active, cohérence des FK et changement de school_id.

#### Politique 37 — attendance_records / v4_attendance_records_write_del

- Opération : DELETE ; mode : RESTRICTIVE ; rôles : `{authenticated}`.
- USING :
```sql
(is_platform_admin() OR v4_is_management(school_id))
```
- WITH CHECK :
```sql
-- absent
```
- Évaluation : Garde AND avec les autres restrictions applicables ; ne confère aucun accès seule. Périmètre école présent ; vérifier appartenance active, cohérence des FK et changement de school_id. Vérifier cohérence entre permissions direction et garde restrictive qui peut refuser une action pourtant prévue.

#### Politique 38 — attendance_records / v4_attendance_records_write_ins

- Opération : INSERT ; mode : RESTRICTIVE ; rôles : `{authenticated}`.
- USING :
```sql
-- absent
```
- WITH CHECK :
```sql
(is_platform_admin() OR v4_has_role(school_id, ARRAY['secretary'::text, 'staff'::text]) OR v4_teacher_can(school_id, class_id, ( SELECT ts.subject_id
   FROM timetable_slots ts
  WHERE (ts.id = attendance_records.timetable_slot_id))))
```
- Évaluation : Garde AND avec les autres restrictions applicables ; ne confère aucun accès seule. Périmètre école présent ; vérifier appartenance active, cohérence des FK et changement de school_id. Affectation enseignant explicite ; tester classe/matière non assignées et créneau absent. Vérifier cohérence entre permissions direction et garde restrictive qui peut refuser une action pourtant prévue.

#### Politique 39 — attendance_records / v4_attendance_records_write_upd

- Opération : UPDATE ; mode : RESTRICTIVE ; rôles : `{authenticated}`.
- USING :
```sql
(is_platform_admin() OR v4_has_role(school_id, ARRAY['secretary'::text, 'staff'::text]) OR v4_teacher_can(school_id, class_id, ( SELECT ts.subject_id
   FROM timetable_slots ts
  WHERE (ts.id = attendance_records.timetable_slot_id))))
```
- WITH CHECK :
```sql
-- absent
```
- Évaluation : Garde AND avec les autres restrictions applicables ; ne confère aucun accès seule. WITH CHECK absent : USING sert de contrôle implicite sur la nouvelle ligne. Périmètre école présent ; vérifier appartenance active, cohérence des FK et changement de school_id. Affectation enseignant explicite ; tester classe/matière non assignées et créneau absent. Vérifier cohérence entre permissions direction et garde restrictive qui peut refuser une action pourtant prévue.

#### Politique 40 — attendance_records / v4_module_guard

- Opération : ALL ; mode : RESTRICTIVE ; rôles : `{authenticated}`.
- USING :
```sql
(( SELECT is_platform_admin() AS is_platform_admin) OR v4_module_enabled(school_id, 'M04'::text))
```
- WITH CHECK :
```sql
(( SELECT is_platform_admin() AS is_platform_admin) OR v4_module_enabled(school_id, 'M04'::text))
```
- Évaluation : Garde AND avec les autres restrictions applicables ; ne confère aucun accès seule. Couvre SELECT/INSERT/UPDATE/DELETE ; DELETE dépend de USING, pas de WITH CHECK. Périmètre école présent ; vérifier appartenance active, cohérence des FK et changement de school_id. Garde abonnement/module avec exception plateforme ; vérifier comportement module désactivé.

#### Politique 41 — audit_logs / v3_audit_logs_insert

- Opération : INSERT ; mode : PERMISSIVE ; rôles : `{authenticated}`.
- USING :
```sql
-- absent
```
- WITH CHECK :
```sql
((actor_user_id = auth.uid()) AND (is_platform_admin() OR ((school_id IS NOT NULL) AND has_school_membership(school_id))))
```
- Évaluation : Autorisation OR avec les autres permissives applicables ; vérifier élargissement cumulé. Périmètre école présent ; vérifier appartenance active, cohérence des FK et changement de school_id. Chemin historique ou helper à comparer au modèle v4 ; pas de preuve de parité. P1 : acteur lié à auth.uid mais contenu/domaines potentiellement forgeables ; vérifier grants et contraintes, préférer journal serveur.

#### Politique 42 — audit_logs / v3_audit_logs_read

- Opération : SELECT ; mode : PERMISSIVE ; rôles : `{authenticated}`.
- USING :
```sql
(((domain = 'saas'::approval_domain) AND is_platform_admin()) OR ((domain = 'school'::approval_domain) AND (school_id IS NOT NULL) AND (is_platform_admin() OR is_school_owner(school_id))))
```
- WITH CHECK :
```sql
-- absent
```
- Évaluation : Autorisation OR avec les autres permissives applicables ; vérifier élargissement cumulé. Périmètre école présent ; vérifier appartenance active, cohérence des FK et changement de school_id.

#### Politique 43 — bus_assignments / P0 managers delete bus_assignments

- Opération : DELETE ; mode : PERMISSIVE ; rôles : `{public}`.
- USING :
```sql
is_school_manager(school_id)
```
- WITH CHECK :
```sql
-- absent
```
- Évaluation : PUBLIC inclut anon ; vérifier grants et refus des helpers sans identité. Une restriction TO authenticated ne couvre pas anon. Autorisation OR avec les autres permissives applicables ; vérifier élargissement cumulé. Périmètre école présent ; vérifier appartenance active, cohérence des FK et changement de school_id. Chemin historique ou helper à comparer au modèle v4 ; pas de preuve de parité.

#### Politique 44 — bus_assignments / P0 managers insert bus_assignments

- Opération : INSERT ; mode : PERMISSIVE ; rôles : `{public}`.
- USING :
```sql
-- absent
```
- WITH CHECK :
```sql
is_school_manager(school_id)
```
- Évaluation : PUBLIC inclut anon ; vérifier grants et refus des helpers sans identité. Une restriction TO authenticated ne couvre pas anon. Autorisation OR avec les autres permissives applicables ; vérifier élargissement cumulé. Périmètre école présent ; vérifier appartenance active, cohérence des FK et changement de school_id. Chemin historique ou helper à comparer au modèle v4 ; pas de preuve de parité.

#### Politique 45 — bus_assignments / P0 managers update bus_assignments

- Opération : UPDATE ; mode : PERMISSIVE ; rôles : `{public}`.
- USING :
```sql
is_school_manager(school_id)
```
- WITH CHECK :
```sql
is_school_manager(school_id)
```
- Évaluation : PUBLIC inclut anon ; vérifier grants et refus des helpers sans identité. Une restriction TO authenticated ne couvre pas anon. Autorisation OR avec les autres permissives applicables ; vérifier élargissement cumulé. Périmètre école présent ; vérifier appartenance active, cohérence des FK et changement de school_id. Chemin historique ou helper à comparer au modèle v4 ; pas de preuve de parité.

#### Politique 46 — bus_assignments / P0 staff read bus_assignments

- Opération : SELECT ; mode : PERMISSIVE ; rôles : `{public}`.
- USING :
```sql
(is_super_admin() OR is_school_staff(school_id))
```
- WITH CHECK :
```sql
-- absent
```
- Évaluation : PUBLIC inclut anon ; vérifier grants et refus des helpers sans identité. Une restriction TO authenticated ne couvre pas anon. Autorisation OR avec les autres permissives applicables ; vérifier élargissement cumulé. Périmètre école présent ; vérifier appartenance active, cohérence des FK et changement de school_id. Chemin historique ou helper à comparer au modèle v4 ; pas de preuve de parité.

#### Politique 47 — bus_assignments / v4_tenant_boundary

- Opération : ALL ; mode : RESTRICTIVE ; rôles : `{authenticated}`.
- USING :
```sql
(( SELECT is_platform_admin() AS is_platform_admin) OR v4_is_member(school_id))
```
- WITH CHECK :
```sql
(( SELECT is_platform_admin() AS is_platform_admin) OR v4_is_member(school_id))
```
- Évaluation : Garde AND avec les autres restrictions applicables ; ne confère aucun accès seule. Couvre SELECT/INSERT/UPDATE/DELETE ; DELETE dépend de USING, pas de WITH CHECK. Périmètre école présent ; vérifier appartenance active, cohérence des FK et changement de school_id.

#### Politique 48 — bus_lines / P0 managers delete bus_lines

- Opération : DELETE ; mode : PERMISSIVE ; rôles : `{public}`.
- USING :
```sql
is_school_manager(school_id)
```
- WITH CHECK :
```sql
-- absent
```
- Évaluation : PUBLIC inclut anon ; vérifier grants et refus des helpers sans identité. Une restriction TO authenticated ne couvre pas anon. Autorisation OR avec les autres permissives applicables ; vérifier élargissement cumulé. Périmètre école présent ; vérifier appartenance active, cohérence des FK et changement de school_id. Chemin historique ou helper à comparer au modèle v4 ; pas de preuve de parité.

#### Politique 49 — bus_lines / P0 managers insert bus_lines

- Opération : INSERT ; mode : PERMISSIVE ; rôles : `{public}`.
- USING :
```sql
-- absent
```
- WITH CHECK :
```sql
is_school_manager(school_id)
```
- Évaluation : PUBLIC inclut anon ; vérifier grants et refus des helpers sans identité. Une restriction TO authenticated ne couvre pas anon. Autorisation OR avec les autres permissives applicables ; vérifier élargissement cumulé. Périmètre école présent ; vérifier appartenance active, cohérence des FK et changement de school_id. Chemin historique ou helper à comparer au modèle v4 ; pas de preuve de parité.

#### Politique 50 — bus_lines / P0 managers update bus_lines

- Opération : UPDATE ; mode : PERMISSIVE ; rôles : `{public}`.
- USING :
```sql
is_school_manager(school_id)
```
- WITH CHECK :
```sql
is_school_manager(school_id)
```
- Évaluation : PUBLIC inclut anon ; vérifier grants et refus des helpers sans identité. Une restriction TO authenticated ne couvre pas anon. Autorisation OR avec les autres permissives applicables ; vérifier élargissement cumulé. Périmètre école présent ; vérifier appartenance active, cohérence des FK et changement de school_id. Chemin historique ou helper à comparer au modèle v4 ; pas de preuve de parité.

#### Politique 51 — bus_lines / P0 staff read bus_lines

- Opération : SELECT ; mode : PERMISSIVE ; rôles : `{public}`.
- USING :
```sql
(is_super_admin() OR is_school_staff(school_id))
```
- WITH CHECK :
```sql
-- absent
```
- Évaluation : PUBLIC inclut anon ; vérifier grants et refus des helpers sans identité. Une restriction TO authenticated ne couvre pas anon. Autorisation OR avec les autres permissives applicables ; vérifier élargissement cumulé. Périmètre école présent ; vérifier appartenance active, cohérence des FK et changement de school_id. Chemin historique ou helper à comparer au modèle v4 ; pas de preuve de parité.

#### Politique 52 — bus_lines / v4_tenant_boundary

- Opération : ALL ; mode : RESTRICTIVE ; rôles : `{authenticated}`.
- USING :
```sql
(( SELECT is_platform_admin() AS is_platform_admin) OR v4_is_member(school_id))
```
- WITH CHECK :
```sql
(( SELECT is_platform_admin() AS is_platform_admin) OR v4_is_member(school_id))
```
- Évaluation : Garde AND avec les autres restrictions applicables ; ne confère aucun accès seule. Couvre SELECT/INSERT/UPDATE/DELETE ; DELETE dépend de USING, pas de WITH CHECK. Périmètre école présent ; vérifier appartenance active, cohérence des FK et changement de school_id.

#### Politique 53 — bus_stops / P0 managers delete bus_stops

- Opération : DELETE ; mode : PERMISSIVE ; rôles : `{public}`.
- USING :
```sql
is_school_manager(school_id)
```
- WITH CHECK :
```sql
-- absent
```
- Évaluation : PUBLIC inclut anon ; vérifier grants et refus des helpers sans identité. Une restriction TO authenticated ne couvre pas anon. Autorisation OR avec les autres permissives applicables ; vérifier élargissement cumulé. Périmètre école présent ; vérifier appartenance active, cohérence des FK et changement de school_id. Chemin historique ou helper à comparer au modèle v4 ; pas de preuve de parité.

#### Politique 54 — bus_stops / P0 managers insert bus_stops

- Opération : INSERT ; mode : PERMISSIVE ; rôles : `{public}`.
- USING :
```sql
-- absent
```
- WITH CHECK :
```sql
is_school_manager(school_id)
```
- Évaluation : PUBLIC inclut anon ; vérifier grants et refus des helpers sans identité. Une restriction TO authenticated ne couvre pas anon. Autorisation OR avec les autres permissives applicables ; vérifier élargissement cumulé. Périmètre école présent ; vérifier appartenance active, cohérence des FK et changement de school_id. Chemin historique ou helper à comparer au modèle v4 ; pas de preuve de parité.

#### Politique 55 — bus_stops / P0 managers update bus_stops

- Opération : UPDATE ; mode : PERMISSIVE ; rôles : `{public}`.
- USING :
```sql
is_school_manager(school_id)
```
- WITH CHECK :
```sql
is_school_manager(school_id)
```
- Évaluation : PUBLIC inclut anon ; vérifier grants et refus des helpers sans identité. Une restriction TO authenticated ne couvre pas anon. Autorisation OR avec les autres permissives applicables ; vérifier élargissement cumulé. Périmètre école présent ; vérifier appartenance active, cohérence des FK et changement de school_id. Chemin historique ou helper à comparer au modèle v4 ; pas de preuve de parité.

#### Politique 56 — bus_stops / P0 staff read bus_stops

- Opération : SELECT ; mode : PERMISSIVE ; rôles : `{public}`.
- USING :
```sql
(is_super_admin() OR is_school_staff(school_id))
```
- WITH CHECK :
```sql
-- absent
```
- Évaluation : PUBLIC inclut anon ; vérifier grants et refus des helpers sans identité. Une restriction TO authenticated ne couvre pas anon. Autorisation OR avec les autres permissives applicables ; vérifier élargissement cumulé. Périmètre école présent ; vérifier appartenance active, cohérence des FK et changement de school_id. Chemin historique ou helper à comparer au modèle v4 ; pas de preuve de parité.

#### Politique 57 — bus_stops / v4_tenant_boundary

- Opération : ALL ; mode : RESTRICTIVE ; rôles : `{authenticated}`.
- USING :
```sql
(( SELECT is_platform_admin() AS is_platform_admin) OR v4_is_member(school_id))
```
- WITH CHECK :
```sql
(( SELECT is_platform_admin() AS is_platform_admin) OR v4_is_member(school_id))
```
- Évaluation : Garde AND avec les autres restrictions applicables ; ne confère aucun accès seule. Couvre SELECT/INSERT/UPDATE/DELETE ; DELETE dépend de USING, pas de WITH CHECK. Périmètre école présent ; vérifier appartenance active, cohérence des FK et changement de school_id.

#### Politique 58 — canteen_attendance / P0 managers delete canteen_attendance

- Opération : DELETE ; mode : PERMISSIVE ; rôles : `{public}`.
- USING :
```sql
is_school_manager(school_id)
```
- WITH CHECK :
```sql
-- absent
```
- Évaluation : PUBLIC inclut anon ; vérifier grants et refus des helpers sans identité. Une restriction TO authenticated ne couvre pas anon. Autorisation OR avec les autres permissives applicables ; vérifier élargissement cumulé. Périmètre école présent ; vérifier appartenance active, cohérence des FK et changement de school_id. Chemin historique ou helper à comparer au modèle v4 ; pas de preuve de parité.

#### Politique 59 — canteen_attendance / P0 managers insert canteen_attendance

- Opération : INSERT ; mode : PERMISSIVE ; rôles : `{public}`.
- USING :
```sql
-- absent
```
- WITH CHECK :
```sql
is_school_manager(school_id)
```
- Évaluation : PUBLIC inclut anon ; vérifier grants et refus des helpers sans identité. Une restriction TO authenticated ne couvre pas anon. Autorisation OR avec les autres permissives applicables ; vérifier élargissement cumulé. Périmètre école présent ; vérifier appartenance active, cohérence des FK et changement de school_id. Chemin historique ou helper à comparer au modèle v4 ; pas de preuve de parité.

#### Politique 60 — canteen_attendance / P0 managers update canteen_attendance

- Opération : UPDATE ; mode : PERMISSIVE ; rôles : `{public}`.
- USING :
```sql
is_school_manager(school_id)
```
- WITH CHECK :
```sql
is_school_manager(school_id)
```
- Évaluation : PUBLIC inclut anon ; vérifier grants et refus des helpers sans identité. Une restriction TO authenticated ne couvre pas anon. Autorisation OR avec les autres permissives applicables ; vérifier élargissement cumulé. Périmètre école présent ; vérifier appartenance active, cohérence des FK et changement de school_id. Chemin historique ou helper à comparer au modèle v4 ; pas de preuve de parité.

### Synthèse B1

41 permissives ; 19 restrictives ; 27 ciblent PUBLIC. Points prioritaires : academic_years DELETE potentiellement large, approval_requests ALL potentiellement large, attendance historique et restrictions v4, audit_logs insertion directe, gardes authenticated ne couvrant pas anon. Aucun exploit démontré. La table canteen_attendance est partiellement couverte à la frontière du lot.

### REF-004-B2 — Politiques 61 à 120

#### Politique 61 — canteen_attendance / P0 staff read canteen_attendance

- Opération : SELECT ; mode : PERMISSIVE ; rôles : `{public}`.
- USING :
```sql
(is_super_admin() OR is_school_staff(school_id))
```
- WITH CHECK :
```sql
-- absent
```
- Évaluation : Permission OR avec les autres permissives applicables. PUBLIC inclut anon ; vérifier grants et refus sans identité, les restrictions authenticated ne couvrent pas anon. Périmètre école explicite ; tester changement de tenant et FK croisées. Helper historique à comparer à v4. Exception plateforme ; vérifier autorité et traçabilité.

#### Politique 62 — canteen_attendance / v4_tenant_boundary

- Opération : ALL ; mode : RESTRICTIVE ; rôles : `{authenticated}`.
- USING :
```sql
(( SELECT is_platform_admin() AS is_platform_admin) OR v4_is_member(school_id))
```
- WITH CHECK :
```sql
(( SELECT is_platform_admin() AS is_platform_admin) OR v4_is_member(school_id))
```
- Évaluation : Restriction AND, ne confère aucun accès seule. ALL couvre les quatre opérations ; DELETE dépend de USING. Périmètre école explicite ; tester changement de tenant et FK croisées. Exception plateforme ; vérifier autorité et traçabilité. Adhésion v4 ; ne garantit pas à elle seule la permission métier.

#### Politique 63 — canteen_menus / v3_tenant_manager_write

- Opération : ALL ; mode : PERMISSIVE ; rôles : `{authenticated}`.
- USING :
```sql
(is_platform_admin() OR has_school_role(school_id, ARRAY['owner'::text, 'director'::text, 'pedagogic_director'::text, 'school_admin'::text, 'staff'::text]))
```
- WITH CHECK :
```sql
(is_platform_admin() OR has_school_role(school_id, ARRAY['owner'::text, 'director'::text, 'pedagogic_director'::text, 'school_admin'::text, 'staff'::text]))
```
- Évaluation : Permission OR avec les autres permissives applicables. ALL couvre les quatre opérations ; DELETE dépend de USING. Périmètre école explicite ; tester changement de tenant et FK croisées. Helper historique à comparer à v4. Exception plateforme ; vérifier autorité et traçabilité.

#### Politique 64 — canteen_menus / v3_tenant_staff_read

- Opération : SELECT ; mode : PERMISSIVE ; rôles : `{authenticated}`.
- USING :
```sql
(is_platform_admin() OR has_school_membership(school_id))
```
- WITH CHECK :
```sql
-- absent
```
- Évaluation : Permission OR avec les autres permissives applicables. Périmètre école explicite ; tester changement de tenant et FK croisées. Helper historique à comparer à v4. Exception plateforme ; vérifier autorité et traçabilité.

#### Politique 65 — canteen_menus / v4_module_guard

- Opération : ALL ; mode : RESTRICTIVE ; rôles : `{authenticated}`.
- USING :
```sql
(( SELECT is_platform_admin() AS is_platform_admin) OR v4_module_enabled(school_id, 'M08'::text))
```
- WITH CHECK :
```sql
(( SELECT is_platform_admin() AS is_platform_admin) OR v4_module_enabled(school_id, 'M08'::text))
```
- Évaluation : Restriction AND, ne confère aucun accès seule. ALL couvre les quatre opérations ; DELETE dépend de USING. Périmètre école explicite ; tester changement de tenant et FK croisées. Garde module ; tester désactivation et exception plateforme. Exception plateforme ; vérifier autorité et traçabilité.

#### Politique 66 — canteen_plans / P0 managers delete canteen_plans

- Opération : DELETE ; mode : PERMISSIVE ; rôles : `{public}`.
- USING :
```sql
is_school_manager(school_id)
```
- WITH CHECK :
```sql
-- absent
```
- Évaluation : Permission OR avec les autres permissives applicables. PUBLIC inclut anon ; vérifier grants et refus sans identité, les restrictions authenticated ne couvrent pas anon. Périmètre école explicite ; tester changement de tenant et FK croisées. Helper historique à comparer à v4.

#### Politique 67 — canteen_plans / P0 managers insert canteen_plans

- Opération : INSERT ; mode : PERMISSIVE ; rôles : `{public}`.
- USING :
```sql
-- absent
```
- WITH CHECK :
```sql
is_school_manager(school_id)
```
- Évaluation : Permission OR avec les autres permissives applicables. PUBLIC inclut anon ; vérifier grants et refus sans identité, les restrictions authenticated ne couvrent pas anon. Périmètre école explicite ; tester changement de tenant et FK croisées. Helper historique à comparer à v4.

#### Politique 68 — canteen_plans / P0 managers update canteen_plans

- Opération : UPDATE ; mode : PERMISSIVE ; rôles : `{public}`.
- USING :
```sql
is_school_manager(school_id)
```
- WITH CHECK :
```sql
is_school_manager(school_id)
```
- Évaluation : Permission OR avec les autres permissives applicables. PUBLIC inclut anon ; vérifier grants et refus sans identité, les restrictions authenticated ne couvrent pas anon. Périmètre école explicite ; tester changement de tenant et FK croisées. Helper historique à comparer à v4.

#### Politique 69 — canteen_plans / P0 staff read canteen_plans

- Opération : SELECT ; mode : PERMISSIVE ; rôles : `{public}`.
- USING :
```sql
(is_super_admin() OR is_school_staff(school_id))
```
- WITH CHECK :
```sql
-- absent
```
- Évaluation : Permission OR avec les autres permissives applicables. PUBLIC inclut anon ; vérifier grants et refus sans identité, les restrictions authenticated ne couvrent pas anon. Périmètre école explicite ; tester changement de tenant et FK croisées. Helper historique à comparer à v4. Exception plateforme ; vérifier autorité et traçabilité.

#### Politique 70 — canteen_plans / v4_tenant_boundary

- Opération : ALL ; mode : RESTRICTIVE ; rôles : `{authenticated}`.
- USING :
```sql
(( SELECT is_platform_admin() AS is_platform_admin) OR v4_is_member(school_id))
```
- WITH CHECK :
```sql
(( SELECT is_platform_admin() AS is_platform_admin) OR v4_is_member(school_id))
```
- Évaluation : Restriction AND, ne confère aucun accès seule. ALL couvre les quatre opérations ; DELETE dépend de USING. Périmètre école explicite ; tester changement de tenant et FK croisées. Exception plateforme ; vérifier autorité et traçabilité. Adhésion v4 ; ne garantit pas à elle seule la permission métier.

#### Politique 71 — canteen_reservations / v3_tenant_manager_write

- Opération : ALL ; mode : PERMISSIVE ; rôles : `{authenticated}`.
- USING :
```sql
(is_platform_admin() OR has_school_role(school_id, ARRAY['owner'::text, 'director'::text, 'pedagogic_director'::text, 'school_admin'::text, 'staff'::text]))
```
- WITH CHECK :
```sql
(is_platform_admin() OR has_school_role(school_id, ARRAY['owner'::text, 'director'::text, 'pedagogic_director'::text, 'school_admin'::text, 'staff'::text]))
```
- Évaluation : Permission OR avec les autres permissives applicables. ALL couvre les quatre opérations ; DELETE dépend de USING. Périmètre école explicite ; tester changement de tenant et FK croisées. Helper historique à comparer à v4. Exception plateforme ; vérifier autorité et traçabilité.

#### Politique 72 — canteen_reservations / v3_tenant_staff_read

- Opération : SELECT ; mode : PERMISSIVE ; rôles : `{authenticated}`.
- USING :
```sql
(is_platform_admin() OR has_school_membership(school_id))
```
- WITH CHECK :
```sql
-- absent
```
- Évaluation : Permission OR avec les autres permissives applicables. Périmètre école explicite ; tester changement de tenant et FK croisées. Helper historique à comparer à v4. Exception plateforme ; vérifier autorité et traçabilité.

#### Politique 73 — canteen_reservations / v4_module_guard

- Opération : ALL ; mode : RESTRICTIVE ; rôles : `{authenticated}`.
- USING :
```sql
(( SELECT is_platform_admin() AS is_platform_admin) OR v4_module_enabled(school_id, 'M08'::text))
```
- WITH CHECK :
```sql
(( SELECT is_platform_admin() AS is_platform_admin) OR v4_module_enabled(school_id, 'M08'::text))
```
- Évaluation : Restriction AND, ne confère aucun accès seule. ALL couvre les quatre opérations ; DELETE dépend de USING. Périmètre école explicite ; tester changement de tenant et FK croisées. Garde module ; tester désactivation et exception plateforme. Exception plateforme ; vérifier autorité et traçabilité.

#### Politique 74 — class_subject_coefficients / v3_csc_tenant

- Opération : ALL ; mode : PERMISSIVE ; rôles : `{authenticated}`.
- USING :
```sql
(is_platform_admin() OR has_school_membership(school_id))
```
- WITH CHECK :
```sql
(is_platform_admin() OR is_school_owner(school_id) OR has_school_role(school_id, ARRAY['owner'::text, 'director'::text, 'pedagogic_director'::text, 'school_admin'::text]))
```
- Évaluation : Permission OR avec les autres permissives applicables. ALL couvre les quatre opérations ; DELETE dépend de USING. Périmètre école explicite ; tester changement de tenant et FK croisées. Helper historique à comparer à v4. Exception plateforme ; vérifier autorité et traçabilité. P1 candidat : adhésion potentiellement suffisante pour DELETE ; vérifier restrictions et grants.

#### Politique 75 — class_subjects / P0 managers delete class_subjects

- Opération : DELETE ; mode : PERMISSIVE ; rôles : `{public}`.
- USING :
```sql
is_school_manager(school_id)
```
- WITH CHECK :
```sql
-- absent
```
- Évaluation : Permission OR avec les autres permissives applicables. PUBLIC inclut anon ; vérifier grants et refus sans identité, les restrictions authenticated ne couvrent pas anon. Périmètre école explicite ; tester changement de tenant et FK croisées. Helper historique à comparer à v4.

#### Politique 76 — class_subjects / P0 managers insert class_subjects

- Opération : INSERT ; mode : PERMISSIVE ; rôles : `{public}`.
- USING :
```sql
-- absent
```
- WITH CHECK :
```sql
is_school_manager(school_id)
```
- Évaluation : Permission OR avec les autres permissives applicables. PUBLIC inclut anon ; vérifier grants et refus sans identité, les restrictions authenticated ne couvrent pas anon. Périmètre école explicite ; tester changement de tenant et FK croisées. Helper historique à comparer à v4.

#### Politique 77 — class_subjects / P0 managers update class_subjects

- Opération : UPDATE ; mode : PERMISSIVE ; rôles : `{public}`.
- USING :
```sql
is_school_manager(school_id)
```
- WITH CHECK :
```sql
is_school_manager(school_id)
```
- Évaluation : Permission OR avec les autres permissives applicables. PUBLIC inclut anon ; vérifier grants et refus sans identité, les restrictions authenticated ne couvrent pas anon. Périmètre école explicite ; tester changement de tenant et FK croisées. Helper historique à comparer à v4.

#### Politique 78 — class_subjects / P0 staff read class_subjects

- Opération : SELECT ; mode : PERMISSIVE ; rôles : `{public}`.
- USING :
```sql
(is_super_admin() OR is_school_staff(school_id))
```
- WITH CHECK :
```sql
-- absent
```
- Évaluation : Permission OR avec les autres permissives applicables. PUBLIC inclut anon ; vérifier grants et refus sans identité, les restrictions authenticated ne couvrent pas anon. Périmètre école explicite ; tester changement de tenant et FK croisées. Helper historique à comparer à v4. Exception plateforme ; vérifier autorité et traçabilité.

#### Politique 79 — class_subjects / v4_tenant_boundary

- Opération : ALL ; mode : RESTRICTIVE ; rôles : `{authenticated}`.
- USING :
```sql
(( SELECT is_platform_admin() AS is_platform_admin) OR v4_is_member(school_id))
```
- WITH CHECK :
```sql
(( SELECT is_platform_admin() AS is_platform_admin) OR v4_is_member(school_id))
```
- Évaluation : Restriction AND, ne confère aucun accès seule. ALL couvre les quatre opérations ; DELETE dépend de USING. Périmètre école explicite ; tester changement de tenant et FK croisées. Exception plateforme ; vérifier autorité et traçabilité. Adhésion v4 ; ne garantit pas à elle seule la permission métier.

#### Politique 80 — classes / School members can delete classes

- Opération : DELETE ; mode : PERMISSIVE ; rôles : `{public}`.
- USING :
```sql
is_school_member(school_id)
```
- WITH CHECK :
```sql
-- absent
```
- Évaluation : Permission OR avec les autres permissives applicables. PUBLIC inclut anon ; vérifier grants et refus sans identité, les restrictions authenticated ne couvrent pas anon. Périmètre école explicite ; tester changement de tenant et FK croisées.

#### Politique 81 — classes / School members can insert classes

- Opération : INSERT ; mode : PERMISSIVE ; rôles : `{public}`.
- USING :
```sql
-- absent
```
- WITH CHECK :
```sql
is_school_member(school_id)
```
- Évaluation : Permission OR avec les autres permissives applicables. PUBLIC inclut anon ; vérifier grants et refus sans identité, les restrictions authenticated ne couvrent pas anon. Périmètre école explicite ; tester changement de tenant et FK croisées.

#### Politique 82 — classes / School members can read classes

- Opération : SELECT ; mode : PERMISSIVE ; rôles : `{public}`.
- USING :
```sql
(is_super_admin() OR is_school_member(school_id))
```
- WITH CHECK :
```sql
-- absent
```
- Évaluation : Permission OR avec les autres permissives applicables. PUBLIC inclut anon ; vérifier grants et refus sans identité, les restrictions authenticated ne couvrent pas anon. Périmètre école explicite ; tester changement de tenant et FK croisées. Exception plateforme ; vérifier autorité et traçabilité.

#### Politique 83 — classes / School members can update classes

- Opération : UPDATE ; mode : PERMISSIVE ; rôles : `{public}`.
- USING :
```sql
is_school_member(school_id)
```
- WITH CHECK :
```sql
is_school_member(school_id)
```
- Évaluation : Permission OR avec les autres permissives applicables. PUBLIC inclut anon ; vérifier grants et refus sans identité, les restrictions authenticated ne couvrent pas anon. Périmètre école explicite ; tester changement de tenant et FK croisées.

#### Politique 84 — classes / v4_management_write

- Opération : ALL ; mode : PERMISSIVE ; rôles : `{authenticated}`.
- USING :
```sql
(is_platform_admin() OR v4_is_management(school_id))
```
- WITH CHECK :
```sql
(is_platform_admin() OR v4_is_management(school_id))
```
- Évaluation : Permission OR avec les autres permissives applicables. ALL couvre les quatre opérations ; DELETE dépend de USING. Périmètre école explicite ; tester changement de tenant et FK croisées. Exception plateforme ; vérifier autorité et traçabilité.

#### Politique 85 — classes / v4_member_read

- Opération : SELECT ; mode : PERMISSIVE ; rôles : `{authenticated}`.
- USING :
```sql
(is_platform_admin() OR v4_is_member(school_id))
```
- WITH CHECK :
```sql
-- absent
```
- Évaluation : Permission OR avec les autres permissives applicables. Périmètre école explicite ; tester changement de tenant et FK croisées. Exception plateforme ; vérifier autorité et traçabilité. Adhésion v4 ; ne garantit pas à elle seule la permission métier.

#### Politique 86 — classes / v4_tenant_boundary

- Opération : ALL ; mode : RESTRICTIVE ; rôles : `{authenticated}`.
- USING :
```sql
(( SELECT is_platform_admin() AS is_platform_admin) OR v4_is_member(school_id))
```
- WITH CHECK :
```sql
(( SELECT is_platform_admin() AS is_platform_admin) OR v4_is_member(school_id))
```
- Évaluation : Restriction AND, ne confère aucun accès seule. ALL couvre les quatre opérations ; DELETE dépend de USING. Périmètre école explicite ; tester changement de tenant et FK croisées. Exception plateforme ; vérifier autorité et traçabilité. Adhésion v4 ; ne garantit pas à elle seule la permission métier.

#### Politique 87 — classes / v4_write_guard_del

- Opération : DELETE ; mode : RESTRICTIVE ; rôles : `{authenticated}`.
- USING :
```sql
(is_platform_admin() OR v4_is_management(school_id))
```
- WITH CHECK :
```sql
-- absent
```
- Évaluation : Restriction AND, ne confère aucun accès seule. Périmètre école explicite ; tester changement de tenant et FK croisées. Exception plateforme ; vérifier autorité et traçabilité.

#### Politique 88 — classes / v4_write_guard_ins

- Opération : INSERT ; mode : RESTRICTIVE ; rôles : `{authenticated}`.
- USING :
```sql
-- absent
```
- WITH CHECK :
```sql
(is_platform_admin() OR v4_is_management(school_id))
```
- Évaluation : Restriction AND, ne confère aucun accès seule. Périmètre école explicite ; tester changement de tenant et FK croisées. Exception plateforme ; vérifier autorité et traçabilité.

#### Politique 89 — classes / v4_write_guard_upd

- Opération : UPDATE ; mode : RESTRICTIVE ; rôles : `{authenticated}`.
- USING :
```sql
(is_platform_admin() OR v4_is_management(school_id))
```
- WITH CHECK :
```sql
(is_platform_admin() OR v4_is_management(school_id))
```
- Évaluation : Restriction AND, ne confère aucun accès seule. Périmètre école explicite ; tester changement de tenant et FK croisées. Exception plateforme ; vérifier autorité et traçabilité.

#### Politique 90 — competency_assessments / v3_competency_access

- Opération : ALL ; mode : PERMISSIVE ; rôles : `{authenticated}`.
- USING :
```sql
(is_platform_admin() OR is_student_self(student_id) OR is_parent_of_student(student_id) OR has_school_role(school_id, ARRAY['owner'::text, 'director'::text, 'pedagogic_director'::text, 'school_admin'::text, 'teacher'::text]))
```
- WITH CHECK :
```sql
(is_platform_admin() OR has_school_role(school_id, ARRAY['owner'::text, 'director'::text, 'pedagogic_director'::text, 'school_admin'::text, 'teacher'::text]))
```
- Évaluation : Permission OR avec les autres permissives applicables. ALL couvre les quatre opérations ; DELETE dépend de USING. Périmètre école explicite ; tester changement de tenant et FK croisées. Lien famille/élève ; tester relation active et cohérence du tenant. Helper historique à comparer à v4. Exception plateforme ; vérifier autorité et traçabilité.

#### Politique 91 — competency_assessments / v4_module_guard

- Opération : ALL ; mode : RESTRICTIVE ; rôles : `{authenticated}`.
- USING :
```sql
(( SELECT is_platform_admin() AS is_platform_admin) OR v4_module_enabled(school_id, 'M03'::text))
```
- WITH CHECK :
```sql
(( SELECT is_platform_admin() AS is_platform_admin) OR v4_module_enabled(school_id, 'M03'::text))
```
- Évaluation : Restriction AND, ne confère aucun accès seule. ALL couvre les quatre opérations ; DELETE dépend de USING. Périmètre école explicite ; tester changement de tenant et FK croisées. Garde module ; tester désactivation et exception plateforme. Exception plateforme ; vérifier autorité et traçabilité.

#### Politique 92 — delegations / delegations_guard_delete

- Opération : DELETE ; mode : RESTRICTIVE ; rôles : `{authenticated}`.
- USING :
```sql
false
```
- WITH CHECK :
```sql
-- absent
```
- Évaluation : Restriction AND, ne confère aucun accès seule.

#### Politique 93 — delegations / delegations_guard_insert

- Opération : INSERT ; mode : RESTRICTIVE ; rôles : `{authenticated}`.
- USING :
```sql
-- absent
```
- WITH CHECK :
```sql
((is_platform_admin() OR (delegator_user_id = auth.uid()) OR is_strict_school_owner(school_id)) AND (delegator_user_id <> delegate_user_id) AND (cardinality(v4_direct_roles(school_id, delegate_user_id)) > 0) AND (cardinality(granted_permissions) > 0) AND (NOT (EXISTS ( SELECT 1
   FROM unnest(delegations.granted_permissions) g(g)
  WHERE ((g.g IS NULL) OR (lower(btrim(regexp_replace(g.g, '^role:'::text, ''::text))) = ANY (ARRAY['owner'::text, 'super_admin'::text])) OR (NOT (regexp_replace(g.g, '^role:'::text, ''::text) = ANY (v4_direct_roles(delegations.school_id, delegations.delegator_user_id)))))))))
```
- Évaluation : Restriction AND, ne confère aucun accès seule. Périmètre école explicite ; tester changement de tenant et FK croisées. Identité liée à auth.uid ; vérifier champs modifiables et absence de session. Exception plateforme ; vérifier autorité et traçabilité.

#### Politique 94 — delegations / delegations_guard_update

- Opération : UPDATE ; mode : RESTRICTIVE ; rôles : `{authenticated}`.
- USING :
```sql
(is_platform_admin() OR (delegator_user_id = auth.uid()) OR is_strict_school_owner(school_id))
```
- WITH CHECK :
```sql
((is_platform_admin() OR (delegator_user_id = auth.uid()) OR is_strict_school_owner(school_id)) AND ((status = 'revoked'::delegation_status) OR ((delegator_user_id <> delegate_user_id) AND (cardinality(v4_direct_roles(school_id, delegate_user_id)) > 0) AND (cardinality(granted_permissions) > 0) AND (NOT (EXISTS ( SELECT 1
   FROM unnest(delegations.granted_permissions) g(g)
  WHERE ((g.g IS NULL) OR (lower(btrim(regexp_replace(g.g, '^role:'::text, ''::text))) = ANY (ARRAY['owner'::text, 'super_admin'::text])) OR (NOT (regexp_replace(g.g, '^role:'::text, ''::text) = ANY (v4_direct_roles(delegations.school_id, delegations.delegator_user_id)))))))))))
```
- Évaluation : Restriction AND, ne confère aucun accès seule. Périmètre école explicite ; tester changement de tenant et FK croisées. Identité liée à auth.uid ; vérifier champs modifiables et absence de session. Exception plateforme ; vérifier autorité et traçabilité.

#### Politique 95 — delegations / v3_delegations_access

- Opération : ALL ; mode : PERMISSIVE ; rôles : `{authenticated}`.
- USING :
```sql
(is_platform_admin() OR is_school_owner(school_id) OR (delegator_user_id = auth.uid()) OR (delegate_user_id = auth.uid()))
```
- WITH CHECK :
```sql
(is_platform_admin() OR is_school_owner(school_id) OR (delegator_user_id = auth.uid()))
```
- Évaluation : Permission OR avec les autres permissives applicables. ALL couvre les quatre opérations ; DELETE dépend de USING. Périmètre école explicite ; tester changement de tenant et FK croisées. Identité liée à auth.uid ; vérifier champs modifiables et absence de session. Exception plateforme ; vérifier autorité et traçabilité. P0 candidat : mutation du référentiel d'autorité ; tester auto-attribution, changement de rôle et délégation.

#### Politique 96 — discipline_events / v3_discipline_access

- Opération : ALL ; mode : PERMISSIVE ; rôles : `{authenticated}`.
- USING :
```sql
(is_platform_admin() OR is_student_self(student_id) OR is_parent_of_student(student_id) OR has_school_role(school_id, ARRAY['owner'::text, 'director'::text, 'pedagogic_director'::text, 'school_admin'::text, 'teacher'::text, 'staff'::text]))
```
- WITH CHECK :
```sql
(is_platform_admin() OR has_school_role(school_id, ARRAY['owner'::text, 'director'::text, 'pedagogic_director'::text, 'school_admin'::text, 'teacher'::text, 'staff'::text]))
```
- Évaluation : Permission OR avec les autres permissives applicables. ALL couvre les quatre opérations ; DELETE dépend de USING. Périmètre école explicite ; tester changement de tenant et FK croisées. Lien famille/élève ; tester relation active et cohérence du tenant. Helper historique à comparer à v4. Exception plateforme ; vérifier autorité et traçabilité.

#### Politique 97 — discipline_events / v4_module_guard

- Opération : ALL ; mode : RESTRICTIVE ; rôles : `{authenticated}`.
- USING :
```sql
(( SELECT is_platform_admin() AS is_platform_admin) OR v4_module_enabled(school_id, 'M04'::text))
```
- WITH CHECK :
```sql
(( SELECT is_platform_admin() AS is_platform_admin) OR v4_module_enabled(school_id, 'M04'::text))
```
- Évaluation : Restriction AND, ne confère aucun accès seule. ALL couvre les quatre opérations ; DELETE dépend de USING. Périmètre école explicite ; tester changement de tenant et FK croisées. Garde module ; tester désactivation et exception plateforme. Exception plateforme ; vérifier autorité et traçabilité.

#### Politique 98 — enrollments / v3_enrollments_access

- Opération : ALL ; mode : PERMISSIVE ; rôles : `{authenticated}`.
- USING :
```sql
(is_platform_admin() OR is_parent_of_student(student_id) OR is_student_self(student_id) OR has_school_role(school_id, ARRAY['owner'::text, 'director'::text, 'pedagogic_director'::text, 'school_admin'::text, 'teacher'::text, 'finance'::text, 'staff'::text]))
```
- WITH CHECK :
```sql
(is_platform_admin() OR has_school_role(school_id, ARRAY['owner'::text, 'director'::text, 'pedagogic_director'::text, 'school_admin'::text, 'staff'::text]))
```
- Évaluation : Permission OR avec les autres permissives applicables. ALL couvre les quatre opérations ; DELETE dépend de USING. Périmètre école explicite ; tester changement de tenant et FK croisées. Lien famille/élève ; tester relation active et cohérence du tenant. Helper historique à comparer à v4. Exception plateforme ; vérifier autorité et traçabilité.

#### Politique 99 — enrollments / v4_enrollments_scope

- Opération : SELECT ; mode : RESTRICTIVE ; rôles : `{authenticated}`.
- USING :
```sql
(is_platform_admin() OR v4_is_office_staff(school_id) OR v4_teacher_can(school_id, class_id, NULL::uuid) OR is_parent_of_student(student_id) OR is_student_self(student_id))
```
- WITH CHECK :
```sql
-- absent
```
- Évaluation : Restriction AND, ne confère aucun accès seule. Périmètre école explicite ; tester changement de tenant et FK croisées. Lien famille/élève ; tester relation active et cohérence du tenant. Affectation enseignant ; tester classe/matière étrangère. Exception plateforme ; vérifier autorité et traçabilité.

#### Politique 100 — enrollments / v4_enrollments_write

- Opération : ALL ; mode : PERMISSIVE ; rôles : `{authenticated}`.
- USING :
```sql
v4_has_role(school_id, ARRAY['owner'::text, 'director'::text, 'pedagogic_director'::text, 'school_admin'::text, 'secretary'::text, 'admissions'::text])
```
- WITH CHECK :
```sql
v4_has_role(school_id, ARRAY['owner'::text, 'director'::text, 'pedagogic_director'::text, 'school_admin'::text, 'secretary'::text, 'admissions'::text])
```
- Évaluation : Permission OR avec les autres permissives applicables. ALL couvre les quatre opérations ; DELETE dépend de USING. Périmètre école explicite ; tester changement de tenant et FK croisées. Rôles v4 explicites ; vérifier adhésion active et portée.

#### Politique 101 — evaluations / P0 managers delete evaluations

- Opération : DELETE ; mode : PERMISSIVE ; rôles : `{public}`.
- USING :
```sql
is_school_manager(school_id)
```
- WITH CHECK :
```sql
-- absent
```
- Évaluation : Permission OR avec les autres permissives applicables. PUBLIC inclut anon ; vérifier grants et refus sans identité, les restrictions authenticated ne couvrent pas anon. Périmètre école explicite ; tester changement de tenant et FK croisées. Helper historique à comparer à v4.

#### Politique 102 — evaluations / P0 managers insert evaluations

- Opération : INSERT ; mode : PERMISSIVE ; rôles : `{public}`.
- USING :
```sql
-- absent
```
- WITH CHECK :
```sql
is_school_manager(school_id)
```
- Évaluation : Permission OR avec les autres permissives applicables. PUBLIC inclut anon ; vérifier grants et refus sans identité, les restrictions authenticated ne couvrent pas anon. Périmètre école explicite ; tester changement de tenant et FK croisées. Helper historique à comparer à v4.

#### Politique 103 — evaluations / P0 managers update evaluations

- Opération : UPDATE ; mode : PERMISSIVE ; rôles : `{public}`.
- USING :
```sql
is_school_manager(school_id)
```
- WITH CHECK :
```sql
is_school_manager(school_id)
```
- Évaluation : Permission OR avec les autres permissives applicables. PUBLIC inclut anon ; vérifier grants et refus sans identité, les restrictions authenticated ne couvrent pas anon. Périmètre école explicite ; tester changement de tenant et FK croisées. Helper historique à comparer à v4.

#### Politique 104 — evaluations / P0 staff read evaluations

- Opération : SELECT ; mode : PERMISSIVE ; rôles : `{public}`.
- USING :
```sql
(is_super_admin() OR is_school_staff(school_id))
```
- WITH CHECK :
```sql
-- absent
```
- Évaluation : Permission OR avec les autres permissives applicables. PUBLIC inclut anon ; vérifier grants et refus sans identité, les restrictions authenticated ne couvrent pas anon. Périmètre école explicite ; tester changement de tenant et FK croisées. Helper historique à comparer à v4. Exception plateforme ; vérifier autorité et traçabilité.

#### Politique 105 — evaluations / v4_eval_guard_del

- Opération : DELETE ; mode : RESTRICTIVE ; rôles : `{authenticated}`.
- USING :
```sql
(is_platform_admin() OR v4_is_management(school_id))
```
- WITH CHECK :
```sql
-- absent
```
- Évaluation : Restriction AND, ne confère aucun accès seule. Périmètre école explicite ; tester changement de tenant et FK croisées. Exception plateforme ; vérifier autorité et traçabilité.

#### Politique 106 — evaluations / v4_eval_guard_ins

- Opération : INSERT ; mode : RESTRICTIVE ; rôles : `{authenticated}`.
- USING :
```sql
-- absent
```
- WITH CHECK :
```sql
v4_teacher_can(school_id, class_id, subject_id)
```
- Évaluation : Restriction AND, ne confère aucun accès seule. Périmètre école explicite ; tester changement de tenant et FK croisées. Affectation enseignant ; tester classe/matière étrangère.

#### Politique 107 — evaluations / v4_eval_guard_upd

- Opération : UPDATE ; mode : RESTRICTIVE ; rôles : `{authenticated}`.
- USING :
```sql
v4_teacher_can(school_id, class_id, subject_id)
```
- WITH CHECK :
```sql
v4_teacher_can(school_id, class_id, subject_id)
```
- Évaluation : Restriction AND, ne confère aucun accès seule. Périmètre école explicite ; tester changement de tenant et FK croisées. Affectation enseignant ; tester classe/matière étrangère.

#### Politique 108 — evaluations / v4_eval_read

- Opération : SELECT ; mode : PERMISSIVE ; rôles : `{authenticated}`.
- USING :
```sql
(is_platform_admin() OR v4_is_member(school_id))
```
- WITH CHECK :
```sql
-- absent
```
- Évaluation : Permission OR avec les autres permissives applicables. Périmètre école explicite ; tester changement de tenant et FK croisées. Exception plateforme ; vérifier autorité et traçabilité. Adhésion v4 ; ne garantit pas à elle seule la permission métier.

#### Politique 109 — evaluations / v4_eval_write

- Opération : ALL ; mode : PERMISSIVE ; rôles : `{authenticated}`.
- USING :
```sql
v4_teacher_can(school_id, class_id, subject_id)
```
- WITH CHECK :
```sql
v4_teacher_can(school_id, class_id, subject_id)
```
- Évaluation : Permission OR avec les autres permissives applicables. ALL couvre les quatre opérations ; DELETE dépend de USING. Périmètre école explicite ; tester changement de tenant et FK croisées. Affectation enseignant ; tester classe/matière étrangère.

#### Politique 110 — evaluations / v4_module_guard

- Opération : ALL ; mode : RESTRICTIVE ; rôles : `{authenticated}`.
- USING :
```sql
(( SELECT is_platform_admin() AS is_platform_admin) OR v4_module_enabled(school_id, 'M03'::text))
```
- WITH CHECK :
```sql
(( SELECT is_platform_admin() AS is_platform_admin) OR v4_module_enabled(school_id, 'M03'::text))
```
- Évaluation : Restriction AND, ne confère aucun accès seule. ALL couvre les quatre opérations ; DELETE dépend de USING. Périmètre école explicite ; tester changement de tenant et FK croisées. Garde module ; tester désactivation et exception plateforme. Exception plateforme ; vérifier autorité et traçabilité.

#### Politique 111 — evaluations / v4_tenant_boundary

- Opération : ALL ; mode : RESTRICTIVE ; rôles : `{authenticated}`.
- USING :
```sql
(( SELECT is_platform_admin() AS is_platform_admin) OR v4_is_member(school_id))
```
- WITH CHECK :
```sql
(( SELECT is_platform_admin() AS is_platform_admin) OR v4_is_member(school_id))
```
- Évaluation : Restriction AND, ne confère aucun accès seule. ALL couvre les quatre opérations ; DELETE dépend de USING. Périmètre école explicite ; tester changement de tenant et FK croisées. Exception plateforme ; vérifier autorité et traçabilité. Adhésion v4 ; ne garantit pas à elle seule la permission métier.

#### Politique 112 — fee_class_prices / P0 managers delete fee_class_prices

- Opération : DELETE ; mode : PERMISSIVE ; rôles : `{public}`.
- USING :
```sql
is_school_manager(school_id)
```
- WITH CHECK :
```sql
-- absent
```
- Évaluation : Permission OR avec les autres permissives applicables. PUBLIC inclut anon ; vérifier grants et refus sans identité, les restrictions authenticated ne couvrent pas anon. Périmètre école explicite ; tester changement de tenant et FK croisées. Helper historique à comparer à v4. P0 candidat : écriture financière potentielle ; vérifier blocage des écritures directes, RPC atomique et restrictions cumulées.

#### Politique 113 — fee_class_prices / P0 managers insert fee_class_prices

- Opération : INSERT ; mode : PERMISSIVE ; rôles : `{public}`.
- USING :
```sql
-- absent
```
- WITH CHECK :
```sql
is_school_manager(school_id)
```
- Évaluation : Permission OR avec les autres permissives applicables. PUBLIC inclut anon ; vérifier grants et refus sans identité, les restrictions authenticated ne couvrent pas anon. Périmètre école explicite ; tester changement de tenant et FK croisées. Helper historique à comparer à v4. P0 candidat : écriture financière potentielle ; vérifier blocage des écritures directes, RPC atomique et restrictions cumulées.

#### Politique 114 — fee_class_prices / P0 managers update fee_class_prices

- Opération : UPDATE ; mode : PERMISSIVE ; rôles : `{public}`.
- USING :
```sql
is_school_manager(school_id)
```
- WITH CHECK :
```sql
is_school_manager(school_id)
```
- Évaluation : Permission OR avec les autres permissives applicables. PUBLIC inclut anon ; vérifier grants et refus sans identité, les restrictions authenticated ne couvrent pas anon. Périmètre école explicite ; tester changement de tenant et FK croisées. Helper historique à comparer à v4. P0 candidat : écriture financière potentielle ; vérifier blocage des écritures directes, RPC atomique et restrictions cumulées.

#### Politique 115 — fee_class_prices / P0 staff read fee_class_prices

- Opération : SELECT ; mode : PERMISSIVE ; rôles : `{public}`.
- USING :
```sql
(is_super_admin() OR is_school_staff(school_id))
```
- WITH CHECK :
```sql
-- absent
```
- Évaluation : Permission OR avec les autres permissives applicables. PUBLIC inclut anon ; vérifier grants et refus sans identité, les restrictions authenticated ne couvrent pas anon. Périmètre école explicite ; tester changement de tenant et FK croisées. Helper historique à comparer à v4. Exception plateforme ; vérifier autorité et traçabilité.

#### Politique 116 — fee_class_prices / v1_finance_role_boundary

- Opération : ALL ; mode : PERMISSIVE ; rôles : `{authenticated}`.
- USING :
```sql
v4_has_role(school_id, ARRAY['finance'::text, 'school_admin'::text, 'director'::text])
```
- WITH CHECK :
```sql
v4_has_role(school_id, ARRAY['finance'::text, 'school_admin'::text, 'director'::text])
```
- Évaluation : Permission OR avec les autres permissives applicables. ALL couvre les quatre opérations ; DELETE dépend de USING. Périmètre école explicite ; tester changement de tenant et FK croisées. Rôles v4 explicites ; vérifier adhésion active et portée. P0 candidat : écriture financière potentielle ; vérifier blocage des écritures directes, RPC atomique et restrictions cumulées.

#### Politique 117 — fee_class_prices / v1_finance_staff_select

- Opération : SELECT ; mode : PERMISSIVE ; rôles : `{authenticated}`.
- USING :
```sql
v4_has_role(school_id, ARRAY['finance'::text, 'school_admin'::text, 'director'::text])
```
- WITH CHECK :
```sql
-- absent
```
- Évaluation : Permission OR avec les autres permissives applicables. Périmètre école explicite ; tester changement de tenant et FK croisées. Rôles v4 explicites ; vérifier adhésion active et portée.

#### Politique 118 — fee_class_prices / v4_tenant_boundary

- Opération : ALL ; mode : RESTRICTIVE ; rôles : `{authenticated}`.
- USING :
```sql
(( SELECT is_platform_admin() AS is_platform_admin) OR v4_is_member(school_id))
```
- WITH CHECK :
```sql
(( SELECT is_platform_admin() AS is_platform_admin) OR v4_is_member(school_id))
```
- Évaluation : Restriction AND, ne confère aucun accès seule. ALL couvre les quatre opérations ; DELETE dépend de USING. Périmètre école explicite ; tester changement de tenant et FK croisées. Exception plateforme ; vérifier autorité et traçabilité. Adhésion v4 ; ne garantit pas à elle seule la permission métier.

#### Politique 119 — fee_types / School members can delete fee_types

- Opération : DELETE ; mode : PERMISSIVE ; rôles : `{public}`.
- USING :
```sql
(EXISTS ( SELECT 1
   FROM user_profiles up
  WHERE ((up.user_id = auth.uid()) AND (up.school_id = fee_types.school_id))))
```
- WITH CHECK :
```sql
-- absent
```
- Évaluation : Permission OR avec les autres permissives applicables. PUBLIC inclut anon ; vérifier grants et refus sans identité, les restrictions authenticated ne couvrent pas anon. Périmètre école explicite ; tester changement de tenant et FK croisées. Helper historique à comparer à v4. Identité liée à auth.uid ; vérifier champs modifiables et absence de session. P0 candidat : écriture financière potentielle ; vérifier blocage des écritures directes, RPC atomique et restrictions cumulées.

#### Politique 120 — fee_types / School members can insert fee_types

- Opération : INSERT ; mode : PERMISSIVE ; rôles : `{public}`.
- USING :
```sql
-- absent
```
- WITH CHECK :
```sql
(EXISTS ( SELECT 1
   FROM user_profiles up
  WHERE ((up.user_id = auth.uid()) AND (up.school_id = fee_types.school_id))))
```
- Évaluation : Permission OR avec les autres permissives applicables. PUBLIC inclut anon ; vérifier grants et refus sans identité, les restrictions authenticated ne couvrent pas anon. Périmètre école explicite ; tester changement de tenant et FK croisées. Helper historique à comparer à v4. Identité liée à auth.uid ; vérifier champs modifiables et absence de session. P0 candidat : écriture financière potentielle ; vérifier blocage des écritures directes, RPC atomique et restrictions cumulées.

### REF-004-B3 — Politiques 121 à 180

#### Politique 121 — fee_types / School members can read fee_types

- Opération : SELECT ; mode : PERMISSIVE ; rôles : `{public}`.
- USING :
```sql
(is_super_admin() OR (EXISTS ( SELECT 1
   FROM user_profiles up
  WHERE ((up.user_id = auth.uid()) AND (up.school_id = fee_types.school_id)))))
```
- WITH CHECK :
```sql
-- absent
```
- Évaluation : Permission OR avec les autres permissives applicables. PUBLIC inclut anon ; vérifier grants et refus sans identité, les restrictions authenticated ne couvrent pas anon. Périmètre école explicite ; tester changement de tenant et FK croisées. Helper historique à comparer à v4. Identité liée à auth.uid ; vérifier champs modifiables et absence de session. Exception plateforme ; vérifier autorité et traçabilité.

#### Politique 122 — fee_types / School members can update fee_types

- Opération : UPDATE ; mode : PERMISSIVE ; rôles : `{public}`.
- USING :
```sql
(EXISTS ( SELECT 1
   FROM user_profiles up
  WHERE ((up.user_id = auth.uid()) AND (up.school_id = fee_types.school_id))))
```
- WITH CHECK :
```sql
-- absent
```
- Évaluation : Permission OR avec les autres permissives applicables. PUBLIC inclut anon ; vérifier grants et refus sans identité, les restrictions authenticated ne couvrent pas anon. WITH CHECK implicite reprend USING. Périmètre école explicite ; tester changement de tenant et FK croisées. Helper historique à comparer à v4. Identité liée à auth.uid ; vérifier champs modifiables et absence de session. P0 candidat : écriture financière potentielle ; vérifier blocage des écritures directes, RPC atomique et restrictions cumulées.

#### Politique 123 — fee_types / v1_finance_role_boundary

- Opération : ALL ; mode : PERMISSIVE ; rôles : `{authenticated}`.
- USING :
```sql
v4_has_role(school_id, ARRAY['finance'::text, 'school_admin'::text, 'director'::text])
```
- WITH CHECK :
```sql
v4_has_role(school_id, ARRAY['finance'::text, 'school_admin'::text, 'director'::text])
```
- Évaluation : Permission OR avec les autres permissives applicables. ALL couvre les quatre opérations ; DELETE dépend de USING. Périmètre école explicite ; tester changement de tenant et FK croisées. Rôles v4 explicites ; vérifier adhésion active et portée. P0 candidat : écriture financière potentielle ; vérifier blocage des écritures directes, RPC atomique et restrictions cumulées.

#### Politique 124 — fee_types / v1_finance_staff_select

- Opération : SELECT ; mode : PERMISSIVE ; rôles : `{authenticated}`.
- USING :
```sql
v4_has_role(school_id, ARRAY['finance'::text, 'school_admin'::text, 'director'::text])
```
- WITH CHECK :
```sql
-- absent
```
- Évaluation : Permission OR avec les autres permissives applicables. Périmètre école explicite ; tester changement de tenant et FK croisées. Rôles v4 explicites ; vérifier adhésion active et portée.

#### Politique 125 — fee_types / v4_tenant_boundary

- Opération : ALL ; mode : RESTRICTIVE ; rôles : `{authenticated}`.
- USING :
```sql
(( SELECT is_platform_admin() AS is_platform_admin) OR v4_is_member(school_id))
```
- WITH CHECK :
```sql
(( SELECT is_platform_admin() AS is_platform_admin) OR v4_is_member(school_id))
```
- Évaluation : Restriction AND, ne confère aucun accès seule. ALL couvre les quatre opérations ; DELETE dépend de USING. Périmètre école explicite ; tester changement de tenant et FK croisées. Exception plateforme ; vérifier autorité et traçabilité. Adhésion v4 ; ne garantit pas à elle seule la permission métier.

#### Politique 126 — grade_entries / v3_grade_entries_read

- Opération : SELECT ; mode : PERMISSIVE ; rôles : `{authenticated}`.
- USING :
```sql
(is_platform_admin() OR is_parent_of_student(student_id) OR is_student_self(student_id) OR has_school_role(school_id, ARRAY['owner'::text, 'director'::text, 'pedagogic_director'::text, 'school_admin'::text, 'teacher'::text, 'staff'::text]))
```
- WITH CHECK :
```sql
-- absent
```
- Évaluation : Permission OR avec les autres permissives applicables. Périmètre école explicite ; tester changement de tenant et FK croisées. Lien famille/élève ; tester relation active et cohérence du tenant. Helper historique à comparer à v4. Exception plateforme ; vérifier autorité et traçabilité.

#### Politique 127 — grade_entries / v3_grade_entries_write

- Opération : ALL ; mode : PERMISSIVE ; rôles : `{authenticated}`.
- USING :
```sql
(is_platform_admin() OR has_school_role(school_id, ARRAY['owner'::text, 'director'::text, 'pedagogic_director'::text, 'school_admin'::text, 'teacher'::text]))
```
- WITH CHECK :
```sql
(is_platform_admin() OR has_school_role(school_id, ARRAY['owner'::text, 'director'::text, 'pedagogic_director'::text, 'school_admin'::text, 'teacher'::text]))
```
- Évaluation : Permission OR avec les autres permissives applicables. ALL couvre les quatre opérations ; DELETE dépend de USING. Périmètre école explicite ; tester changement de tenant et FK croisées. Helper historique à comparer à v4. Exception plateforme ; vérifier autorité et traçabilité.

#### Politique 128 — grade_entries / v4_grade_entries_read_scope

- Opération : SELECT ; mode : RESTRICTIVE ; rôles : `{authenticated}`.
- USING :
```sql
(is_platform_admin() OR v4_has_role(school_id, ARRAY['owner'::text, 'director'::text, 'pedagogic_director'::text, 'school_admin'::text, 'secretary'::text]) OR (EXISTS ( SELECT 1
   FROM evaluations ev
  WHERE ((ev.id = grade_entries.evaluation_id) AND v4_teacher_can(ev.school_id, ev.class_id, ev.subject_id)))) OR is_parent_of_student(student_id) OR is_student_self(student_id))
```
- WITH CHECK :
```sql
-- absent
```
- Évaluation : Restriction AND, ne confère aucun accès seule. Périmètre école explicite ; tester changement de tenant et FK croisées. Lien famille/élève ; tester relation active et cohérence du tenant. Affectation enseignant ; tester classe/matière étrangère. Exception plateforme ; vérifier autorité et traçabilité. Rôles v4 explicites ; vérifier adhésion active et portée.

#### Politique 129 — grade_entries / v4_grade_entries_write_del

- Opération : DELETE ; mode : RESTRICTIVE ; rôles : `{authenticated}`.
- USING :
```sql
(is_platform_admin() OR v4_is_management(school_id))
```
- WITH CHECK :
```sql
-- absent
```
- Évaluation : Restriction AND, ne confère aucun accès seule. Périmètre école explicite ; tester changement de tenant et FK croisées. Exception plateforme ; vérifier autorité et traçabilité.

#### Politique 130 — grade_entries / v4_grade_entries_write_ins

- Opération : INSERT ; mode : RESTRICTIVE ; rôles : `{authenticated}`.
- USING :
```sql
-- absent
```
- WITH CHECK :
```sql
(EXISTS ( SELECT 1
   FROM evaluations ev
  WHERE ((ev.id = grade_entries.evaluation_id) AND (ev.school_id = grade_entries.school_id) AND v4_teacher_can(ev.school_id, ev.class_id, ev.subject_id))))
```
- Évaluation : Restriction AND, ne confère aucun accès seule. Périmètre école explicite ; tester changement de tenant et FK croisées. Affectation enseignant ; tester classe/matière étrangère.

#### Politique 131 — grade_entries / v4_grade_entries_write_upd

- Opération : UPDATE ; mode : RESTRICTIVE ; rôles : `{authenticated}`.
- USING :
```sql
(EXISTS ( SELECT 1
   FROM evaluations ev
  WHERE ((ev.id = grade_entries.evaluation_id) AND v4_teacher_can(ev.school_id, ev.class_id, ev.subject_id))))
```
- WITH CHECK :
```sql
-- absent
```
- Évaluation : Restriction AND, ne confère aucun accès seule. WITH CHECK implicite reprend USING. Périmètre école explicite ; tester changement de tenant et FK croisées. Affectation enseignant ; tester classe/matière étrangère.

#### Politique 132 — grade_entries / v4_module_guard

- Opération : ALL ; mode : RESTRICTIVE ; rôles : `{authenticated}`.
- USING :
```sql
(( SELECT is_platform_admin() AS is_platform_admin) OR v4_module_enabled(school_id, 'M03'::text))
```
- WITH CHECK :
```sql
(( SELECT is_platform_admin() AS is_platform_admin) OR v4_module_enabled(school_id, 'M03'::text))
```
- Évaluation : Restriction AND, ne confère aucun accès seule. ALL couvre les quatre opérations ; DELETE dépend de USING. Périmètre école explicite ; tester changement de tenant et FK croisées. Garde module ; tester désactivation et exception plateforme. Exception plateforme ; vérifier autorité et traçabilité.

#### Politique 133 — grades / P0 managers delete grades

- Opération : DELETE ; mode : PERMISSIVE ; rôles : `{public}`.
- USING :
```sql
is_school_manager(school_id)
```
- WITH CHECK :
```sql
-- absent
```
- Évaluation : Permission OR avec les autres permissives applicables. PUBLIC inclut anon ; vérifier grants et refus sans identité, les restrictions authenticated ne couvrent pas anon. Périmètre école explicite ; tester changement de tenant et FK croisées. Helper historique à comparer à v4.

#### Politique 134 — grades / P0 managers insert grades

- Opération : INSERT ; mode : PERMISSIVE ; rôles : `{public}`.
- USING :
```sql
-- absent
```
- WITH CHECK :
```sql
is_school_manager(school_id)
```
- Évaluation : Permission OR avec les autres permissives applicables. PUBLIC inclut anon ; vérifier grants et refus sans identité, les restrictions authenticated ne couvrent pas anon. Périmètre école explicite ; tester changement de tenant et FK croisées. Helper historique à comparer à v4.

#### Politique 135 — grades / P0 managers update grades

- Opération : UPDATE ; mode : PERMISSIVE ; rôles : `{public}`.
- USING :
```sql
is_school_manager(school_id)
```
- WITH CHECK :
```sql
is_school_manager(school_id)
```
- Évaluation : Permission OR avec les autres permissives applicables. PUBLIC inclut anon ; vérifier grants et refus sans identité, les restrictions authenticated ne couvrent pas anon. Périmètre école explicite ; tester changement de tenant et FK croisées. Helper historique à comparer à v4.

#### Politique 136 — grades / P0 staff read grades

- Opération : SELECT ; mode : PERMISSIVE ; rôles : `{public}`.
- USING :
```sql
(is_super_admin() OR is_school_staff(school_id))
```
- WITH CHECK :
```sql
-- absent
```
- Évaluation : Permission OR avec les autres permissives applicables. PUBLIC inclut anon ; vérifier grants et refus sans identité, les restrictions authenticated ne couvrent pas anon. Périmètre école explicite ; tester changement de tenant et FK croisées. Helper historique à comparer à v4. Exception plateforme ; vérifier autorité et traçabilité.

#### Politique 137 — grades / v4_tenant_boundary

- Opération : ALL ; mode : RESTRICTIVE ; rôles : `{authenticated}`.
- USING :
```sql
(( SELECT is_platform_admin() AS is_platform_admin) OR v4_is_member(school_id))
```
- WITH CHECK :
```sql
(( SELECT is_platform_admin() AS is_platform_admin) OR v4_is_member(school_id))
```
- Évaluation : Restriction AND, ne confère aucun accès seule. ALL couvre les quatre opérations ; DELETE dépend de USING. Périmètre école explicite ; tester changement de tenant et FK croisées. Exception plateforme ; vérifier autorité et traçabilité. Adhésion v4 ; ne garantit pas à elle seule la permission métier.

#### Politique 138 — guardian_relationships / v1_guardians_own_relationships

- Opération : SELECT ; mode : PERMISSIVE ; rôles : `{authenticated}`.
- USING :
```sql
((guardian_user_id = auth.uid()) AND is_active AND v4_is_member(school_id))
```
- WITH CHECK :
```sql
-- absent
```
- Évaluation : Permission OR avec les autres permissives applicables. Périmètre école explicite ; tester changement de tenant et FK croisées. Identité liée à auth.uid ; vérifier champs modifiables et absence de session. Adhésion v4 ; ne garantit pas à elle seule la permission métier.

#### Politique 139 — guardian_relationships / v4_guardian_rel_read

- Opération : SELECT ; mode : PERMISSIVE ; rôles : `{authenticated}`.
- USING :
```sql
(is_platform_admin() OR v4_is_office_staff(school_id) OR (guardian_user_id = auth.uid()))
```
- WITH CHECK :
```sql
-- absent
```
- Évaluation : Permission OR avec les autres permissives applicables. Périmètre école explicite ; tester changement de tenant et FK croisées. Identité liée à auth.uid ; vérifier champs modifiables et absence de session. Exception plateforme ; vérifier autorité et traçabilité.

#### Politique 140 — guardians / v3_guardians_access

- Opération : ALL ; mode : PERMISSIVE ; rôles : `{authenticated}`.
- USING :
```sql
((user_id = auth.uid()) OR is_platform_admin() OR has_school_role(school_id, ARRAY['owner'::text, 'director'::text, 'pedagogic_director'::text, 'school_admin'::text, 'finance'::text, 'staff'::text]))
```
- WITH CHECK :
```sql
(is_platform_admin() OR has_school_role(school_id, ARRAY['owner'::text, 'director'::text, 'pedagogic_director'::text, 'school_admin'::text, 'staff'::text]))
```
- Évaluation : Permission OR avec les autres permissives applicables. ALL couvre les quatre opérations ; DELETE dépend de USING. Périmètre école explicite ; tester changement de tenant et FK croisées. Helper historique à comparer à v4. Identité liée à auth.uid ; vérifier champs modifiables et absence de session. Exception plateforme ; vérifier autorité et traçabilité.

#### Politique 141 — guardians / v4_guardians_write

- Opération : ALL ; mode : PERMISSIVE ; rôles : `{authenticated}`.
- USING :
```sql
v4_has_role(school_id, ARRAY['secretary'::text, 'admissions'::text])
```
- WITH CHECK :
```sql
v4_has_role(school_id, ARRAY['secretary'::text, 'admissions'::text])
```
- Évaluation : Permission OR avec les autres permissives applicables. ALL couvre les quatre opérations ; DELETE dépend de USING. Périmètre école explicite ; tester changement de tenant et FK croisées. Rôles v4 explicites ; vérifier adhésion active et portée.

#### Politique 142 — homework_assignments / v3_homework_assignments_access

- Opération : ALL ; mode : PERMISSIVE ; rôles : `{authenticated}`.
- USING :
```sql
(is_platform_admin() OR has_school_membership(school_id))
```
- WITH CHECK :
```sql
(is_platform_admin() OR has_school_role(school_id, ARRAY['owner'::text, 'director'::text, 'pedagogic_director'::text, 'school_admin'::text, 'teacher'::text]))
```
- Évaluation : Permission OR avec les autres permissives applicables. ALL couvre les quatre opérations ; DELETE dépend de USING. Périmètre école explicite ; tester changement de tenant et FK croisées. Helper historique à comparer à v4. Exception plateforme ; vérifier autorité et traçabilité. P1 candidat : adhésion potentiellement suffisante pour DELETE ; vérifier restrictions et grants.

#### Politique 143 — homework_assignments / v4_homework_read_scope

- Opération : SELECT ; mode : RESTRICTIVE ; rôles : `{authenticated}`.
- USING :
```sql
(is_platform_admin() OR v4_is_office_staff(school_id) OR v4_teacher_can(school_id, class_id, NULL::uuid) OR (EXISTS ( SELECT 1
   FROM enrollments e
  WHERE ((e.class_id = homework_assignments.class_id) AND (is_parent_of_student(e.student_id) OR is_student_self(e.student_id))))))
```
- WITH CHECK :
```sql
-- absent
```
- Évaluation : Restriction AND, ne confère aucun accès seule. Périmètre école explicite ; tester changement de tenant et FK croisées. Lien famille/élève ; tester relation active et cohérence du tenant. Affectation enseignant ; tester classe/matière étrangère. Exception plateforme ; vérifier autorité et traçabilité.

#### Politique 144 — homework_assignments / v4_homework_update_guard

- Opération : UPDATE ; mode : RESTRICTIVE ; rôles : `{authenticated}`.
- USING :
```sql
v4_teacher_can(school_id, class_id, subject_id)
```
- WITH CHECK :
```sql
-- absent
```
- Évaluation : Restriction AND, ne confère aucun accès seule. WITH CHECK implicite reprend USING. Périmètre école explicite ; tester changement de tenant et FK croisées. Affectation enseignant ; tester classe/matière étrangère.

#### Politique 145 — homework_assignments / v4_homework_write_guard

- Opération : INSERT ; mode : RESTRICTIVE ; rôles : `{authenticated}`.
- USING :
```sql
-- absent
```
- WITH CHECK :
```sql
v4_teacher_can(school_id, class_id, subject_id)
```
- Évaluation : Restriction AND, ne confère aucun accès seule. Périmètre école explicite ; tester changement de tenant et FK croisées. Affectation enseignant ; tester classe/matière étrangère.

#### Politique 146 — homework_assignments / v4_module_guard

- Opération : ALL ; mode : RESTRICTIVE ; rôles : `{authenticated}`.
- USING :
```sql
(( SELECT is_platform_admin() AS is_platform_admin) OR v4_module_enabled(school_id, 'M03'::text))
```
- WITH CHECK :
```sql
(( SELECT is_platform_admin() AS is_platform_admin) OR v4_module_enabled(school_id, 'M03'::text))
```
- Évaluation : Restriction AND, ne confère aucun accès seule. ALL couvre les quatre opérations ; DELETE dépend de USING. Périmètre école explicite ; tester changement de tenant et FK croisées. Garde module ; tester désactivation et exception plateforme. Exception plateforme ; vérifier autorité et traçabilité.

#### Politique 147 — homework_submissions / v3_homework_submissions_access

- Opération : ALL ; mode : PERMISSIVE ; rôles : `{authenticated}`.
- USING :
```sql
(is_platform_admin() OR is_student_self(student_id) OR is_parent_of_student(student_id) OR has_school_role(school_id, ARRAY['owner'::text, 'director'::text, 'pedagogic_director'::text, 'school_admin'::text, 'teacher'::text]))
```
- WITH CHECK :
```sql
(is_platform_admin() OR is_student_self(student_id) OR has_school_role(school_id, ARRAY['owner'::text, 'director'::text, 'pedagogic_director'::text, 'school_admin'::text, 'teacher'::text]))
```
- Évaluation : Permission OR avec les autres permissives applicables. ALL couvre les quatre opérations ; DELETE dépend de USING. Périmètre école explicite ; tester changement de tenant et FK croisées. Lien famille/élève ; tester relation active et cohérence du tenant. Helper historique à comparer à v4. Exception plateforme ; vérifier autorité et traçabilité.

#### Politique 148 — homework_submissions / v4_module_guard

- Opération : ALL ; mode : RESTRICTIVE ; rôles : `{authenticated}`.
- USING :
```sql
(( SELECT is_platform_admin() AS is_platform_admin) OR v4_module_enabled(school_id, 'M03'::text))
```
- WITH CHECK :
```sql
(( SELECT is_platform_admin() AS is_platform_admin) OR v4_module_enabled(school_id, 'M03'::text))
```
- Évaluation : Restriction AND, ne confère aucun accès seule. ALL couvre les quatre opérations ; DELETE dépend de USING. Périmètre école explicite ; tester changement de tenant et FK croisées. Garde module ; tester désactivation et exception plateforme. Exception plateforme ; vérifier autorité et traçabilité.

#### Politique 149 — hr_employees / v3_tenant_manager_write

- Opération : ALL ; mode : PERMISSIVE ; rôles : `{authenticated}`.
- USING :
```sql
(is_platform_admin() OR has_school_role(school_id, ARRAY['owner'::text, 'director'::text, 'pedagogic_director'::text, 'school_admin'::text, 'staff'::text]))
```
- WITH CHECK :
```sql
(is_platform_admin() OR has_school_role(school_id, ARRAY['owner'::text, 'director'::text, 'pedagogic_director'::text, 'school_admin'::text, 'staff'::text]))
```
- Évaluation : Permission OR avec les autres permissives applicables. ALL couvre les quatre opérations ; DELETE dépend de USING. Périmètre école explicite ; tester changement de tenant et FK croisées. Helper historique à comparer à v4. Exception plateforme ; vérifier autorité et traçabilité.

#### Politique 150 — hr_employees / v3_tenant_staff_read

- Opération : SELECT ; mode : PERMISSIVE ; rôles : `{authenticated}`.
- USING :
```sql
(is_platform_admin() OR has_school_membership(school_id))
```
- WITH CHECK :
```sql
-- absent
```
- Évaluation : Permission OR avec les autres permissives applicables. Périmètre école explicite ; tester changement de tenant et FK croisées. Helper historique à comparer à v4. Exception plateforme ; vérifier autorité et traçabilité.

#### Politique 151 — hr_employees / v4_module_guard

- Opération : ALL ; mode : RESTRICTIVE ; rôles : `{authenticated}`.
- USING :
```sql
(( SELECT is_platform_admin() AS is_platform_admin) OR v4_module_enabled(school_id, 'M12'::text))
```
- WITH CHECK :
```sql
(( SELECT is_platform_admin() AS is_platform_admin) OR v4_module_enabled(school_id, 'M12'::text))
```
- Évaluation : Restriction AND, ne confère aucun accès seule. ALL couvre les quatre opérations ; DELETE dépend de USING. Périmètre école explicite ; tester changement de tenant et FK croisées. Garde module ; tester désactivation et exception plateforme. Exception plateforme ; vérifier autorité et traçabilité.

#### Politique 152 — hr_leaves / v3_tenant_manager_write

- Opération : ALL ; mode : PERMISSIVE ; rôles : `{authenticated}`.
- USING :
```sql
(is_platform_admin() OR has_school_role(school_id, ARRAY['owner'::text, 'director'::text, 'pedagogic_director'::text, 'school_admin'::text, 'staff'::text]))
```
- WITH CHECK :
```sql
(is_platform_admin() OR has_school_role(school_id, ARRAY['owner'::text, 'director'::text, 'pedagogic_director'::text, 'school_admin'::text, 'staff'::text]))
```
- Évaluation : Permission OR avec les autres permissives applicables. ALL couvre les quatre opérations ; DELETE dépend de USING. Périmètre école explicite ; tester changement de tenant et FK croisées. Helper historique à comparer à v4. Exception plateforme ; vérifier autorité et traçabilité.

#### Politique 153 — hr_leaves / v3_tenant_staff_read

- Opération : SELECT ; mode : PERMISSIVE ; rôles : `{authenticated}`.
- USING :
```sql
(is_platform_admin() OR has_school_membership(school_id))
```
- WITH CHECK :
```sql
-- absent
```
- Évaluation : Permission OR avec les autres permissives applicables. Périmètre école explicite ; tester changement de tenant et FK croisées. Helper historique à comparer à v4. Exception plateforme ; vérifier autorité et traçabilité.

#### Politique 154 — hr_leaves / v4_module_guard

- Opération : ALL ; mode : RESTRICTIVE ; rôles : `{authenticated}`.
- USING :
```sql
(( SELECT is_platform_admin() AS is_platform_admin) OR v4_module_enabled(school_id, 'M12'::text))
```
- WITH CHECK :
```sql
(( SELECT is_platform_admin() AS is_platform_admin) OR v4_module_enabled(school_id, 'M12'::text))
```
- Évaluation : Restriction AND, ne confère aucun accès seule. ALL couvre les quatre opérations ; DELETE dépend de USING. Périmètre école explicite ; tester changement de tenant et FK croisées. Garde module ; tester désactivation et exception plateforme. Exception plateforme ; vérifier autorité et traçabilité.

#### Politique 155 — invoices / School members can delete invoices

- Opération : DELETE ; mode : PERMISSIVE ; rôles : `{public}`.
- USING :
```sql
(EXISTS ( SELECT 1
   FROM user_profiles up
  WHERE ((up.user_id = auth.uid()) AND (up.school_id = invoices.school_id))))
```
- WITH CHECK :
```sql
-- absent
```
- Évaluation : Permission OR avec les autres permissives applicables. PUBLIC inclut anon ; vérifier grants et refus sans identité, les restrictions authenticated ne couvrent pas anon. Périmètre école explicite ; tester changement de tenant et FK croisées. Helper historique à comparer à v4. Identité liée à auth.uid ; vérifier champs modifiables et absence de session. P0 candidat : écriture financière potentielle ; vérifier blocage des écritures directes, RPC atomique et restrictions cumulées.

#### Politique 156 — invoices / School members can insert invoices

- Opération : INSERT ; mode : PERMISSIVE ; rôles : `{public}`.
- USING :
```sql
-- absent
```
- WITH CHECK :
```sql
(EXISTS ( SELECT 1
   FROM user_profiles up
  WHERE ((up.user_id = auth.uid()) AND (up.school_id = invoices.school_id))))
```
- Évaluation : Permission OR avec les autres permissives applicables. PUBLIC inclut anon ; vérifier grants et refus sans identité, les restrictions authenticated ne couvrent pas anon. Périmètre école explicite ; tester changement de tenant et FK croisées. Helper historique à comparer à v4. Identité liée à auth.uid ; vérifier champs modifiables et absence de session. P0 candidat : écriture financière potentielle ; vérifier blocage des écritures directes, RPC atomique et restrictions cumulées.

#### Politique 157 — invoices / School members can read invoices

- Opération : SELECT ; mode : PERMISSIVE ; rôles : `{public}`.
- USING :
```sql
(is_super_admin() OR (EXISTS ( SELECT 1
   FROM user_profiles up
  WHERE ((up.user_id = auth.uid()) AND (up.school_id = invoices.school_id)))))
```
- WITH CHECK :
```sql
-- absent
```
- Évaluation : Permission OR avec les autres permissives applicables. PUBLIC inclut anon ; vérifier grants et refus sans identité, les restrictions authenticated ne couvrent pas anon. Périmètre école explicite ; tester changement de tenant et FK croisées. Helper historique à comparer à v4. Identité liée à auth.uid ; vérifier champs modifiables et absence de session. Exception plateforme ; vérifier autorité et traçabilité.

#### Politique 158 — invoices / School members can update invoices

- Opération : UPDATE ; mode : PERMISSIVE ; rôles : `{public}`.
- USING :
```sql
(EXISTS ( SELECT 1
   FROM user_profiles up
  WHERE ((up.user_id = auth.uid()) AND (up.school_id = invoices.school_id))))
```
- WITH CHECK :
```sql
-- absent
```
- Évaluation : Permission OR avec les autres permissives applicables. PUBLIC inclut anon ; vérifier grants et refus sans identité, les restrictions authenticated ne couvrent pas anon. WITH CHECK implicite reprend USING. Périmètre école explicite ; tester changement de tenant et FK croisées. Helper historique à comparer à v4. Identité liée à auth.uid ; vérifier champs modifiables et absence de session. P0 candidat : écriture financière potentielle ; vérifier blocage des écritures directes, RPC atomique et restrictions cumulées.

#### Politique 159 — invoices / v1_finance_role_boundary

- Opération : ALL ; mode : PERMISSIVE ; rôles : `{authenticated}`.
- USING :
```sql
v4_has_role(school_id, ARRAY['finance'::text, 'school_admin'::text, 'director'::text])
```
- WITH CHECK :
```sql
v4_has_role(school_id, ARRAY['finance'::text, 'school_admin'::text, 'director'::text])
```
- Évaluation : Permission OR avec les autres permissives applicables. ALL couvre les quatre opérations ; DELETE dépend de USING. Périmètre école explicite ; tester changement de tenant et FK croisées. Rôles v4 explicites ; vérifier adhésion active et portée. P0 candidat : écriture financière potentielle ; vérifier blocage des écritures directes, RPC atomique et restrictions cumulées.

#### Politique 160 — invoices / v1_finance_staff_select

- Opération : SELECT ; mode : PERMISSIVE ; rôles : `{authenticated}`.
- USING :
```sql
v4_has_role(school_id, ARRAY['owner'::text, 'finance'::text, 'school_admin'::text, 'director'::text])
```
- WITH CHECK :
```sql
-- absent
```
- Évaluation : Permission OR avec les autres permissives applicables. Périmètre école explicite ; tester changement de tenant et FK croisées. Rôles v4 explicites ; vérifier adhésion active et portée.

#### Politique 161 — invoices / v4_tenant_boundary

- Opération : ALL ; mode : RESTRICTIVE ; rôles : `{authenticated}`.
- USING :
```sql
(( SELECT is_platform_admin() AS is_platform_admin) OR v4_is_member(school_id))
```
- WITH CHECK :
```sql
(( SELECT is_platform_admin() AS is_platform_admin) OR v4_is_member(school_id))
```
- Évaluation : Restriction AND, ne confère aucun accès seule. ALL couvre les quatre opérations ; DELETE dépend de USING. Périmètre école explicite ; tester changement de tenant et FK croisées. Exception plateforme ; vérifier autorité et traçabilité. Adhésion v4 ; ne garantit pas à elle seule la permission métier.

#### Politique 162 — legal_articles / v3_legal_articles_auth_read

- Opération : SELECT ; mode : PERMISSIVE ; rôles : `{authenticated}`.
- USING :
```sql
true
```
- WITH CHECK :
```sql
-- absent
```
- Évaluation : Permission OR avec les autres permissives applicables. P1 candidat : condition vraie sans filtre propre ; vérifier restrictions et grants.

#### Politique 163 — library_books / v3_tenant_manager_write

- Opération : ALL ; mode : PERMISSIVE ; rôles : `{authenticated}`.
- USING :
```sql
(is_platform_admin() OR has_school_role(school_id, ARRAY['owner'::text, 'director'::text, 'pedagogic_director'::text, 'school_admin'::text, 'staff'::text]))
```
- WITH CHECK :
```sql
(is_platform_admin() OR has_school_role(school_id, ARRAY['owner'::text, 'director'::text, 'pedagogic_director'::text, 'school_admin'::text, 'staff'::text]))
```
- Évaluation : Permission OR avec les autres permissives applicables. ALL couvre les quatre opérations ; DELETE dépend de USING. Périmètre école explicite ; tester changement de tenant et FK croisées. Helper historique à comparer à v4. Exception plateforme ; vérifier autorité et traçabilité.

#### Politique 164 — library_books / v3_tenant_staff_read

- Opération : SELECT ; mode : PERMISSIVE ; rôles : `{authenticated}`.
- USING :
```sql
(is_platform_admin() OR has_school_membership(school_id))
```
- WITH CHECK :
```sql
-- absent
```
- Évaluation : Permission OR avec les autres permissives applicables. Périmètre école explicite ; tester changement de tenant et FK croisées. Helper historique à comparer à v4. Exception plateforme ; vérifier autorité et traçabilité.

#### Politique 165 — library_books / v4_module_guard

- Opération : ALL ; mode : RESTRICTIVE ; rôles : `{authenticated}`.
- USING :
```sql
(( SELECT is_platform_admin() AS is_platform_admin) OR v4_module_enabled(school_id, 'M09'::text))
```
- WITH CHECK :
```sql
(( SELECT is_platform_admin() AS is_platform_admin) OR v4_module_enabled(school_id, 'M09'::text))
```
- Évaluation : Restriction AND, ne confère aucun accès seule. ALL couvre les quatre opérations ; DELETE dépend de USING. Périmètre école explicite ; tester changement de tenant et FK croisées. Garde module ; tester désactivation et exception plateforme. Exception plateforme ; vérifier autorité et traçabilité.

#### Politique 166 — library_loans / v3_tenant_manager_write

- Opération : ALL ; mode : PERMISSIVE ; rôles : `{authenticated}`.
- USING :
```sql
(is_platform_admin() OR has_school_role(school_id, ARRAY['owner'::text, 'director'::text, 'pedagogic_director'::text, 'school_admin'::text, 'staff'::text]))
```
- WITH CHECK :
```sql
(is_platform_admin() OR has_school_role(school_id, ARRAY['owner'::text, 'director'::text, 'pedagogic_director'::text, 'school_admin'::text, 'staff'::text]))
```
- Évaluation : Permission OR avec les autres permissives applicables. ALL couvre les quatre opérations ; DELETE dépend de USING. Périmètre école explicite ; tester changement de tenant et FK croisées. Helper historique à comparer à v4. Exception plateforme ; vérifier autorité et traçabilité.

#### Politique 167 — library_loans / v3_tenant_staff_read

- Opération : SELECT ; mode : PERMISSIVE ; rôles : `{authenticated}`.
- USING :
```sql
(is_platform_admin() OR has_school_membership(school_id))
```
- WITH CHECK :
```sql
-- absent
```
- Évaluation : Permission OR avec les autres permissives applicables. Périmètre école explicite ; tester changement de tenant et FK croisées. Helper historique à comparer à v4. Exception plateforme ; vérifier autorité et traçabilité.

#### Politique 168 — library_loans / v4_module_guard

- Opération : ALL ; mode : RESTRICTIVE ; rôles : `{authenticated}`.
- USING :
```sql
(( SELECT is_platform_admin() AS is_platform_admin) OR v4_module_enabled(school_id, 'M09'::text))
```
- WITH CHECK :
```sql
(( SELECT is_platform_admin() AS is_platform_admin) OR v4_module_enabled(school_id, 'M09'::text))
```
- Évaluation : Restriction AND, ne confère aucun accès seule. ALL couvre les quatre opérations ; DELETE dépend de USING. Périmètre école explicite ; tester changement de tenant et FK croisées. Garde module ; tester désactivation et exception plateforme. Exception plateforme ; vérifier autorité et traçabilité.

#### Politique 169 — massar_import_batches / v3_tenant_manager_write

- Opération : ALL ; mode : PERMISSIVE ; rôles : `{authenticated}`.
- USING :
```sql
(is_platform_admin() OR has_school_role(school_id, ARRAY['owner'::text, 'director'::text, 'pedagogic_director'::text, 'school_admin'::text, 'staff'::text]))
```
- WITH CHECK :
```sql
(is_platform_admin() OR has_school_role(school_id, ARRAY['owner'::text, 'director'::text, 'pedagogic_director'::text, 'school_admin'::text, 'staff'::text]))
```
- Évaluation : Permission OR avec les autres permissives applicables. ALL couvre les quatre opérations ; DELETE dépend de USING. Périmètre école explicite ; tester changement de tenant et FK croisées. Helper historique à comparer à v4. Exception plateforme ; vérifier autorité et traçabilité.

#### Politique 170 — massar_import_batches / v3_tenant_staff_read

- Opération : SELECT ; mode : PERMISSIVE ; rôles : `{authenticated}`.
- USING :
```sql
(is_platform_admin() OR has_school_membership(school_id))
```
- WITH CHECK :
```sql
-- absent
```
- Évaluation : Permission OR avec les autres permissives applicables. Périmètre école explicite ; tester changement de tenant et FK croisées. Helper historique à comparer à v4. Exception plateforme ; vérifier autorité et traçabilité.

#### Politique 171 — massar_import_batches / v4_module_guard

- Opération : ALL ; mode : RESTRICTIVE ; rôles : `{authenticated}`.
- USING :
```sql
(( SELECT is_platform_admin() AS is_platform_admin) OR v4_module_enabled(school_id, 'M11'::text))
```
- WITH CHECK :
```sql
(( SELECT is_platform_admin() AS is_platform_admin) OR v4_module_enabled(school_id, 'M11'::text))
```
- Évaluation : Restriction AND, ne confère aucun accès seule. ALL couvre les quatre opérations ; DELETE dépend de USING. Périmètre école explicite ; tester changement de tenant et FK croisées. Garde module ; tester désactivation et exception plateforme. Exception plateforme ; vérifier autorité et traçabilité.

#### Politique 172 — memberships / memberships_guard_delete

- Opération : DELETE ; mode : RESTRICTIVE ; rôles : `{authenticated}`.
- USING :
```sql
(is_platform_admin() OR (EXISTS ( SELECT 1
   FROM school_roles sr
  WHERE ((sr.id = memberships.role_id) AND (sr.school_id = memberships.school_id) AND (lower(btrim(sr.code)) <> 'owner'::text) AND (((NOT sr.is_sensitive) AND (lower(btrim(sr.code)) <> ALL (ARRAY['director'::text, 'school_admin'::text, 'super_admin'::text]))) OR (is_strict_school_owner(memberships.school_id) AND (lower(btrim(sr.code)) <> 'super_admin'::text)))))))
```
- WITH CHECK :
```sql
-- absent
```
- Évaluation : Restriction AND, ne confère aucun accès seule. Périmètre école explicite ; tester changement de tenant et FK croisées. Exception plateforme ; vérifier autorité et traçabilité.

#### Politique 173 — memberships / memberships_guard_insert

- Opération : INSERT ; mode : RESTRICTIVE ; rôles : `{authenticated}`.
- USING :
```sql
-- absent
```
- WITH CHECK :
```sql
(is_platform_admin() OR (EXISTS ( SELECT 1
   FROM school_roles sr
  WHERE ((sr.id = memberships.role_id) AND (sr.school_id = memberships.school_id) AND (lower(btrim(sr.code)) <> 'owner'::text) AND (((NOT sr.is_sensitive) AND (lower(btrim(sr.code)) <> ALL (ARRAY['director'::text, 'school_admin'::text, 'super_admin'::text]))) OR (is_strict_school_owner(memberships.school_id) AND (lower(btrim(sr.code)) <> 'super_admin'::text)))))))
```
- Évaluation : Restriction AND, ne confère aucun accès seule. Périmètre école explicite ; tester changement de tenant et FK croisées. Exception plateforme ; vérifier autorité et traçabilité.

#### Politique 174 — memberships / memberships_guard_update

- Opération : UPDATE ; mode : RESTRICTIVE ; rôles : `{authenticated}`.
- USING :
```sql
(is_platform_admin() OR (EXISTS ( SELECT 1
   FROM school_roles sr
  WHERE ((sr.id = memberships.role_id) AND (sr.school_id = memberships.school_id) AND (lower(btrim(sr.code)) <> 'owner'::text) AND (((NOT sr.is_sensitive) AND (lower(btrim(sr.code)) <> ALL (ARRAY['director'::text, 'school_admin'::text, 'super_admin'::text]))) OR (is_strict_school_owner(memberships.school_id) AND (lower(btrim(sr.code)) <> 'super_admin'::text)))))))
```
- WITH CHECK :
```sql
(is_platform_admin() OR (EXISTS ( SELECT 1
   FROM school_roles sr
  WHERE ((sr.id = memberships.role_id) AND (sr.school_id = memberships.school_id) AND (lower(btrim(sr.code)) <> 'owner'::text) AND (((NOT sr.is_sensitive) AND (lower(btrim(sr.code)) <> ALL (ARRAY['director'::text, 'school_admin'::text, 'super_admin'::text]))) OR (is_strict_school_owner(memberships.school_id) AND (lower(btrim(sr.code)) <> 'super_admin'::text)))))))
```
- Évaluation : Restriction AND, ne confère aucun accès seule. Périmètre école explicite ; tester changement de tenant et FK croisées. Exception plateforme ; vérifier autorité et traçabilité.

#### Politique 175 — memberships / v3_memberships_read

- Opération : SELECT ; mode : PERMISSIVE ; rôles : `{authenticated}`.
- USING :
```sql
((user_id = auth.uid()) OR is_platform_admin() OR is_school_owner(school_id) OR has_school_membership(school_id))
```
- WITH CHECK :
```sql
-- absent
```
- Évaluation : Permission OR avec les autres permissives applicables. Périmètre école explicite ; tester changement de tenant et FK croisées. Helper historique à comparer à v4. Identité liée à auth.uid ; vérifier champs modifiables et absence de session. Exception plateforme ; vérifier autorité et traçabilité.

#### Politique 176 — memberships / v3_memberships_write

- Opération : ALL ; mode : PERMISSIVE ; rôles : `{authenticated}`.
- USING :
```sql
(is_platform_admin() OR is_school_owner(school_id))
```
- WITH CHECK :
```sql
(is_platform_admin() OR is_school_owner(school_id))
```
- Évaluation : Permission OR avec les autres permissives applicables. ALL couvre les quatre opérations ; DELETE dépend de USING. Périmètre école explicite ; tester changement de tenant et FK croisées. Exception plateforme ; vérifier autorité et traçabilité. P0 candidat : mutation du référentiel d'autorité ; tester auto-attribution, changement de rôle et délégation.

#### Politique 177 — messages / v3_messages_access

- Opération : ALL ; mode : PERMISSIVE ; rôles : `{authenticated}`.
- USING :
```sql
(is_platform_admin() OR (has_school_membership(school_id) AND ((is_announcement = true) OR (sender_user_id = auth.uid()) OR (recipient_user_id = auth.uid()) OR is_school_owner(school_id))))
```
- WITH CHECK :
```sql
(is_platform_admin() OR (has_school_membership(school_id) AND (sender_user_id = auth.uid())))
```
- Évaluation : Permission OR avec les autres permissives applicables. ALL couvre les quatre opérations ; DELETE dépend de USING. Périmètre école explicite ; tester changement de tenant et FK croisées. Helper historique à comparer à v4. Identité liée à auth.uid ; vérifier champs modifiables et absence de session. Exception plateforme ; vérifier autorité et traçabilité. P1 candidat : adhésion potentiellement suffisante pour DELETE ; vérifier restrictions et grants.

#### Politique 178 — messages / v4_module_guard

- Opération : ALL ; mode : RESTRICTIVE ; rôles : `{authenticated}`.
- USING :
```sql
(( SELECT is_platform_admin() AS is_platform_admin) OR v4_module_enabled(school_id, 'M06'::text))
```
- WITH CHECK :
```sql
(( SELECT is_platform_admin() AS is_platform_admin) OR v4_module_enabled(school_id, 'M06'::text))
```
- Évaluation : Restriction AND, ne confère aucun accès seule. ALL couvre les quatre opérations ; DELETE dépend de USING. Périmètre école explicite ; tester changement de tenant et FK croisées. Garde module ; tester désactivation et exception plateforme. Exception plateforme ; vérifier autorité et traçabilité.

#### Politique 179 — modules / Authenticated users can read modules

- Opération : SELECT ; mode : PERMISSIVE ; rôles : `{public}`.
- USING :
```sql
(auth.uid() IS NOT NULL)
```
- WITH CHECK :
```sql
-- absent
```
- Évaluation : Permission OR avec les autres permissives applicables. PUBLIC inclut anon ; vérifier grants et refus sans identité, les restrictions authenticated ne couvrent pas anon. Identité liée à auth.uid ; vérifier champs modifiables et absence de session.

#### Politique 180 — modules / Lecture modules pour tous

- Opération : SELECT ; mode : PERMISSIVE ; rôles : `{authenticated}`.
- USING :
```sql
true
```
- WITH CHECK :
```sql
-- absent
```
- Évaluation : Permission OR avec les autres permissives applicables. P1 candidat : condition vraie sans filtre propre ; vérifier restrictions et grants.

### Synthèse B2/B3

77 permissives, 43 restrictives, 34 PUBLIC. Alertes candidates par politique (non dédupliquées par cause) :

- P1 class_subject_coefficients / v3_csc_tenant : adhésion potentiellement suffisante pour DELETE ; vérifier restrictions et grants.
- P0 delegations / v3_delegations_access : mutation du référentiel d'autorité ; tester auto-attribution, changement de rôle et délégation.
- P0 fee_class_prices / P0 managers delete fee_class_prices : écriture financière potentielle ; vérifier blocage des écritures directes, RPC atomique et restrictions cumulées.
- P0 fee_class_prices / P0 managers insert fee_class_prices : écriture financière potentielle ; vérifier blocage des écritures directes, RPC atomique et restrictions cumulées.
- P0 fee_class_prices / P0 managers update fee_class_prices : écriture financière potentielle ; vérifier blocage des écritures directes, RPC atomique et restrictions cumulées.
- P0 fee_class_prices / v1_finance_role_boundary : écriture financière potentielle ; vérifier blocage des écritures directes, RPC atomique et restrictions cumulées.
- P0 fee_types / School members can delete fee_types : écriture financière potentielle ; vérifier blocage des écritures directes, RPC atomique et restrictions cumulées.
- P0 fee_types / School members can insert fee_types : écriture financière potentielle ; vérifier blocage des écritures directes, RPC atomique et restrictions cumulées.
- P0 fee_types / School members can update fee_types : écriture financière potentielle ; vérifier blocage des écritures directes, RPC atomique et restrictions cumulées.
- P0 fee_types / v1_finance_role_boundary : écriture financière potentielle ; vérifier blocage des écritures directes, RPC atomique et restrictions cumulées.
- P1 homework_assignments / v3_homework_assignments_access : adhésion potentiellement suffisante pour DELETE ; vérifier restrictions et grants.
- P0 invoices / School members can delete invoices : écriture financière potentielle ; vérifier blocage des écritures directes, RPC atomique et restrictions cumulées.
- P0 invoices / School members can insert invoices : écriture financière potentielle ; vérifier blocage des écritures directes, RPC atomique et restrictions cumulées.
- P0 invoices / School members can update invoices : écriture financière potentielle ; vérifier blocage des écritures directes, RPC atomique et restrictions cumulées.
- P0 invoices / v1_finance_role_boundary : écriture financière potentielle ; vérifier blocage des écritures directes, RPC atomique et restrictions cumulées.
- P1 legal_articles / v3_legal_articles_auth_read : condition vraie sans filtre propre ; vérifier restrictions et grants.
- P0 memberships / v3_memberships_write : mutation du référentiel d'autorité ; tester auto-attribution, changement de rôle et délégation.
- P1 messages / v3_messages_access : adhésion potentiellement suffisante pour DELETE ; vérifier restrictions et grants.
- P1 modules / Lecture modules pour tous : condition vraie sans filtre propre ; vérifier restrictions et grants.

Évaluation statique des expressions et catégories de risque, non preuve d'accès effectif. Tables aux frontières des lots potentiellement partielles. Aucun test JWT ni modification SQL.

### REF-004-B4 — Politiques 181 à 240

#### Politique 181 — modules / Super admins can delete modules

- Opération : DELETE ; mode : PERMISSIVE ; rôles : `{public}`.
- USING :
```sql
is_super_admin()
```
- WITH CHECK :
```sql
-- absent
```
- Évaluation : Permission OR avec les autres permissives applicables. PUBLIC inclut anon ; vérifier grants et refus sans identité, les restrictions authenticated ne couvrent pas anon. Exception plateforme ; vérifier autorité et traçabilité.

#### Politique 182 — modules / Super admins can insert modules

- Opération : INSERT ; mode : PERMISSIVE ; rôles : `{public}`.
- USING :
```sql
-- absent
```
- WITH CHECK :
```sql
is_super_admin()
```
- Évaluation : Permission OR avec les autres permissives applicables. PUBLIC inclut anon ; vérifier grants et refus sans identité, les restrictions authenticated ne couvrent pas anon. Exception plateforme ; vérifier autorité et traçabilité.

#### Politique 183 — modules / Super admins can update modules

- Opération : UPDATE ; mode : PERMISSIVE ; rôles : `{public}`.
- USING :
```sql
is_super_admin()
```
- WITH CHECK :
```sql
is_super_admin()
```
- Évaluation : Permission OR avec les autres permissives applicables. PUBLIC inclut anon ; vérifier grants et refus sans identité, les restrictions authenticated ne couvrent pas anon. Exception plateforme ; vérifier autorité et traçabilité.

#### Politique 184 — notifications_log / P0 managers delete notifications_log

- Opération : DELETE ; mode : PERMISSIVE ; rôles : `{public}`.
- USING :
```sql
is_school_manager(school_id)
```
- WITH CHECK :
```sql
-- absent
```
- Évaluation : Permission OR avec les autres permissives applicables. PUBLIC inclut anon ; vérifier grants et refus sans identité, les restrictions authenticated ne couvrent pas anon. Périmètre école explicite ; tester changement de tenant et FK croisées. Helper historique à comparer à v4.

#### Politique 185 — notifications_log / P0 managers insert notifications_log

- Opération : INSERT ; mode : PERMISSIVE ; rôles : `{public}`.
- USING :
```sql
-- absent
```
- WITH CHECK :
```sql
is_school_manager(school_id)
```
- Évaluation : Permission OR avec les autres permissives applicables. PUBLIC inclut anon ; vérifier grants et refus sans identité, les restrictions authenticated ne couvrent pas anon. Périmètre école explicite ; tester changement de tenant et FK croisées. Helper historique à comparer à v4.

#### Politique 186 — notifications_log / P0 managers update notifications_log

- Opération : UPDATE ; mode : PERMISSIVE ; rôles : `{public}`.
- USING :
```sql
is_school_manager(school_id)
```
- WITH CHECK :
```sql
is_school_manager(school_id)
```
- Évaluation : Permission OR avec les autres permissives applicables. PUBLIC inclut anon ; vérifier grants et refus sans identité, les restrictions authenticated ne couvrent pas anon. Périmètre école explicite ; tester changement de tenant et FK croisées. Helper historique à comparer à v4.

#### Politique 187 — notifications_log / P0 staff read notifications_log

- Opération : SELECT ; mode : PERMISSIVE ; rôles : `{public}`.
- USING :
```sql
(is_super_admin() OR is_school_staff(school_id))
```
- WITH CHECK :
```sql
-- absent
```
- Évaluation : Permission OR avec les autres permissives applicables. PUBLIC inclut anon ; vérifier grants et refus sans identité, les restrictions authenticated ne couvrent pas anon. Périmètre école explicite ; tester changement de tenant et FK croisées. Helper historique à comparer à v4. Exception plateforme ; vérifier autorité et traçabilité.

#### Politique 188 — notifications_log / sms_parent_read_own_attendance_notifications

- Opération : SELECT ; mode : PERMISSIVE ; rôles : `{authenticated}`.
- USING :
```sql
((type = ANY (ARRAY['absence_late'::text, 'finance_due'::text])) AND (EXISTS ( SELECT 1
   FROM students s
  WHERE ((s.id = notifications_log.student_id) AND (s.school_id = notifications_log.school_id) AND is_parent_of_student(s.id)))))
```
- WITH CHECK :
```sql
-- absent
```
- Évaluation : Permission OR avec les autres permissives applicables. Périmètre école explicite ; tester changement de tenant et FK croisées. Lien famille/élève ; tester relation active et cohérence du tenant.

#### Politique 189 — notifications_log / v4_notif_read

- Opération : SELECT ; mode : PERMISSIVE ; rôles : `{authenticated}`.
- USING :
```sql
(is_platform_admin() OR v4_is_member(school_id) OR (array_length(v4_roles_for_policy(school_id, auth.uid()), 1) > 0))
```
- WITH CHECK :
```sql
-- absent
```
- Évaluation : Permission OR avec les autres permissives applicables. Périmètre école explicite ; tester changement de tenant et FK croisées. Identité liée à auth.uid ; vérifier champs modifiables et absence de session. Exception plateforme ; vérifier autorité et traçabilité. Adhésion v4 ; ne garantit pas à elle seule la permission métier.

#### Politique 190 — notifications_log / v4_tenant_boundary

- Opération : ALL ; mode : RESTRICTIVE ; rôles : `{authenticated}`.
- USING :
```sql
(is_platform_admin() OR v4_is_member(school_id) OR (array_length(v4_roles_for_policy(school_id, auth.uid()), 1) > 0) OR ((type = ANY (ARRAY['absence_late'::text, 'finance_due'::text])) AND (EXISTS ( SELECT 1
   FROM students s
  WHERE ((s.id = notifications_log.student_id) AND (s.school_id = notifications_log.school_id) AND is_parent_of_student(s.id))))))
```
- WITH CHECK :
```sql
(is_platform_admin() OR v4_is_member(school_id) OR (array_length(v4_roles_for_policy(school_id, auth.uid()), 1) > 0))
```
- Évaluation : Restriction AND, ne confère aucun accès seule. ALL couvre les quatre opérations ; DELETE dépend de USING. Périmètre école explicite ; tester changement de tenant et FK croisées. Lien famille/élève ; tester relation active et cohérence du tenant. Identité liée à auth.uid ; vérifier champs modifiables et absence de session. Exception plateforme ; vérifier autorité et traçabilité. Adhésion v4 ; ne garantit pas à elle seule la permission métier.

#### Politique 191 — payments / School members can delete payments

- Opération : DELETE ; mode : PERMISSIVE ; rôles : `{public}`.
- USING :
```sql
(EXISTS ( SELECT 1
   FROM user_profiles up
  WHERE ((up.user_id = auth.uid()) AND (up.school_id = payments.school_id))))
```
- WITH CHECK :
```sql
-- absent
```
- Évaluation : Permission OR avec les autres permissives applicables. PUBLIC inclut anon ; vérifier grants et refus sans identité, les restrictions authenticated ne couvrent pas anon. Périmètre école explicite ; tester changement de tenant et FK croisées. Helper historique à comparer à v4. Identité liée à auth.uid ; vérifier champs modifiables et absence de session. P0 candidat : écriture financière potentielle ; vérifier blocage des écritures directes, RPC atomique et restrictions cumulées.

#### Politique 192 — payments / School members can insert payments

- Opération : INSERT ; mode : PERMISSIVE ; rôles : `{public}`.
- USING :
```sql
-- absent
```
- WITH CHECK :
```sql
(EXISTS ( SELECT 1
   FROM user_profiles up
  WHERE ((up.user_id = auth.uid()) AND (up.school_id = payments.school_id))))
```
- Évaluation : Permission OR avec les autres permissives applicables. PUBLIC inclut anon ; vérifier grants et refus sans identité, les restrictions authenticated ne couvrent pas anon. Périmètre école explicite ; tester changement de tenant et FK croisées. Helper historique à comparer à v4. Identité liée à auth.uid ; vérifier champs modifiables et absence de session. P0 candidat : écriture financière potentielle ; vérifier blocage des écritures directes, RPC atomique et restrictions cumulées.

#### Politique 193 — payments / School members can read payments

- Opération : SELECT ; mode : PERMISSIVE ; rôles : `{public}`.
- USING :
```sql
(is_super_admin() OR (EXISTS ( SELECT 1
   FROM user_profiles up
  WHERE ((up.user_id = auth.uid()) AND (up.school_id = payments.school_id)))))
```
- WITH CHECK :
```sql
-- absent
```
- Évaluation : Permission OR avec les autres permissives applicables. PUBLIC inclut anon ; vérifier grants et refus sans identité, les restrictions authenticated ne couvrent pas anon. Périmètre école explicite ; tester changement de tenant et FK croisées. Helper historique à comparer à v4. Identité liée à auth.uid ; vérifier champs modifiables et absence de session. Exception plateforme ; vérifier autorité et traçabilité.

#### Politique 194 — payments / School members can update payments

- Opération : UPDATE ; mode : PERMISSIVE ; rôles : `{public}`.
- USING :
```sql
(EXISTS ( SELECT 1
   FROM user_profiles up
  WHERE ((up.user_id = auth.uid()) AND (up.school_id = payments.school_id))))
```
- WITH CHECK :
```sql
-- absent
```
- Évaluation : Permission OR avec les autres permissives applicables. PUBLIC inclut anon ; vérifier grants et refus sans identité, les restrictions authenticated ne couvrent pas anon. WITH CHECK implicite reprend USING. Périmètre école explicite ; tester changement de tenant et FK croisées. Helper historique à comparer à v4. Identité liée à auth.uid ; vérifier champs modifiables et absence de session. P0 candidat : écriture financière potentielle ; vérifier blocage des écritures directes, RPC atomique et restrictions cumulées.

#### Politique 195 — payments / v1_finance_role_boundary

- Opération : ALL ; mode : PERMISSIVE ; rôles : `{authenticated}`.
- USING :
```sql
v4_has_role(school_id, ARRAY['finance'::text, 'school_admin'::text, 'director'::text])
```
- WITH CHECK :
```sql
v4_has_role(school_id, ARRAY['finance'::text, 'school_admin'::text, 'director'::text])
```
- Évaluation : Permission OR avec les autres permissives applicables. ALL couvre les quatre opérations ; DELETE dépend de USING. Périmètre école explicite ; tester changement de tenant et FK croisées. Rôles v4 explicites ; vérifier adhésion active et portée. P0 candidat : écriture financière potentielle ; vérifier blocage des écritures directes, RPC atomique et restrictions cumulées.

#### Politique 196 — payments / v1_finance_staff_select

- Opération : SELECT ; mode : PERMISSIVE ; rôles : `{authenticated}`.
- USING :
```sql
v4_has_role(school_id, ARRAY['finance'::text, 'school_admin'::text, 'director'::text])
```
- WITH CHECK :
```sql
-- absent
```
- Évaluation : Permission OR avec les autres permissives applicables. Périmètre école explicite ; tester changement de tenant et FK croisées. Rôles v4 explicites ; vérifier adhésion active et portée.

#### Politique 197 — payments / v4_tenant_boundary

- Opération : ALL ; mode : RESTRICTIVE ; rôles : `{authenticated}`.
- USING :
```sql
(( SELECT is_platform_admin() AS is_platform_admin) OR v4_is_member(school_id))
```
- WITH CHECK :
```sql
(( SELECT is_platform_admin() AS is_platform_admin) OR v4_is_member(school_id))
```
- Évaluation : Restriction AND, ne confère aucun accès seule. ALL couvre les quatre opérations ; DELETE dépend de USING. Périmètre école explicite ; tester changement de tenant et FK croisées. Exception plateforme ; vérifier autorité et traçabilité. Adhésion v4 ; ne garantit pas à elle seule la permission métier.

#### Politique 198 — platform_admins / platform_admins_read

- Opération : SELECT ; mode : PERMISSIVE ; rôles : `{authenticated}`.
- USING :
```sql
((user_id = auth.uid()) OR is_platform_admin())
```
- WITH CHECK :
```sql
-- absent
```
- Évaluation : Permission OR avec les autres permissives applicables. Identité liée à auth.uid ; vérifier champs modifiables et absence de session. Exception plateforme ; vérifier autorité et traçabilité.

#### Politique 199 — platform_billing_documents / v3_platform_billing_docs_admin

- Opération : ALL ; mode : PERMISSIVE ; rôles : `{authenticated}`.
- USING :
```sql
(is_platform_admin() OR is_school_owner(school_id))
```
- WITH CHECK :
```sql
is_platform_admin()
```
- Évaluation : Permission OR avec les autres permissives applicables. ALL couvre les quatre opérations ; DELETE dépend de USING. Périmètre école explicite ; tester changement de tenant et FK croisées. Exception plateforme ; vérifier autorité et traçabilité. P0 candidat : écriture financière potentielle ; vérifier blocage des écritures directes, RPC atomique et restrictions cumulées.

#### Politique 200 — platform_plans / v1_plans_authenticated_read

- Opération : SELECT ; mode : PERMISSIVE ; rôles : `{authenticated}`.
- USING :
```sql
true
```
- WITH CHECK :
```sql
-- absent
```
- Évaluation : Permission OR avec les autres permissives applicables. P1 candidat : condition vraie sans filtre propre ; vérifier restrictions et grants.

#### Politique 201 — platform_plans / v1_platform_superadmin_plans_read

- Opération : SELECT ; mode : PERMISSIVE ; rôles : `{authenticated}`.
- USING :
```sql
( SELECT is_super_admin() AS is_super_admin)
```
- WITH CHECK :
```sql
-- absent
```
- Évaluation : Permission OR avec les autres permissives applicables. Exception plateforme ; vérifier autorité et traçabilité.

#### Politique 202 — platform_subscriptions / v1_platform_superadmin_read

- Opération : SELECT ; mode : PERMISSIVE ; rôles : `{authenticated}`.
- USING :
```sql
( SELECT is_super_admin() AS is_super_admin)
```
- WITH CHECK :
```sql
-- absent
```
- Évaluation : Permission OR avec les autres permissives applicables. Exception plateforme ; vérifier autorité et traçabilité.

#### Politique 203 — platform_subscriptions / v1_subscription_school_read

- Opération : SELECT ; mode : PERMISSIVE ; rôles : `{authenticated}`.
- USING :
```sql
v4_has_role(school_id, ARRAY['school_admin'::text, 'director'::text])
```
- WITH CHECK :
```sql
-- absent
```
- Évaluation : Permission OR avec les autres permissives applicables. Périmètre école explicite ; tester changement de tenant et FK croisées. Rôles v4 explicites ; vérifier adhésion active et portée.

#### Politique 204 — profiles / v1_profiles_authorized_select

- Opération : SELECT ; mode : PERMISSIVE ; rôles : `{authenticated}`.
- USING :
```sql
((id = auth.uid()) OR is_super_admin() OR v4_has_role(school_id, ARRAY['school_admin'::text, 'director'::text]))
```
- WITH CHECK :
```sql
-- absent
```
- Évaluation : Permission OR avec les autres permissives applicables. Périmètre école explicite ; tester changement de tenant et FK croisées. Identité liée à auth.uid ; vérifier champs modifiables et absence de session. Exception plateforme ; vérifier autorité et traçabilité. Rôles v4 explicites ; vérifier adhésion active et portée.

#### Politique 205 — report_card_snapshots / v3_report_cards_read

- Opération : SELECT ; mode : PERMISSIVE ; rôles : `{authenticated}`.
- USING :
```sql
(is_platform_admin() OR has_school_role(school_id, ARRAY['owner'::text, 'director'::text, 'pedagogic_director'::text, 'school_admin'::text, 'teacher'::text, 'staff'::text]) OR ((is_published_to_family = true) AND (is_parent_of_student(student_id) OR is_student_self(student_id))))
```
- WITH CHECK :
```sql
-- absent
```
- Évaluation : Permission OR avec les autres permissives applicables. Périmètre école explicite ; tester changement de tenant et FK croisées. Lien famille/élève ; tester relation active et cohérence du tenant. Helper historique à comparer à v4. Exception plateforme ; vérifier autorité et traçabilité.

#### Politique 206 — report_card_snapshots / v3_report_cards_write

- Opération : ALL ; mode : PERMISSIVE ; rôles : `{authenticated}`.
- USING :
```sql
(is_platform_admin() OR has_school_role(school_id, ARRAY['owner'::text, 'director'::text, 'pedagogic_director'::text, 'school_admin'::text]))
```
- WITH CHECK :
```sql
(is_platform_admin() OR has_school_role(school_id, ARRAY['owner'::text, 'director'::text, 'pedagogic_director'::text, 'school_admin'::text]))
```
- Évaluation : Permission OR avec les autres permissives applicables. ALL couvre les quatre opérations ; DELETE dépend de USING. Périmètre école explicite ; tester changement de tenant et FK croisées. Helper historique à comparer à v4. Exception plateforme ; vérifier autorité et traçabilité.

#### Politique 207 — report_card_snapshots / v4_module_guard

- Opération : ALL ; mode : RESTRICTIVE ; rôles : `{authenticated}`.
- USING :
```sql
(( SELECT is_platform_admin() AS is_platform_admin) OR v4_module_enabled(school_id, 'M03'::text))
```
- WITH CHECK :
```sql
(( SELECT is_platform_admin() AS is_platform_admin) OR v4_module_enabled(school_id, 'M03'::text))
```
- Évaluation : Restriction AND, ne confère aucun accès seule. ALL couvre les quatre opérations ; DELETE dépend de USING. Périmètre école explicite ; tester changement de tenant et FK croisées. Garde module ; tester désactivation et exception plateforme. Exception plateforme ; vérifier autorité et traçabilité.

#### Politique 208 — role_permissions / v3_role_permissions_manage

- Opération : ALL ; mode : PERMISSIVE ; rôles : `{authenticated}`.
- USING :
```sql
(EXISTS ( SELECT 1
   FROM school_roles sr
  WHERE ((sr.id = role_permissions.role_id) AND (is_platform_admin() OR is_strict_school_owner(sr.school_id)))))
```
- WITH CHECK :
```sql
(EXISTS ( SELECT 1
   FROM school_roles sr
  WHERE ((sr.id = role_permissions.role_id) AND (is_platform_admin() OR is_strict_school_owner(sr.school_id)))))
```
- Évaluation : Permission OR avec les autres permissives applicables. ALL couvre les quatre opérations ; DELETE dépend de USING. Périmètre école explicite ; tester changement de tenant et FK croisées. Exception plateforme ; vérifier autorité et traçabilité. P0 candidat : mutation du référentiel d'autorité ; tester auto-attribution, changement de rôle et délégation.

#### Politique 209 — role_permissions / v3_role_permissions_read

- Opération : SELECT ; mode : PERMISSIVE ; rôles : `{authenticated}`.
- USING :
```sql
(EXISTS ( SELECT 1
   FROM school_roles sr
  WHERE ((sr.id = role_permissions.role_id) AND (is_platform_admin() OR has_school_membership(sr.school_id) OR is_school_owner(sr.school_id)))))
```
- WITH CHECK :
```sql
-- absent
```
- Évaluation : Permission OR avec les autres permissives applicables. Périmètre école explicite ; tester changement de tenant et FK croisées. Helper historique à comparer à v4. Exception plateforme ; vérifier autorité et traçabilité.

#### Politique 210 — rooms / School members can delete rooms

- Opération : DELETE ; mode : PERMISSIVE ; rôles : `{public}`.
- USING :
```sql
(EXISTS ( SELECT 1
   FROM user_profiles up
  WHERE ((up.user_id = auth.uid()) AND (up.school_id = rooms.school_id))))
```
- WITH CHECK :
```sql
-- absent
```
- Évaluation : Permission OR avec les autres permissives applicables. PUBLIC inclut anon ; vérifier grants et refus sans identité, les restrictions authenticated ne couvrent pas anon. Périmètre école explicite ; tester changement de tenant et FK croisées. Helper historique à comparer à v4. Identité liée à auth.uid ; vérifier champs modifiables et absence de session.

#### Politique 211 — rooms / School members can insert rooms

- Opération : INSERT ; mode : PERMISSIVE ; rôles : `{public}`.
- USING :
```sql
-- absent
```
- WITH CHECK :
```sql
(EXISTS ( SELECT 1
   FROM user_profiles up
  WHERE ((up.user_id = auth.uid()) AND (up.school_id = rooms.school_id))))
```
- Évaluation : Permission OR avec les autres permissives applicables. PUBLIC inclut anon ; vérifier grants et refus sans identité, les restrictions authenticated ne couvrent pas anon. Périmètre école explicite ; tester changement de tenant et FK croisées. Helper historique à comparer à v4. Identité liée à auth.uid ; vérifier champs modifiables et absence de session.

#### Politique 212 — rooms / School members can read rooms

- Opération : SELECT ; mode : PERMISSIVE ; rôles : `{public}`.
- USING :
```sql
(is_super_admin() OR (EXISTS ( SELECT 1
   FROM user_profiles up
  WHERE ((up.user_id = auth.uid()) AND (up.school_id = rooms.school_id)))))
```
- WITH CHECK :
```sql
-- absent
```
- Évaluation : Permission OR avec les autres permissives applicables. PUBLIC inclut anon ; vérifier grants et refus sans identité, les restrictions authenticated ne couvrent pas anon. Périmètre école explicite ; tester changement de tenant et FK croisées. Helper historique à comparer à v4. Identité liée à auth.uid ; vérifier champs modifiables et absence de session. Exception plateforme ; vérifier autorité et traçabilité.

#### Politique 213 — rooms / School members can update rooms

- Opération : UPDATE ; mode : PERMISSIVE ; rôles : `{public}`.
- USING :
```sql
(EXISTS ( SELECT 1
   FROM user_profiles up
  WHERE ((up.user_id = auth.uid()) AND (up.school_id = rooms.school_id))))
```
- WITH CHECK :
```sql
-- absent
```
- Évaluation : Permission OR avec les autres permissives applicables. PUBLIC inclut anon ; vérifier grants et refus sans identité, les restrictions authenticated ne couvrent pas anon. WITH CHECK implicite reprend USING. Périmètre école explicite ; tester changement de tenant et FK croisées. Helper historique à comparer à v4. Identité liée à auth.uid ; vérifier champs modifiables et absence de session.

#### Politique 214 — rooms / v4_management_write

- Opération : ALL ; mode : PERMISSIVE ; rôles : `{authenticated}`.
- USING :
```sql
(is_platform_admin() OR v4_is_management(school_id))
```
- WITH CHECK :
```sql
(is_platform_admin() OR v4_is_management(school_id))
```
- Évaluation : Permission OR avec les autres permissives applicables. ALL couvre les quatre opérations ; DELETE dépend de USING. Périmètre école explicite ; tester changement de tenant et FK croisées. Exception plateforme ; vérifier autorité et traçabilité.

#### Politique 215 — rooms / v4_member_read

- Opération : SELECT ; mode : PERMISSIVE ; rôles : `{authenticated}`.
- USING :
```sql
(is_platform_admin() OR v4_is_member(school_id))
```
- WITH CHECK :
```sql
-- absent
```
- Évaluation : Permission OR avec les autres permissives applicables. Périmètre école explicite ; tester changement de tenant et FK croisées. Exception plateforme ; vérifier autorité et traçabilité. Adhésion v4 ; ne garantit pas à elle seule la permission métier.

#### Politique 216 — rooms / v4_tenant_boundary

- Opération : ALL ; mode : RESTRICTIVE ; rôles : `{authenticated}`.
- USING :
```sql
(( SELECT is_platform_admin() AS is_platform_admin) OR v4_is_member(school_id))
```
- WITH CHECK :
```sql
(( SELECT is_platform_admin() AS is_platform_admin) OR v4_is_member(school_id))
```
- Évaluation : Restriction AND, ne confère aucun accès seule. ALL couvre les quatre opérations ; DELETE dépend de USING. Périmètre école explicite ; tester changement de tenant et FK croisées. Exception plateforme ; vérifier autorité et traçabilité. Adhésion v4 ; ne garantit pas à elle seule la permission métier.

#### Politique 217 — rooms / v4_write_guard_del

- Opération : DELETE ; mode : RESTRICTIVE ; rôles : `{authenticated}`.
- USING :
```sql
(is_platform_admin() OR v4_is_management(school_id))
```
- WITH CHECK :
```sql
-- absent
```
- Évaluation : Restriction AND, ne confère aucun accès seule. Périmètre école explicite ; tester changement de tenant et FK croisées. Exception plateforme ; vérifier autorité et traçabilité.

#### Politique 218 — rooms / v4_write_guard_ins

- Opération : INSERT ; mode : RESTRICTIVE ; rôles : `{authenticated}`.
- USING :
```sql
-- absent
```
- WITH CHECK :
```sql
(is_platform_admin() OR v4_is_management(school_id))
```
- Évaluation : Restriction AND, ne confère aucun accès seule. Périmètre école explicite ; tester changement de tenant et FK croisées. Exception plateforme ; vérifier autorité et traçabilité.

#### Politique 219 — rooms / v4_write_guard_upd

- Opération : UPDATE ; mode : RESTRICTIVE ; rôles : `{authenticated}`.
- USING :
```sql
(is_platform_admin() OR v4_is_management(school_id))
```
- WITH CHECK :
```sql
(is_platform_admin() OR v4_is_management(school_id))
```
- Évaluation : Restriction AND, ne confère aucun accès seule. Périmètre école explicite ; tester changement de tenant et FK croisées. Exception plateforme ; vérifier autorité et traçabilité.

#### Politique 220 — saas_commercial_agreements / saas_agreements_insert

- Opération : INSERT ; mode : PERMISSIVE ; rôles : `{authenticated}`.
- USING :
```sql
-- absent
```
- WITH CHECK :
```sql
is_platform_admin()
```
- Évaluation : Permission OR avec les autres permissives applicables. Exception plateforme ; vérifier autorité et traçabilité.

#### Politique 221 — saas_commercial_agreements / saas_agreements_select

- Opération : SELECT ; mode : PERMISSIVE ; rôles : `{authenticated}`.
- USING :
```sql
is_platform_admin()
```
- WITH CHECK :
```sql
-- absent
```
- Évaluation : Permission OR avec les autres permissives applicables. Exception plateforme ; vérifier autorité et traçabilité.

#### Politique 222 — saas_commercial_agreements / saas_agreements_update

- Opération : UPDATE ; mode : PERMISSIVE ; rôles : `{authenticated}`.
- USING :
```sql
(is_platform_admin() AND (status = 'draft'::text))
```
- WITH CHECK :
```sql
is_platform_admin()
```
- Évaluation : Permission OR avec les autres permissives applicables. Exception plateforme ; vérifier autorité et traçabilité.

#### Politique 223 — saas_invitation_send_reservations / saas_invitation_send_reservations_insert

- Opération : INSERT ; mode : PERMISSIVE ; rôles : `{authenticated}`.
- USING :
```sql
-- absent
```
- WITH CHECK :
```sql
is_platform_admin()
```
- Évaluation : Permission OR avec les autres permissives applicables. Exception plateforme ; vérifier autorité et traçabilité. P1 candidat : mutation identité/invitation ; vérifier champs privilégiés, acceptation et identité cible.

#### Politique 224 — saas_invitation_send_reservations / saas_invitation_send_reservations_select

- Opération : SELECT ; mode : PERMISSIVE ; rôles : `{authenticated}`.
- USING :
```sql
is_platform_admin()
```
- WITH CHECK :
```sql
-- absent
```
- Évaluation : Permission OR avec les autres permissives applicables. Exception plateforme ; vérifier autorité et traçabilité.

#### Politique 225 — saas_invitation_send_reservations / saas_invitation_send_reservations_update

- Opération : UPDATE ; mode : PERMISSIVE ; rôles : `{authenticated}`.
- USING :
```sql
is_platform_admin()
```
- WITH CHECK :
```sql
is_platform_admin()
```
- Évaluation : Permission OR avec les autres permissives applicables. Exception plateforme ; vérifier autorité et traçabilité. P1 candidat : mutation identité/invitation ; vérifier champs privilégiés, acceptation et identité cible.

#### Politique 226 — saas_invoices / v3_saas_invoices_read

- Opération : SELECT ; mode : PERMISSIVE ; rôles : `{authenticated}`.
- USING :
```sql
(is_platform_admin() OR is_school_owner(school_id))
```
- WITH CHECK :
```sql
-- absent
```
- Évaluation : Permission OR avec les autres permissives applicables. Périmètre école explicite ; tester changement de tenant et FK croisées. Exception plateforme ; vérifier autorité et traçabilité.

#### Politique 227 — saas_invoices / v4_saas_invoices_scope

- Opération : ALL ; mode : RESTRICTIVE ; rôles : `{authenticated}`.
- USING :
```sql
(is_platform_admin() OR v4_has_role(school_id, ARRAY['owner'::text]))
```
- WITH CHECK :
```sql
is_platform_admin()
```
- Évaluation : Restriction AND, ne confère aucun accès seule. ALL couvre les quatre opérations ; DELETE dépend de USING. Périmètre école explicite ; tester changement de tenant et FK croisées. Exception plateforme ; vérifier autorité et traçabilité. Rôles v4 explicites ; vérifier adhésion active et portée.

#### Politique 228 — saas_invoices / v4_saas_invoices_select

- Opération : SELECT ; mode : PERMISSIVE ; rôles : `{authenticated}`.
- USING :
```sql
(is_platform_admin() OR is_school_owner(school_id))
```
- WITH CHECK :
```sql
-- absent
```
- Évaluation : Permission OR avec les autres permissives applicables. Périmètre école explicite ; tester changement de tenant et FK croisées. Exception plateforme ; vérifier autorité et traçabilité.

#### Politique 229 — saas_owner_invitations / saas_owner_invitations_select

- Opération : SELECT ; mode : PERMISSIVE ; rôles : `{authenticated}`.
- USING :
```sql
is_platform_admin()
```
- WITH CHECK :
```sql
-- absent
```
- Évaluation : Permission OR avec les autres permissives applicables. Exception plateforme ; vérifier autorité et traçabilité.

#### Politique 230 — saas_payments / v3_saas_payments_read

- Opération : SELECT ; mode : PERMISSIVE ; rôles : `{authenticated}`.
- USING :
```sql
is_platform_admin()
```
- WITH CHECK :
```sql
-- absent
```
- Évaluation : Permission OR avec les autres permissives applicables. Exception plateforme ; vérifier autorité et traçabilité.

#### Politique 231 — saas_payments / v4_saas_payments_select

- Opération : SELECT ; mode : PERMISSIVE ; rôles : `{authenticated}`.
- USING :
```sql
is_platform_admin()
```
- WITH CHECK :
```sql
-- absent
```
- Évaluation : Permission OR avec les autres permissives applicables. Exception plateforme ; vérifier autorité et traçabilité.

#### Politique 232 — saas_plans / v3_saas_plans_anon_read

- Opération : SELECT ; mode : PERMISSIVE ; rôles : `{anon}`.
- USING :
```sql
(is_active = true)
```
- WITH CHECK :
```sql
-- absent
```
- Évaluation : Permission OR avec les autres permissives applicables.

#### Politique 233 — saas_plans / v3_saas_plans_read

- Opération : SELECT ; mode : PERMISSIVE ; rôles : `{authenticated}`.
- USING :
```sql
((is_active = true) OR is_platform_admin())
```
- WITH CHECK :
```sql
-- absent
```
- Évaluation : Permission OR avec les autres permissives applicables. Exception plateforme ; vérifier autorité et traçabilité.

#### Politique 234 — saas_plans / v3_saas_plans_write

- Opération : ALL ; mode : PERMISSIVE ; rôles : `{authenticated}`.
- USING :
```sql
is_platform_admin()
```
- WITH CHECK :
```sql
is_platform_admin()
```
- Évaluation : Permission OR avec les autres permissives applicables. ALL couvre les quatre opérations ; DELETE dépend de USING. Exception plateforme ; vérifier autorité et traçabilité.

#### Politique 235 — saas_prospect_events / saas_prospect_events_insert

- Opération : INSERT ; mode : PERMISSIVE ; rôles : `{authenticated}`.
- USING :
```sql
-- absent
```
- WITH CHECK :
```sql
is_platform_admin()
```
- Évaluation : Permission OR avec les autres permissives applicables. Exception plateforme ; vérifier autorité et traçabilité.

#### Politique 236 — saas_prospect_events / saas_prospect_events_select

- Opération : SELECT ; mode : PERMISSIVE ; rôles : `{authenticated}`.
- USING :
```sql
is_platform_admin()
```
- WITH CHECK :
```sql
-- absent
```
- Évaluation : Permission OR avec les autres permissives applicables. Exception plateforme ; vérifier autorité et traçabilité.

#### Politique 237 — saas_prospects / v4_saas_prospects_insert

- Opération : INSERT ; mode : PERMISSIVE ; rôles : `{authenticated}`.
- USING :
```sql
-- absent
```
- WITH CHECK :
```sql
is_platform_admin()
```
- Évaluation : Permission OR avec les autres permissives applicables. Exception plateforme ; vérifier autorité et traçabilité.

#### Politique 238 — saas_prospects / v4_saas_prospects_select

- Opération : SELECT ; mode : PERMISSIVE ; rôles : `{authenticated}`.
- USING :
```sql
is_platform_admin()
```
- WITH CHECK :
```sql
-- absent
```
- Évaluation : Permission OR avec les autres permissives applicables. Exception plateforme ; vérifier autorité et traçabilité.

#### Politique 239 — saas_prospects / v4_saas_prospects_update

- Opération : UPDATE ; mode : PERMISSIVE ; rôles : `{authenticated}`.
- USING :
```sql
is_platform_admin()
```
- WITH CHECK :
```sql
is_platform_admin()
```
- Évaluation : Permission OR avec les autres permissives applicables. Exception plateforme ; vérifier autorité et traçabilité.

#### Politique 240 — saas_subscriptions / v3_saas_subscriptions_read

- Opération : SELECT ; mode : PERMISSIVE ; rôles : `{authenticated}`.
- USING :
```sql
(is_platform_admin() OR is_school_owner(school_id))
```
- WITH CHECK :
```sql
-- absent
```
- Évaluation : Permission OR avec les autres permissives applicables. Périmètre école explicite ; tester changement de tenant et FK croisées. Exception plateforme ; vérifier autorité et traçabilité.

### REF-004-B5 — Politiques 241 à 300

#### Politique 241 — saas_subscriptions / v4_saas_subscriptions_scope

- Opération : ALL ; mode : RESTRICTIVE ; rôles : `{authenticated}`.
- USING :
```sql
(is_platform_admin() OR v4_has_role(school_id, ARRAY['owner'::text]))
```
- WITH CHECK :
```sql
is_platform_admin()
```
- Évaluation : Restriction AND, ne confère aucun accès seule. ALL couvre les quatre opérations ; DELETE dépend de USING. Périmètre école explicite ; tester changement de tenant et FK croisées. Exception plateforme ; vérifier autorité et traçabilité. Rôles v4 explicites ; vérifier adhésion active et portée.

#### Politique 242 — saas_subscriptions / v4_saas_subscriptions_select

- Opération : SELECT ; mode : PERMISSIVE ; rôles : `{authenticated}`.
- USING :
```sql
(is_platform_admin() OR is_school_owner(school_id))
```
- WITH CHECK :
```sql
-- absent
```
- Évaluation : Permission OR avec les autres permissives applicables. Périmètre école explicite ; tester changement de tenant et FK croisées. Exception plateforme ; vérifier autorité et traçabilité.

#### Politique 243 — saas_support_tickets / v3_saas_tickets_access

- Opération : ALL ; mode : PERMISSIVE ; rôles : `{authenticated}`.
- USING :
```sql
(is_platform_admin() OR (created_by = auth.uid()) OR ((school_id IS NOT NULL) AND is_school_owner(school_id)))
```
- WITH CHECK :
```sql
(is_platform_admin() OR (created_by = auth.uid()) OR ((school_id IS NOT NULL) AND is_school_owner(school_id)))
```
- Évaluation : Permission OR avec les autres permissives applicables. ALL couvre les quatre opérations ; DELETE dépend de USING. Périmètre école explicite ; tester changement de tenant et FK croisées. Identité liée à auth.uid ; vérifier champs modifiables et absence de session. Exception plateforme ; vérifier autorité et traçabilité.

#### Politique 244 — school_branding / v3_school_branding_manage

- Opération : ALL ; mode : PERMISSIVE ; rôles : `{authenticated}`.
- USING :
```sql
(is_platform_admin() OR v3_branding_can_manage(school_id))
```
- WITH CHECK :
```sql
(is_platform_admin() OR v3_branding_can_manage(school_id))
```
- Évaluation : Permission OR avec les autres permissives applicables. ALL couvre les quatre opérations ; DELETE dépend de USING. Périmètre école explicite ; tester changement de tenant et FK croisées. Exception plateforme ; vérifier autorité et traçabilité.

#### Politique 245 — school_branding / v3_school_branding_read

- Opération : SELECT ; mode : PERMISSIVE ; rôles : `{authenticated}`.
- USING :
```sql
(is_platform_admin() OR has_school_membership(school_id))
```
- WITH CHECK :
```sql
-- absent
```
- Évaluation : Permission OR avec les autres permissives applicables. Périmètre école explicite ; tester changement de tenant et FK croisées. Helper historique à comparer à v4. Exception plateforme ; vérifier autorité et traçabilité.

#### Politique 246 — school_cash_registers / school_cash_registers_select_scoped

- Opération : SELECT ; mode : PERMISSIVE ; rôles : `{authenticated}`.
- USING :
```sql
(v4_module_enabled(school_id, 'M05'::text) AND v4_has_role(school_id, ARRAY['owner'::text, 'director'::text, 'finance'::text, 'school_admin'::text]))
```
- WITH CHECK :
```sql
-- absent
```
- Évaluation : Permission OR avec les autres permissives applicables. Périmètre école explicite ; tester changement de tenant et FK croisées. Garde module ; tester désactivation et exception plateforme. Rôles v4 explicites ; vérifier adhésion active et portée.

#### Politique 247 — school_document_grants / v4_doc_grants_read_own

- Opération : SELECT ; mode : PERMISSIVE ; rôles : `{authenticated}`.
- USING :
```sql
((user_id = auth.uid()) OR (granted_by = auth.uid()) OR is_platform_admin() OR has_school_role(school_id, ARRAY['owner'::text, 'director'::text, 'school_admin'::text]))
```
- WITH CHECK :
```sql
-- absent
```
- Évaluation : Permission OR avec les autres permissives applicables. Périmètre école explicite ; tester changement de tenant et FK croisées. Helper historique à comparer à v4. Identité liée à auth.uid ; vérifier champs modifiables et absence de session. Exception plateforme ; vérifier autorité et traçabilité.

#### Politique 248 — school_document_grants / v4_doc_grants_staff

- Opération : ALL ; mode : PERMISSIVE ; rôles : `{authenticated}`.
- USING :
```sql
(is_platform_admin() OR has_school_role(school_id, ARRAY['owner'::text, 'director'::text, 'school_admin'::text]))
```
- WITH CHECK :
```sql
(is_platform_admin() OR has_school_role(school_id, ARRAY['owner'::text, 'director'::text, 'school_admin'::text]))
```
- Évaluation : Permission OR avec les autres permissives applicables. ALL couvre les quatre opérations ; DELETE dépend de USING. Périmètre école explicite ; tester changement de tenant et FK croisées. Helper historique à comparer à v4. Exception plateforme ; vérifier autorité et traçabilité.

#### Politique 249 — school_documents / v3_tenant_manager_write

- Opération : ALL ; mode : PERMISSIVE ; rôles : `{authenticated}`.
- USING :
```sql
(is_platform_admin() OR has_school_role(school_id, ARRAY['owner'::text, 'director'::text, 'pedagogic_director'::text, 'school_admin'::text, 'staff'::text]))
```
- WITH CHECK :
```sql
(is_platform_admin() OR has_school_role(school_id, ARRAY['owner'::text, 'director'::text, 'pedagogic_director'::text, 'school_admin'::text, 'staff'::text]))
```
- Évaluation : Permission OR avec les autres permissives applicables. ALL couvre les quatre opérations ; DELETE dépend de USING. Périmètre école explicite ; tester changement de tenant et FK croisées. Helper historique à comparer à v4. Exception plateforme ; vérifier autorité et traçabilité.

#### Politique 250 — school_documents / v4_documents_read

- Opération : SELECT ; mode : PERMISSIVE ; rôles : `{authenticated}`.
- USING :
```sql
(is_platform_admin() OR v4_is_office_staff(school_id) OR (uploaded_by = auth.uid()) OR ((owner_entity_type = 'student'::text) AND (is_parent_of_student(owner_entity_id) OR is_student_self(owner_entity_id))))
```
- WITH CHECK :
```sql
-- absent
```
- Évaluation : Permission OR avec les autres permissives applicables. Périmètre école explicite ; tester changement de tenant et FK croisées. Lien famille/élève ; tester relation active et cohérence du tenant. Identité liée à auth.uid ; vérifier champs modifiables et absence de session. Exception plateforme ; vérifier autorité et traçabilité.

#### Politique 251 — school_documents / v4_module_guard

- Opération : ALL ; mode : RESTRICTIVE ; rôles : `{authenticated}`.
- USING :
```sql
(( SELECT is_platform_admin() AS is_platform_admin) OR v4_module_enabled(school_id, 'M13'::text))
```
- WITH CHECK :
```sql
(( SELECT is_platform_admin() AS is_platform_admin) OR v4_module_enabled(school_id, 'M13'::text))
```
- Évaluation : Restriction AND, ne confère aucun accès seule. ALL couvre les quatre opérations ; DELETE dépend de USING. Périmètre école explicite ; tester changement de tenant et FK croisées. Garde module ; tester désactivation et exception plateforme. Exception plateforme ; vérifier autorité et traçabilité.

#### Politique 252 — school_expenses / v3_school_expenses_access

- Opération : ALL ; mode : PERMISSIVE ; rôles : `{authenticated}`.
- USING :
```sql
(is_platform_admin() OR has_school_role(school_id, ARRAY['owner'::text, 'director'::text, 'finance'::text, 'school_admin'::text]))
```
- WITH CHECK :
```sql
(is_platform_admin() OR has_school_role(school_id, ARRAY['owner'::text, 'director'::text, 'finance'::text, 'school_admin'::text]))
```
- Évaluation : Permission OR avec les autres permissives applicables. ALL couvre les quatre opérations ; DELETE dépend de USING. Périmètre école explicite ; tester changement de tenant et FK croisées. Helper historique à comparer à v4. Exception plateforme ; vérifier autorité et traçabilité.

#### Politique 253 — school_expenses / v4_module_guard

- Opération : ALL ; mode : RESTRICTIVE ; rôles : `{authenticated}`.
- USING :
```sql
(( SELECT is_platform_admin() AS is_platform_admin) OR v4_module_enabled(school_id, 'M05'::text))
```
- WITH CHECK :
```sql
(( SELECT is_platform_admin() AS is_platform_admin) OR v4_module_enabled(school_id, 'M05'::text))
```
- Évaluation : Restriction AND, ne confère aucun accès seule. ALL couvre les quatre opérations ; DELETE dépend de USING. Périmètre école explicite ; tester changement de tenant et FK croisées. Garde module ; tester désactivation et exception plateforme. Exception plateforme ; vérifier autorité et traçabilité.

#### Politique 254 — school_expenses / v4_school_finance_del

- Opération : DELETE ; mode : RESTRICTIVE ; rôles : `{authenticated}`.
- USING :
```sql
v4_has_role(school_id, ARRAY['owner'::text, 'director'::text])
```
- WITH CHECK :
```sql
-- absent
```
- Évaluation : Restriction AND, ne confère aucun accès seule. Périmètre école explicite ; tester changement de tenant et FK croisées. Rôles v4 explicites ; vérifier adhésion active et portée.

#### Politique 255 — school_expenses / v4_school_finance_ins

- Opération : INSERT ; mode : RESTRICTIVE ; rôles : `{authenticated}`.
- USING :
```sql
-- absent
```
- WITH CHECK :
```sql
v4_has_role(school_id, ARRAY['owner'::text, 'director'::text, 'finance'::text, 'school_admin'::text])
```
- Évaluation : Restriction AND, ne confère aucun accès seule. Périmètre école explicite ; tester changement de tenant et FK croisées. Rôles v4 explicites ; vérifier adhésion active et portée.

#### Politique 256 — school_expenses / v4_school_finance_upd

- Opération : UPDATE ; mode : RESTRICTIVE ; rôles : `{authenticated}`.
- USING :
```sql
v4_has_role(school_id, ARRAY['owner'::text, 'director'::text, 'finance'::text, 'school_admin'::text])
```
- WITH CHECK :
```sql
-- absent
```
- Évaluation : Restriction AND, ne confère aucun accès seule. WITH CHECK implicite reprend USING. Périmètre école explicite ; tester changement de tenant et FK croisées. Rôles v4 explicites ; vérifier adhésion active et portée.

#### Politique 257 — school_fee_schedules / v3_fee_schedules_access

- Opération : ALL ; mode : PERMISSIVE ; rôles : `{authenticated}`.
- USING :
```sql
(is_platform_admin() OR has_school_membership(school_id))
```
- WITH CHECK :
```sql
(is_platform_admin() OR has_school_role(school_id, ARRAY['owner'::text, 'director'::text, 'finance'::text, 'school_admin'::text]))
```
- Évaluation : Permission OR avec les autres permissives applicables. ALL couvre les quatre opérations ; DELETE dépend de USING. Périmètre école explicite ; tester changement de tenant et FK croisées. Helper historique à comparer à v4. Exception plateforme ; vérifier autorité et traçabilité. P0 candidat : écriture financière potentielle ; vérifier blocage des écritures directes, RPC atomique et restrictions cumulées. P1 candidat : adhésion potentiellement suffisante pour DELETE ; vérifier restrictions et grants.

#### Politique 258 — school_fee_schedules / v4_module_guard

- Opération : ALL ; mode : RESTRICTIVE ; rôles : `{authenticated}`.
- USING :
```sql
(( SELECT is_platform_admin() AS is_platform_admin) OR v4_module_enabled(school_id, 'M05'::text))
```
- WITH CHECK :
```sql
(( SELECT is_platform_admin() AS is_platform_admin) OR v4_module_enabled(school_id, 'M05'::text))
```
- Évaluation : Restriction AND, ne confère aucun accès seule. ALL couvre les quatre opérations ; DELETE dépend de USING. Périmètre école explicite ; tester changement de tenant et FK croisées. Garde module ; tester désactivation et exception plateforme. Exception plateforme ; vérifier autorité et traçabilité.

#### Politique 259 — school_fee_schedules / v4_school_finance_del

- Opération : DELETE ; mode : RESTRICTIVE ; rôles : `{authenticated}`.
- USING :
```sql
v4_has_role(school_id, ARRAY['owner'::text, 'director'::text])
```
- WITH CHECK :
```sql
-- absent
```
- Évaluation : Restriction AND, ne confère aucun accès seule. Périmètre école explicite ; tester changement de tenant et FK croisées. Rôles v4 explicites ; vérifier adhésion active et portée.

#### Politique 260 — school_fee_schedules / v4_school_finance_ins

- Opération : INSERT ; mode : RESTRICTIVE ; rôles : `{authenticated}`.
- USING :
```sql
-- absent
```
- WITH CHECK :
```sql
v4_has_role(school_id, ARRAY['owner'::text, 'director'::text, 'finance'::text, 'school_admin'::text])
```
- Évaluation : Restriction AND, ne confère aucun accès seule. Périmètre école explicite ; tester changement de tenant et FK croisées. Rôles v4 explicites ; vérifier adhésion active et portée.

#### Politique 261 — school_fee_schedules / v4_school_finance_upd

- Opération : UPDATE ; mode : RESTRICTIVE ; rôles : `{authenticated}`.
- USING :
```sql
v4_has_role(school_id, ARRAY['owner'::text, 'director'::text, 'finance'::text, 'school_admin'::text])
```
- WITH CHECK :
```sql
-- absent
```
- Évaluation : Restriction AND, ne confère aucun accès seule. WITH CHECK implicite reprend USING. Périmètre école explicite ; tester changement de tenant et FK croisées. Rôles v4 explicites ; vérifier adhésion active et portée.

#### Politique 262 — school_groups / v3_school_groups_access

- Opération : ALL ; mode : PERMISSIVE ; rôles : `{authenticated}`.
- USING :
```sql
((owner_user_id = auth.uid()) OR is_platform_admin())
```
- WITH CHECK :
```sql
((owner_user_id = auth.uid()) OR is_platform_admin())
```
- Évaluation : Permission OR avec les autres permissives applicables. ALL couvre les quatre opérations ; DELETE dépend de USING. Identité liée à auth.uid ; vérifier champs modifiables et absence de session. Exception plateforme ; vérifier autorité et traçabilité.

#### Politique 263 — school_invoices / school_invoices_select_scoped

- Opération : SELECT ; mode : PERMISSIVE ; rôles : `{authenticated}`.
- USING :
```sql
(v4_module_enabled(school_id, 'M05'::text) AND (v4_has_role(school_id, ARRAY['owner'::text, 'director'::text, 'finance'::text, 'school_admin'::text]) OR is_parent_of_student(student_id) OR is_student_self(student_id)))
```
- WITH CHECK :
```sql
-- absent
```
- Évaluation : Permission OR avec les autres permissives applicables. Périmètre école explicite ; tester changement de tenant et FK croisées. Garde module ; tester désactivation et exception plateforme. Lien famille/élève ; tester relation active et cohérence du tenant. Rôles v4 explicites ; vérifier adhésion active et portée.

#### Politique 264 — school_membership_audit / v3_membership_audit_read

- Opération : SELECT ; mode : PERMISSIVE ; rôles : `{authenticated}`.
- USING :
```sql
(is_platform_admin() OR is_school_owner(school_id))
```
- WITH CHECK :
```sql
-- absent
```
- Évaluation : Permission OR avec les autres permissives applicables. Périmètre école explicite ; tester changement de tenant et FK croisées. Exception plateforme ; vérifier autorité et traçabilité.

#### Politique 265 — school_memberships / membership_select_self

- Opération : SELECT ; mode : PERMISSIVE ; rôles : `{authenticated}`.
- USING :
```sql
(user_id = ( SELECT auth.uid() AS uid))
```
- WITH CHECK :
```sql
-- absent
```
- Évaluation : Permission OR avec les autres permissives applicables. Identité liée à auth.uid ; vérifier champs modifiables et absence de session.

#### Politique 266 — school_modules / School members can read school_modules

- Opération : SELECT ; mode : PERMISSIVE ; rôles : `{public}`.
- USING :
```sql
(is_super_admin() OR is_school_member(school_id))
```
- WITH CHECK :
```sql
-- absent
```
- Évaluation : Permission OR avec les autres permissives applicables. PUBLIC inclut anon ; vérifier grants et refus sans identité, les restrictions authenticated ne couvrent pas anon. Périmètre école explicite ; tester changement de tenant et FK croisées. Exception plateforme ; vérifier autorité et traçabilité.

#### Politique 267 — school_modules / Super admins or school admins can delete school_modules

- Opération : DELETE ; mode : PERMISSIVE ; rôles : `{public}`.
- USING :
```sql
(is_super_admin() OR (EXISTS ( SELECT 1
   FROM user_profiles up
  WHERE ((up.user_id = auth.uid()) AND (up.role = 'school_admin'::text) AND (up.school_id = school_modules.school_id)))))
```
- WITH CHECK :
```sql
-- absent
```
- Évaluation : Permission OR avec les autres permissives applicables. PUBLIC inclut anon ; vérifier grants et refus sans identité, les restrictions authenticated ne couvrent pas anon. Périmètre école explicite ; tester changement de tenant et FK croisées. Helper historique à comparer à v4. Identité liée à auth.uid ; vérifier champs modifiables et absence de session. Exception plateforme ; vérifier autorité et traçabilité.

#### Politique 268 — school_modules / Super admins or school admins can insert school_modules

- Opération : INSERT ; mode : PERMISSIVE ; rôles : `{public}`.
- USING :
```sql
-- absent
```
- WITH CHECK :
```sql
(is_super_admin() OR (EXISTS ( SELECT 1
   FROM user_profiles up
  WHERE ((up.user_id = auth.uid()) AND (up.role = 'school_admin'::text) AND (up.school_id = school_modules.school_id)))))
```
- Évaluation : Permission OR avec les autres permissives applicables. PUBLIC inclut anon ; vérifier grants et refus sans identité, les restrictions authenticated ne couvrent pas anon. Périmètre école explicite ; tester changement de tenant et FK croisées. Helper historique à comparer à v4. Identité liée à auth.uid ; vérifier champs modifiables et absence de session. Exception plateforme ; vérifier autorité et traçabilité.

#### Politique 269 — school_modules / Super admins or school admins can update school_modules

- Opération : UPDATE ; mode : PERMISSIVE ; rôles : `{public}`.
- USING :
```sql
(is_super_admin() OR (EXISTS ( SELECT 1
   FROM user_profiles up
  WHERE ((up.user_id = auth.uid()) AND (up.role = 'school_admin'::text) AND (up.school_id = school_modules.school_id)))))
```
- WITH CHECK :
```sql
(is_super_admin() OR (EXISTS ( SELECT 1
   FROM user_profiles up
  WHERE ((up.user_id = auth.uid()) AND (up.role = 'school_admin'::text) AND (up.school_id = school_modules.school_id)))))
```
- Évaluation : Permission OR avec les autres permissives applicables. PUBLIC inclut anon ; vérifier grants et refus sans identité, les restrictions authenticated ne couvrent pas anon. Périmètre école explicite ; tester changement de tenant et FK croisées. Helper historique à comparer à v4. Identité liée à auth.uid ; vérifier champs modifiables et absence de session. Exception plateforme ; vérifier autorité et traçabilité.

#### Politique 270 — school_modules / v4_tenant_boundary

- Opération : ALL ; mode : RESTRICTIVE ; rôles : `{authenticated}`.
- USING :
```sql
(( SELECT is_platform_admin() AS is_platform_admin) OR v4_is_member(school_id))
```
- WITH CHECK :
```sql
(( SELECT is_platform_admin() AS is_platform_admin) OR v4_is_member(school_id))
```
- Évaluation : Restriction AND, ne confère aucun accès seule. ALL couvre les quatre opérations ; DELETE dépend de USING. Périmètre école explicite ; tester changement de tenant et FK croisées. Exception plateforme ; vérifier autorité et traçabilité. Adhésion v4 ; ne garantit pas à elle seule la permission métier.

#### Politique 271 — school_payments / school_payments_select_scoped

- Opération : SELECT ; mode : PERMISSIVE ; rôles : `{authenticated}`.
- USING :
```sql
(v4_module_enabled(school_id, 'M05'::text) AND (v4_has_role(school_id, ARRAY['owner'::text, 'director'::text, 'finance'::text, 'school_admin'::text]) OR (EXISTS ( SELECT 1
   FROM school_invoices si
  WHERE ((si.id = school_payments.invoice_id) AND (si.school_id = school_payments.school_id) AND (is_parent_of_student(si.student_id) OR is_student_self(si.student_id)))))))
```
- WITH CHECK :
```sql
-- absent
```
- Évaluation : Permission OR avec les autres permissives applicables. Périmètre école explicite ; tester changement de tenant et FK croisées. Garde module ; tester désactivation et exception plateforme. Lien famille/élève ; tester relation active et cohérence du tenant. Rôles v4 explicites ; vérifier adhésion active et portée.

#### Politique 272 — school_roles / school_roles_guard_delete

- Opération : DELETE ; mode : RESTRICTIVE ; rôles : `{authenticated}`.
- USING :
```sql
(is_platform_admin() OR ((origin = 'custom'::text) AND (lower(btrim(code)) <> ALL (ARRAY['owner'::text, 'super_admin'::text, 'director'::text, 'school_admin'::text])) AND ((NOT is_sensitive) OR is_strict_school_owner(school_id))))
```
- WITH CHECK :
```sql
-- absent
```
- Évaluation : Restriction AND, ne confère aucun accès seule. Périmètre école explicite ; tester changement de tenant et FK croisées. Exception plateforme ; vérifier autorité et traçabilité.

#### Politique 273 — school_roles / school_roles_guard_insert

- Opération : INSERT ; mode : RESTRICTIVE ; rôles : `{authenticated}`.
- USING :
```sql
-- absent
```
- WITH CHECK :
```sql
(is_platform_admin() OR ((origin = 'custom'::text) AND (NOT is_sensitive) AND (lower(btrim(code)) <> ALL (ARRAY['owner'::text, 'super_admin'::text, 'director'::text, 'school_admin'::text]))) OR (is_strict_school_owner(school_id) AND (origin = 'custom'::text) AND (lower(btrim(code)) <> ALL (ARRAY['owner'::text, 'super_admin'::text, 'director'::text, 'school_admin'::text]))))
```
- Évaluation : Restriction AND, ne confère aucun accès seule. Périmètre école explicite ; tester changement de tenant et FK croisées. Exception plateforme ; vérifier autorité et traçabilité.

#### Politique 274 — school_roles / school_roles_guard_update

- Opération : UPDATE ; mode : RESTRICTIVE ; rôles : `{authenticated}`.
- USING :
```sql
(is_platform_admin() OR ((origin = 'custom'::text) AND (lower(btrim(code)) <> ALL (ARRAY['owner'::text, 'super_admin'::text, 'director'::text, 'school_admin'::text])) AND ((NOT is_sensitive) OR is_strict_school_owner(school_id))))
```
- WITH CHECK :
```sql
(is_platform_admin() OR ((origin = 'custom'::text) AND (lower(btrim(code)) <> ALL (ARRAY['owner'::text, 'super_admin'::text, 'director'::text, 'school_admin'::text])) AND ((NOT is_sensitive) OR is_strict_school_owner(school_id))))
```
- Évaluation : Restriction AND, ne confère aucun accès seule. Périmètre école explicite ; tester changement de tenant et FK croisées. Exception plateforme ; vérifier autorité et traçabilité.

#### Politique 275 — school_roles / v3_school_roles_read

- Opération : SELECT ; mode : PERMISSIVE ; rôles : `{authenticated}`.
- USING :
```sql
(is_platform_admin() OR has_school_membership(school_id) OR is_school_owner(school_id))
```
- WITH CHECK :
```sql
-- absent
```
- Évaluation : Permission OR avec les autres permissives applicables. Périmètre école explicite ; tester changement de tenant et FK croisées. Helper historique à comparer à v4. Exception plateforme ; vérifier autorité et traçabilité.

#### Politique 276 — school_roles / v3_school_roles_write

- Opération : ALL ; mode : PERMISSIVE ; rôles : `{authenticated}`.
- USING :
```sql
(is_platform_admin() OR is_school_owner(school_id))
```
- WITH CHECK :
```sql
(is_platform_admin() OR is_school_owner(school_id))
```
- Évaluation : Permission OR avec les autres permissives applicables. ALL couvre les quatre opérations ; DELETE dépend de USING. Périmètre école explicite ; tester changement de tenant et FK croisées. Exception plateforme ; vérifier autorité et traçabilité. P0 candidat : mutation du référentiel d'autorité ; tester auto-attribution, changement de rôle et délégation.

#### Politique 277 — school_scholarships / v3_scholarships_access

- Opération : ALL ; mode : PERMISSIVE ; rôles : `{authenticated}`.
- USING :
```sql
(is_platform_admin() OR is_parent_of_student(student_id) OR has_school_role(school_id, ARRAY['owner'::text, 'director'::text, 'finance'::text, 'school_admin'::text]))
```
- WITH CHECK :
```sql
(is_platform_admin() OR has_school_role(school_id, ARRAY['owner'::text, 'director'::text, 'finance'::text]))
```
- Évaluation : Permission OR avec les autres permissives applicables. ALL couvre les quatre opérations ; DELETE dépend de USING. Périmètre école explicite ; tester changement de tenant et FK croisées. Lien famille/élève ; tester relation active et cohérence du tenant. Helper historique à comparer à v4. Exception plateforme ; vérifier autorité et traçabilité.

#### Politique 278 — school_scholarships / v4_module_guard

- Opération : ALL ; mode : RESTRICTIVE ; rôles : `{authenticated}`.
- USING :
```sql
(( SELECT is_platform_admin() AS is_platform_admin) OR v4_module_enabled(school_id, 'M05'::text))
```
- WITH CHECK :
```sql
(( SELECT is_platform_admin() AS is_platform_admin) OR v4_module_enabled(school_id, 'M05'::text))
```
- Évaluation : Restriction AND, ne confère aucun accès seule. ALL couvre les quatre opérations ; DELETE dépend de USING. Périmètre école explicite ; tester changement de tenant et FK croisées. Garde module ; tester désactivation et exception plateforme. Exception plateforme ; vérifier autorité et traçabilité.

#### Politique 279 — school_scholarships / v4_school_finance_del

- Opération : DELETE ; mode : RESTRICTIVE ; rôles : `{authenticated}`.
- USING :
```sql
v4_has_role(school_id, ARRAY['owner'::text, 'director'::text])
```
- WITH CHECK :
```sql
-- absent
```
- Évaluation : Restriction AND, ne confère aucun accès seule. Périmètre école explicite ; tester changement de tenant et FK croisées. Rôles v4 explicites ; vérifier adhésion active et portée.

#### Politique 280 — school_scholarships / v4_school_finance_ins

- Opération : INSERT ; mode : RESTRICTIVE ; rôles : `{authenticated}`.
- USING :
```sql
-- absent
```
- WITH CHECK :
```sql
v4_has_role(school_id, ARRAY['owner'::text, 'director'::text, 'finance'::text, 'school_admin'::text])
```
- Évaluation : Restriction AND, ne confère aucun accès seule. Périmètre école explicite ; tester changement de tenant et FK croisées. Rôles v4 explicites ; vérifier adhésion active et portée.

#### Politique 281 — school_scholarships / v4_school_finance_upd

- Opération : UPDATE ; mode : RESTRICTIVE ; rôles : `{authenticated}`.
- USING :
```sql
v4_has_role(school_id, ARRAY['owner'::text, 'director'::text, 'finance'::text, 'school_admin'::text])
```
- WITH CHECK :
```sql
-- absent
```
- Évaluation : Restriction AND, ne confère aucun accès seule. WITH CHECK implicite reprend USING. Périmètre école explicite ; tester changement de tenant et FK croisées. Rôles v4 explicites ; vérifier adhésion active et portée.

#### Politique 282 — school_tasks / sms_task_assignee_select

- Opération : SELECT ; mode : PERMISSIVE ; rôles : `{authenticated}`.
- USING :
```sql
(assignee_user_id = auth.uid())
```
- WITH CHECK :
```sql
-- absent
```
- Évaluation : Permission OR avec les autres permissives applicables. Identité liée à auth.uid ; vérifier champs modifiables et absence de session.

#### Politique 283 — school_tasks / sms_task_assignee_update

- Opération : UPDATE ; mode : PERMISSIVE ; rôles : `{authenticated}`.
- USING :
```sql
(assignee_user_id = auth.uid())
```
- WITH CHECK :
```sql
(assignee_user_id = auth.uid())
```
- Évaluation : Permission OR avec les autres permissives applicables. Identité liée à auth.uid ; vérifier champs modifiables et absence de session.

#### Politique 284 — school_tasks / v3_tenant_manager_write

- Opération : ALL ; mode : PERMISSIVE ; rôles : `{authenticated}`.
- USING :
```sql
(is_platform_admin() OR has_school_role(school_id, ARRAY['owner'::text, 'director'::text, 'pedagogic_director'::text, 'school_admin'::text, 'staff'::text]))
```
- WITH CHECK :
```sql
(is_platform_admin() OR has_school_role(school_id, ARRAY['owner'::text, 'director'::text, 'pedagogic_director'::text, 'school_admin'::text, 'staff'::text]))
```
- Évaluation : Permission OR avec les autres permissives applicables. ALL couvre les quatre opérations ; DELETE dépend de USING. Périmètre école explicite ; tester changement de tenant et FK croisées. Helper historique à comparer à v4. Exception plateforme ; vérifier autorité et traçabilité.

#### Politique 285 — school_tasks / v3_tenant_staff_read

- Opération : SELECT ; mode : PERMISSIVE ; rôles : `{authenticated}`.
- USING :
```sql
(is_platform_admin() OR has_school_membership(school_id))
```
- WITH CHECK :
```sql
-- absent
```
- Évaluation : Permission OR avec les autres permissives applicables. Périmètre école explicite ; tester changement de tenant et FK croisées. Helper historique à comparer à v4. Exception plateforme ; vérifier autorité et traçabilité.

#### Politique 286 — schools / Super admins can delete schools

- Opération : DELETE ; mode : PERMISSIVE ; rôles : `{public}`.
- USING :
```sql
is_super_admin()
```
- WITH CHECK :
```sql
-- absent
```
- Évaluation : Permission OR avec les autres permissives applicables. PUBLIC inclut anon ; vérifier grants et refus sans identité, les restrictions authenticated ne couvrent pas anon. Exception plateforme ; vérifier autorité et traçabilité.

#### Politique 287 — schools / Super admins can insert schools

- Opération : INSERT ; mode : PERMISSIVE ; rôles : `{public}`.
- USING :
```sql
-- absent
```
- WITH CHECK :
```sql
is_super_admin()
```
- Évaluation : Permission OR avec les autres permissives applicables. PUBLIC inclut anon ; vérifier grants et refus sans identité, les restrictions authenticated ne couvrent pas anon. Exception plateforme ; vérifier autorité et traçabilité.

#### Politique 288 — schools / Super admins or school admins can update schools

- Opération : UPDATE ; mode : PERMISSIVE ; rôles : `{public}`.
- USING :
```sql
(is_super_admin() OR (EXISTS ( SELECT 1
   FROM user_profiles up
  WHERE ((up.user_id = auth.uid()) AND (up.role = 'school_admin'::text) AND (up.school_id = schools.id)))))
```
- WITH CHECK :
```sql
(is_super_admin() OR (EXISTS ( SELECT 1
   FROM user_profiles up
  WHERE ((up.user_id = auth.uid()) AND (up.role = 'school_admin'::text) AND (up.school_id = schools.id)))))
```
- Évaluation : Permission OR avec les autres permissives applicables. PUBLIC inclut anon ; vérifier grants et refus sans identité, les restrictions authenticated ne couvrent pas anon. Périmètre école explicite ; tester changement de tenant et FK croisées. Helper historique à comparer à v4. Identité liée à auth.uid ; vérifier champs modifiables et absence de session. Exception plateforme ; vérifier autorité et traçabilité.

#### Politique 289 — schools / v1_schools_authorized_select

- Opération : SELECT ; mode : PERMISSIVE ; rôles : `{authenticated}`.
- USING :
```sql
(is_super_admin() OR v4_is_member(id))
```
- WITH CHECK :
```sql
-- absent
```
- Évaluation : Permission OR avec les autres permissives applicables. Exception plateforme ; vérifier autorité et traçabilité. Adhésion v4 ; ne garantit pas à elle seule la permission métier.

#### Politique 290 — schools / v3_schools_owner_or_member_select

- Opération : SELECT ; mode : PERMISSIVE ; rôles : `{authenticated}`.
- USING :
```sql
(is_platform_admin() OR (owner_user_id = auth.uid()) OR has_school_membership(id))
```
- WITH CHECK :
```sql
-- absent
```
- Évaluation : Permission OR avec les autres permissives applicables. Helper historique à comparer à v4. Identité liée à auth.uid ; vérifier champs modifiables et absence de session. Exception plateforme ; vérifier autorité et traçabilité.

#### Politique 291 — student_canteen_subscriptions / P0 managers delete student_canteen_subscriptions

- Opération : DELETE ; mode : PERMISSIVE ; rôles : `{public}`.
- USING :
```sql
is_school_manager(school_id)
```
- WITH CHECK :
```sql
-- absent
```
- Évaluation : Permission OR avec les autres permissives applicables. PUBLIC inclut anon ; vérifier grants et refus sans identité, les restrictions authenticated ne couvrent pas anon. Périmètre école explicite ; tester changement de tenant et FK croisées. Helper historique à comparer à v4.

#### Politique 292 — student_canteen_subscriptions / P0 managers insert student_canteen_subscriptions

- Opération : INSERT ; mode : PERMISSIVE ; rôles : `{public}`.
- USING :
```sql
-- absent
```
- WITH CHECK :
```sql
is_school_manager(school_id)
```
- Évaluation : Permission OR avec les autres permissives applicables. PUBLIC inclut anon ; vérifier grants et refus sans identité, les restrictions authenticated ne couvrent pas anon. Périmètre école explicite ; tester changement de tenant et FK croisées. Helper historique à comparer à v4.

#### Politique 293 — student_canteen_subscriptions / P0 managers update student_canteen_subscriptions

- Opération : UPDATE ; mode : PERMISSIVE ; rôles : `{public}`.
- USING :
```sql
is_school_manager(school_id)
```
- WITH CHECK :
```sql
is_school_manager(school_id)
```
- Évaluation : Permission OR avec les autres permissives applicables. PUBLIC inclut anon ; vérifier grants et refus sans identité, les restrictions authenticated ne couvrent pas anon. Périmètre école explicite ; tester changement de tenant et FK croisées. Helper historique à comparer à v4.

#### Politique 294 — student_canteen_subscriptions / P0 staff read student_canteen_subscriptions

- Opération : SELECT ; mode : PERMISSIVE ; rôles : `{public}`.
- USING :
```sql
(is_super_admin() OR is_school_staff(school_id))
```
- WITH CHECK :
```sql
-- absent
```
- Évaluation : Permission OR avec les autres permissives applicables. PUBLIC inclut anon ; vérifier grants et refus sans identité, les restrictions authenticated ne couvrent pas anon. Périmètre école explicite ; tester changement de tenant et FK croisées. Helper historique à comparer à v4. Exception plateforme ; vérifier autorité et traçabilité.

#### Politique 295 — student_canteen_subscriptions / v4_tenant_boundary

- Opération : ALL ; mode : RESTRICTIVE ; rôles : `{authenticated}`.
- USING :
```sql
(( SELECT is_platform_admin() AS is_platform_admin) OR v4_is_member(school_id))
```
- WITH CHECK :
```sql
(( SELECT is_platform_admin() AS is_platform_admin) OR v4_is_member(school_id))
```
- Évaluation : Restriction AND, ne confère aucun accès seule. ALL couvre les quatre opérations ; DELETE dépend de USING. Périmètre école explicite ; tester changement de tenant et FK croisées. Exception plateforme ; vérifier autorité et traçabilité. Adhésion v4 ; ne garantit pas à elle seule la permission métier.

#### Politique 296 — student_enrollments / v4_student_enrollments_read

- Opération : SELECT ; mode : PERMISSIVE ; rôles : `{authenticated}`.
- USING :
```sql
(is_platform_admin() OR v4_is_office_staff(school_id) OR v4_teacher_can(school_id, class_id, NULL::uuid) OR is_parent_of_student(student_id) OR is_student_self(student_id))
```
- WITH CHECK :
```sql
-- absent
```
- Évaluation : Permission OR avec les autres permissives applicables. Périmètre école explicite ; tester changement de tenant et FK croisées. Lien famille/élève ; tester relation active et cohérence du tenant. Affectation enseignant ; tester classe/matière étrangère. Exception plateforme ; vérifier autorité et traçabilité.

#### Politique 297 — student_guardians / v3_student_guardians_access

- Opération : ALL ; mode : PERMISSIVE ; rôles : `{authenticated}`.
- USING :
```sql
(is_platform_admin() OR is_parent_of_student(student_id) OR has_school_role(school_id, ARRAY['owner'::text, 'director'::text, 'pedagogic_director'::text, 'school_admin'::text, 'teacher'::text, 'staff'::text]))
```
- WITH CHECK :
```sql
(is_platform_admin() OR has_school_role(school_id, ARRAY['owner'::text, 'director'::text, 'pedagogic_director'::text, 'school_admin'::text, 'staff'::text]))
```
- Évaluation : Permission OR avec les autres permissives applicables. ALL couvre les quatre opérations ; DELETE dépend de USING. Périmètre école explicite ; tester changement de tenant et FK croisées. Lien famille/élève ; tester relation active et cohérence du tenant. Helper historique à comparer à v4. Exception plateforme ; vérifier autorité et traçabilité.

#### Politique 298 — student_guardians / v4_student_guardians_scope

- Opération : SELECT ; mode : RESTRICTIVE ; rôles : `{authenticated}`.
- USING :
```sql
(is_platform_admin() OR v4_is_office_staff(school_id) OR v4_teacher_sees_student(school_id, student_id) OR is_parent_of_student(student_id))
```
- WITH CHECK :
```sql
-- absent
```
- Évaluation : Restriction AND, ne confère aucun accès seule. Périmètre école explicite ; tester changement de tenant et FK croisées. Lien famille/élève ; tester relation active et cohérence du tenant. Exception plateforme ; vérifier autorité et traçabilité.

#### Politique 299 — student_guardians / v4_student_guardians_write

- Opération : ALL ; mode : PERMISSIVE ; rôles : `{authenticated}`.
- USING :
```sql
v4_has_role(school_id, ARRAY['secretary'::text, 'admissions'::text])
```
- WITH CHECK :
```sql
v4_has_role(school_id, ARRAY['secretary'::text, 'admissions'::text])
```
- Évaluation : Permission OR avec les autres permissives applicables. ALL couvre les quatre opérations ; DELETE dépend de USING. Périmètre école explicite ; tester changement de tenant et FK croisées. Rôles v4 explicites ; vérifier adhésion active et portée.

#### Politique 300 — students / students_parent_select

- Opération : SELECT ; mode : PERMISSIVE ; rôles : `{authenticated}`.
- USING :
```sql
(parent_user_id = auth.uid())
```
- WITH CHECK :
```sql
-- absent
```
- Évaluation : Permission OR avec les autres permissives applicables. Identité liée à auth.uid ; vérifier champs modifiables et absence de session.

### Synthèse B4/B5

92 permissives, 28 restrictives, 26 PUBLIC. Alertes candidates par politique (non dédupliquées par cause) :

- P0 payments / School members can delete payments : écriture financière potentielle ; vérifier blocage des écritures directes, RPC atomique et restrictions cumulées.
- P0 payments / School members can insert payments : écriture financière potentielle ; vérifier blocage des écritures directes, RPC atomique et restrictions cumulées.
- P0 payments / School members can update payments : écriture financière potentielle ; vérifier blocage des écritures directes, RPC atomique et restrictions cumulées.
- P0 payments / v1_finance_role_boundary : écriture financière potentielle ; vérifier blocage des écritures directes, RPC atomique et restrictions cumulées.
- P0 platform_billing_documents / v3_platform_billing_docs_admin : écriture financière potentielle ; vérifier blocage des écritures directes, RPC atomique et restrictions cumulées.
- P1 platform_plans / v1_plans_authenticated_read : condition vraie sans filtre propre ; vérifier restrictions et grants.
- P0 role_permissions / v3_role_permissions_manage : mutation du référentiel d'autorité ; tester auto-attribution, changement de rôle et délégation.
- P1 saas_invitation_send_reservations / saas_invitation_send_reservations_insert : mutation identité/invitation ; vérifier champs privilégiés, acceptation et identité cible.
- P1 saas_invitation_send_reservations / saas_invitation_send_reservations_update : mutation identité/invitation ; vérifier champs privilégiés, acceptation et identité cible.
- P0 school_fee_schedules / v3_fee_schedules_access : écriture financière potentielle ; vérifier blocage des écritures directes, RPC atomique et restrictions cumulées.
- P1 school_fee_schedules / v3_fee_schedules_access : adhésion potentiellement suffisante pour DELETE ; vérifier restrictions et grants.
- P0 school_roles / v3_school_roles_write : mutation du référentiel d'autorité ; tester auto-attribution, changement de rôle et délégation.

Évaluation statique des expressions et catégories de risque, non preuve d'accès effectif. Tables aux frontières des lots potentiellement partielles. Aucun test JWT ni modification SQL.

### REF-004-B6 — Politiques 301 à 359

#### Politique 301 — students / students_staff_delete

- Opération : DELETE ; mode : PERMISSIVE ; rôles : `{authenticated}`.
- USING :
```sql
(is_super_admin() OR (is_staff_or_admin() AND (school_id = get_user_school_id())))
```
- WITH CHECK :
```sql
-- absent
```
- Évaluation : Permission OR avec les autres permissives applicables. Périmètre école mentionné ; tester changement de tenant et FK croisées. Exception plateforme ; vérifier autorité. Vérifier intégrité des identités et affectations, champs sensibles et droits cumulés.

#### Politique 302 — students / students_staff_insert

- Opération : INSERT ; mode : PERMISSIVE ; rôles : `{authenticated}`.
- USING :
```sql
-- absent
```
- WITH CHECK :
```sql
(is_super_admin() OR (is_staff_or_admin() AND (school_id = get_user_school_id())))
```
- Évaluation : Permission OR avec les autres permissives applicables. Périmètre école mentionné ; tester changement de tenant et FK croisées. Exception plateforme ; vérifier autorité. Vérifier intégrité des identités et affectations, champs sensibles et droits cumulés.

#### Politique 303 — students / students_staff_select

- Opération : SELECT ; mode : PERMISSIVE ; rôles : `{authenticated}`.
- USING :
```sql
(is_super_admin() OR (is_staff_or_admin() AND (school_id = get_user_school_id())))
```
- WITH CHECK :
```sql
-- absent
```
- Évaluation : Permission OR avec les autres permissives applicables. Périmètre école mentionné ; tester changement de tenant et FK croisées. Exception plateforme ; vérifier autorité.

#### Politique 304 — students / students_staff_update

- Opération : UPDATE ; mode : PERMISSIVE ; rôles : `{authenticated}`.
- USING :
```sql
(is_super_admin() OR (is_staff_or_admin() AND (school_id = get_user_school_id())))
```
- WITH CHECK :
```sql
(is_super_admin() OR (is_staff_or_admin() AND (school_id = get_user_school_id())))
```
- Évaluation : Permission OR avec les autres permissives applicables. Périmètre école mentionné ; tester changement de tenant et FK croisées. Exception plateforme ; vérifier autorité. Vérifier intégrité des identités et affectations, champs sensibles et droits cumulés.

#### Politique 305 — students / v4_students_guard_del

- Opération : DELETE ; mode : RESTRICTIVE ; rôles : `{authenticated}`.
- USING :
```sql
(is_platform_admin() OR v4_is_management(school_id))
```
- WITH CHECK :
```sql
-- absent
```
- Évaluation : Restriction AND, ne confère aucun accès seule. Périmètre école mentionné ; tester changement de tenant et FK croisées. Exception plateforme ; vérifier autorité.

#### Politique 306 — students / v4_students_guard_ins

- Opération : INSERT ; mode : RESTRICTIVE ; rôles : `{authenticated}`.
- USING :
```sql
-- absent
```
- WITH CHECK :
```sql
(is_platform_admin() OR v4_has_role(school_id, ARRAY['owner'::text, 'director'::text, 'pedagogic_director'::text, 'school_admin'::text, 'secretary'::text, 'admissions'::text]))
```
- Évaluation : Restriction AND, ne confère aucun accès seule. Périmètre école mentionné ; tester changement de tenant et FK croisées. Exception plateforme ; vérifier autorité. Rôles v4 explicites ; vérifier adhésion active.

#### Politique 307 — students / v4_students_guard_upd

- Opération : UPDATE ; mode : RESTRICTIVE ; rôles : `{authenticated}`.
- USING :
```sql
(is_platform_admin() OR v4_has_role(school_id, ARRAY['owner'::text, 'director'::text, 'pedagogic_director'::text, 'school_admin'::text, 'secretary'::text, 'admissions'::text]))
```
- WITH CHECK :
```sql
-- absent
```
- Évaluation : Restriction AND, ne confère aucun accès seule. WITH CHECK implicite reprend USING. Périmètre école mentionné ; tester changement de tenant et FK croisées. Exception plateforme ; vérifier autorité. Rôles v4 explicites ; vérifier adhésion active.

#### Politique 308 — students / v4_students_read

- Opération : SELECT ; mode : PERMISSIVE ; rôles : `{authenticated}`.
- USING :
```sql
(is_platform_admin() OR v4_is_office_staff(school_id) OR v4_teacher_sees_student(school_id, id) OR is_parent_of_student(id) OR is_student_self(id))
```
- WITH CHECK :
```sql
-- absent
```
- Évaluation : Permission OR avec les autres permissives applicables. Périmètre école mentionné ; tester changement de tenant et FK croisées. Lien famille/élève ; tester relation active et cohérence tenant. Exception plateforme ; vérifier autorité.

#### Politique 309 — students / v4_students_scope

- Opération : SELECT ; mode : RESTRICTIVE ; rôles : `{authenticated}`.
- USING :
```sql
(is_platform_admin() OR v4_is_office_staff(school_id) OR v4_teacher_sees_student(school_id, id) OR is_parent_of_student(id) OR is_student_self(id))
```
- WITH CHECK :
```sql
-- absent
```
- Évaluation : Restriction AND, ne confère aucun accès seule. Périmètre école mentionné ; tester changement de tenant et FK croisées. Lien famille/élève ; tester relation active et cohérence tenant. Exception plateforme ; vérifier autorité.

#### Politique 310 — students / v4_students_write

- Opération : ALL ; mode : PERMISSIVE ; rôles : `{authenticated}`.
- USING :
```sql
v4_has_role(school_id, ARRAY['owner'::text, 'director'::text, 'pedagogic_director'::text, 'school_admin'::text, 'secretary'::text, 'admissions'::text])
```
- WITH CHECK :
```sql
v4_has_role(school_id, ARRAY['owner'::text, 'director'::text, 'pedagogic_director'::text, 'school_admin'::text, 'secretary'::text, 'admissions'::text])
```
- Évaluation : Permission OR avec les autres permissives applicables. ALL couvre les quatre opérations ; DELETE dépend de USING. Périmètre école mentionné ; tester changement de tenant et FK croisées. Rôles v4 explicites ; vérifier adhésion active. Vérifier intégrité des identités et affectations, champs sensibles et droits cumulés.

#### Politique 311 — students / v4_tenant_boundary

- Opération : SELECT ; mode : RESTRICTIVE ; rôles : `{authenticated}`.
- USING :
```sql
(is_platform_admin() OR v4_is_member(school_id) OR is_parent_of_student(id) OR is_student_self(id))
```
- WITH CHECK :
```sql
-- absent
```
- Évaluation : Restriction AND, ne confère aucun accès seule. Périmètre école mentionné ; tester changement de tenant et FK croisées. Lien famille/élève ; tester relation active et cohérence tenant. Exception plateforme ; vérifier autorité. Adhésion seule ne garantit pas permission métier.

#### Politique 312 — subjects / School members can delete subjects

- Opération : DELETE ; mode : PERMISSIVE ; rôles : `{public}`.
- USING :
```sql
is_school_member(school_id)
```
- WITH CHECK :
```sql
-- absent
```
- Évaluation : Permission OR avec les autres permissives applicables. PUBLIC inclut anon ; vérifier grants et refus sans identité. Périmètre école mentionné ; tester changement de tenant et FK croisées.

#### Politique 313 — subjects / School members can insert subjects

- Opération : INSERT ; mode : PERMISSIVE ; rôles : `{public}`.
- USING :
```sql
-- absent
```
- WITH CHECK :
```sql
is_school_member(school_id)
```
- Évaluation : Permission OR avec les autres permissives applicables. PUBLIC inclut anon ; vérifier grants et refus sans identité. Périmètre école mentionné ; tester changement de tenant et FK croisées.

#### Politique 314 — subjects / School members can read subjects

- Opération : SELECT ; mode : PERMISSIVE ; rôles : `{public}`.
- USING :
```sql
(is_super_admin() OR is_school_member(school_id))
```
- WITH CHECK :
```sql
-- absent
```
- Évaluation : Permission OR avec les autres permissives applicables. PUBLIC inclut anon ; vérifier grants et refus sans identité. Périmètre école mentionné ; tester changement de tenant et FK croisées. Exception plateforme ; vérifier autorité.

#### Politique 315 — subjects / School members can update subjects

- Opération : UPDATE ; mode : PERMISSIVE ; rôles : `{public}`.
- USING :
```sql
is_school_member(school_id)
```
- WITH CHECK :
```sql
is_school_member(school_id)
```
- Évaluation : Permission OR avec les autres permissives applicables. PUBLIC inclut anon ; vérifier grants et refus sans identité. Périmètre école mentionné ; tester changement de tenant et FK croisées.

#### Politique 316 — subjects / v4_management_write

- Opération : ALL ; mode : PERMISSIVE ; rôles : `{authenticated}`.
- USING :
```sql
(is_platform_admin() OR v4_is_management(school_id))
```
- WITH CHECK :
```sql
(is_platform_admin() OR v4_is_management(school_id))
```
- Évaluation : Permission OR avec les autres permissives applicables. ALL couvre les quatre opérations ; DELETE dépend de USING. Périmètre école mentionné ; tester changement de tenant et FK croisées. Exception plateforme ; vérifier autorité.

#### Politique 317 — subjects / v4_member_read

- Opération : SELECT ; mode : PERMISSIVE ; rôles : `{authenticated}`.
- USING :
```sql
(is_platform_admin() OR v4_is_member(school_id))
```
- WITH CHECK :
```sql
-- absent
```
- Évaluation : Permission OR avec les autres permissives applicables. Périmètre école mentionné ; tester changement de tenant et FK croisées. Exception plateforme ; vérifier autorité. Adhésion seule ne garantit pas permission métier.

#### Politique 318 — subjects / v4_tenant_boundary

- Opération : ALL ; mode : RESTRICTIVE ; rôles : `{authenticated}`.
- USING :
```sql
(( SELECT is_platform_admin() AS is_platform_admin) OR v4_is_member(school_id))
```
- WITH CHECK :
```sql
(( SELECT is_platform_admin() AS is_platform_admin) OR v4_is_member(school_id))
```
- Évaluation : Restriction AND, ne confère aucun accès seule. ALL couvre les quatre opérations ; DELETE dépend de USING. Périmètre école mentionné ; tester changement de tenant et FK croisées. Exception plateforme ; vérifier autorité. Adhésion seule ne garantit pas permission métier.

#### Politique 319 — subjects / v4_write_guard_del

- Opération : DELETE ; mode : RESTRICTIVE ; rôles : `{authenticated}`.
- USING :
```sql
(is_platform_admin() OR v4_is_management(school_id))
```
- WITH CHECK :
```sql
-- absent
```
- Évaluation : Restriction AND, ne confère aucun accès seule. Périmètre école mentionné ; tester changement de tenant et FK croisées. Exception plateforme ; vérifier autorité.

#### Politique 320 — subjects / v4_write_guard_ins

- Opération : INSERT ; mode : RESTRICTIVE ; rôles : `{authenticated}`.
- USING :
```sql
-- absent
```
- WITH CHECK :
```sql
(is_platform_admin() OR v4_is_management(school_id))
```
- Évaluation : Restriction AND, ne confère aucun accès seule. Périmètre école mentionné ; tester changement de tenant et FK croisées. Exception plateforme ; vérifier autorité.

#### Politique 321 — subjects / v4_write_guard_upd

- Opération : UPDATE ; mode : RESTRICTIVE ; rôles : `{authenticated}`.
- USING :
```sql
(is_platform_admin() OR v4_is_management(school_id))
```
- WITH CHECK :
```sql
(is_platform_admin() OR v4_is_management(school_id))
```
- Évaluation : Restriction AND, ne confère aucun accès seule. Périmètre école mentionné ; tester changement de tenant et FK croisées. Exception plateforme ; vérifier autorité.

#### Politique 322 — teachers / School members can delete teachers

- Opération : DELETE ; mode : PERMISSIVE ; rôles : `{public}`.
- USING :
```sql
(EXISTS ( SELECT 1
   FROM user_profiles up
  WHERE ((up.user_id = auth.uid()) AND (up.school_id = teachers.school_id))))
```
- WITH CHECK :
```sql
-- absent
```
- Évaluation : Permission OR avec les autres permissives applicables. PUBLIC inclut anon ; vérifier grants et refus sans identité. Périmètre école mentionné ; tester changement de tenant et FK croisées. Helper historique à comparer à v4. Identité liée à auth.uid ; vérifier champs modifiables. Vérifier intégrité des identités et affectations, champs sensibles et droits cumulés.

#### Politique 323 — teachers / School members can insert teachers

- Opération : INSERT ; mode : PERMISSIVE ; rôles : `{public}`.
- USING :
```sql
-- absent
```
- WITH CHECK :
```sql
(EXISTS ( SELECT 1
   FROM user_profiles up
  WHERE ((up.user_id = auth.uid()) AND (up.school_id = teachers.school_id))))
```
- Évaluation : Permission OR avec les autres permissives applicables. PUBLIC inclut anon ; vérifier grants et refus sans identité. Périmètre école mentionné ; tester changement de tenant et FK croisées. Helper historique à comparer à v4. Identité liée à auth.uid ; vérifier champs modifiables. Vérifier intégrité des identités et affectations, champs sensibles et droits cumulés.

#### Politique 324 — teachers / School members can read teachers

- Opération : SELECT ; mode : PERMISSIVE ; rôles : `{public}`.
- USING :
```sql
(is_super_admin() OR (EXISTS ( SELECT 1
   FROM user_profiles up
  WHERE ((up.user_id = auth.uid()) AND (up.school_id = teachers.school_id)))))
```
- WITH CHECK :
```sql
-- absent
```
- Évaluation : Permission OR avec les autres permissives applicables. PUBLIC inclut anon ; vérifier grants et refus sans identité. Périmètre école mentionné ; tester changement de tenant et FK croisées. Helper historique à comparer à v4. Identité liée à auth.uid ; vérifier champs modifiables. Exception plateforme ; vérifier autorité.

#### Politique 325 — teachers / School members can update teachers

- Opération : UPDATE ; mode : PERMISSIVE ; rôles : `{public}`.
- USING :
```sql
(EXISTS ( SELECT 1
   FROM user_profiles up
  WHERE ((up.user_id = auth.uid()) AND (up.school_id = teachers.school_id))))
```
- WITH CHECK :
```sql
-- absent
```
- Évaluation : Permission OR avec les autres permissives applicables. PUBLIC inclut anon ; vérifier grants et refus sans identité. WITH CHECK implicite reprend USING. Périmètre école mentionné ; tester changement de tenant et FK croisées. Helper historique à comparer à v4. Identité liée à auth.uid ; vérifier champs modifiables. Vérifier intégrité des identités et affectations, champs sensibles et droits cumulés.

#### Politique 326 — teachers / v4_teachers_read

- Opération : SELECT ; mode : PERMISSIVE ; rôles : `{authenticated}`.
- USING :
```sql
(is_platform_admin() OR v4_is_office_staff(school_id) OR (user_id = auth.uid()))
```
- WITH CHECK :
```sql
-- absent
```
- Évaluation : Permission OR avec les autres permissives applicables. Périmètre école mentionné ; tester changement de tenant et FK croisées. Identité liée à auth.uid ; vérifier champs modifiables. Exception plateforme ; vérifier autorité.

#### Politique 327 — teachers / v4_teachers_write_guard

- Opération : INSERT ; mode : RESTRICTIVE ; rôles : `{authenticated}`.
- USING :
```sql
-- absent
```
- WITH CHECK :
```sql
(is_platform_admin() OR v4_is_management(school_id))
```
- Évaluation : Restriction AND, ne confère aucun accès seule. Périmètre école mentionné ; tester changement de tenant et FK croisées. Exception plateforme ; vérifier autorité.

#### Politique 328 — teachers / v4_tenant_boundary

- Opération : ALL ; mode : RESTRICTIVE ; rôles : `{authenticated}`.
- USING :
```sql
(( SELECT is_platform_admin() AS is_platform_admin) OR v4_is_member(school_id))
```
- WITH CHECK :
```sql
(( SELECT is_platform_admin() AS is_platform_admin) OR v4_is_member(school_id))
```
- Évaluation : Restriction AND, ne confère aucun accès seule. ALL couvre les quatre opérations ; DELETE dépend de USING. Périmètre école mentionné ; tester changement de tenant et FK croisées. Exception plateforme ; vérifier autorité. Adhésion seule ne garantit pas permission métier.

#### Politique 329 — timetable_slots / School members can delete timetable_slots

- Opération : DELETE ; mode : PERMISSIVE ; rôles : `{public}`.
- USING :
```sql
(EXISTS ( SELECT 1
   FROM user_profiles up
  WHERE ((up.user_id = auth.uid()) AND (up.school_id = timetable_slots.school_id))))
```
- WITH CHECK :
```sql
-- absent
```
- Évaluation : Permission OR avec les autres permissives applicables. PUBLIC inclut anon ; vérifier grants et refus sans identité. Périmètre école mentionné ; tester changement de tenant et FK croisées. Helper historique à comparer à v4. Identité liée à auth.uid ; vérifier champs modifiables.

#### Politique 330 — timetable_slots / School members can insert timetable_slots

- Opération : INSERT ; mode : PERMISSIVE ; rôles : `{public}`.
- USING :
```sql
-- absent
```
- WITH CHECK :
```sql
(EXISTS ( SELECT 1
   FROM user_profiles up
  WHERE ((up.user_id = auth.uid()) AND (up.school_id = timetable_slots.school_id))))
```
- Évaluation : Permission OR avec les autres permissives applicables. PUBLIC inclut anon ; vérifier grants et refus sans identité. Périmètre école mentionné ; tester changement de tenant et FK croisées. Helper historique à comparer à v4. Identité liée à auth.uid ; vérifier champs modifiables.

#### Politique 331 — timetable_slots / School members can read timetable_slots

- Opération : SELECT ; mode : PERMISSIVE ; rôles : `{public}`.
- USING :
```sql
(is_super_admin() OR (EXISTS ( SELECT 1
   FROM user_profiles up
  WHERE ((up.user_id = auth.uid()) AND (up.school_id = timetable_slots.school_id)))))
```
- WITH CHECK :
```sql
-- absent
```
- Évaluation : Permission OR avec les autres permissives applicables. PUBLIC inclut anon ; vérifier grants et refus sans identité. Périmètre école mentionné ; tester changement de tenant et FK croisées. Helper historique à comparer à v4. Identité liée à auth.uid ; vérifier champs modifiables. Exception plateforme ; vérifier autorité.

#### Politique 332 — timetable_slots / School members can update timetable_slots

- Opération : UPDATE ; mode : PERMISSIVE ; rôles : `{public}`.
- USING :
```sql
(EXISTS ( SELECT 1
   FROM user_profiles up
  WHERE ((up.user_id = auth.uid()) AND (up.school_id = timetable_slots.school_id))))
```
- WITH CHECK :
```sql
-- absent
```
- Évaluation : Permission OR avec les autres permissives applicables. PUBLIC inclut anon ; vérifier grants et refus sans identité. WITH CHECK implicite reprend USING. Périmètre école mentionné ; tester changement de tenant et FK croisées. Helper historique à comparer à v4. Identité liée à auth.uid ; vérifier champs modifiables.

#### Politique 333 — timetable_slots / v4_management_write

- Opération : ALL ; mode : PERMISSIVE ; rôles : `{authenticated}`.
- USING :
```sql
(is_platform_admin() OR v4_is_management(school_id))
```
- WITH CHECK :
```sql
(is_platform_admin() OR v4_is_management(school_id))
```
- Évaluation : Permission OR avec les autres permissives applicables. ALL couvre les quatre opérations ; DELETE dépend de USING. Périmètre école mentionné ; tester changement de tenant et FK croisées. Exception plateforme ; vérifier autorité.

#### Politique 334 — timetable_slots / v4_member_read

- Opération : SELECT ; mode : PERMISSIVE ; rôles : `{authenticated}`.
- USING :
```sql
(is_platform_admin() OR v4_is_member(school_id))
```
- WITH CHECK :
```sql
-- absent
```
- Évaluation : Permission OR avec les autres permissives applicables. Périmètre école mentionné ; tester changement de tenant et FK croisées. Exception plateforme ; vérifier autorité. Adhésion seule ne garantit pas permission métier.

#### Politique 335 — timetable_slots / v4_tenant_boundary

- Opération : ALL ; mode : RESTRICTIVE ; rôles : `{authenticated}`.
- USING :
```sql
(( SELECT is_platform_admin() AS is_platform_admin) OR v4_is_member(school_id))
```
- WITH CHECK :
```sql
(( SELECT is_platform_admin() AS is_platform_admin) OR v4_is_member(school_id))
```
- Évaluation : Restriction AND, ne confère aucun accès seule. ALL couvre les quatre opérations ; DELETE dépend de USING. Périmètre école mentionné ; tester changement de tenant et FK croisées. Exception plateforme ; vérifier autorité. Adhésion seule ne garantit pas permission métier.

#### Politique 336 — timetable_slots / v4_write_guard_del

- Opération : DELETE ; mode : RESTRICTIVE ; rôles : `{authenticated}`.
- USING :
```sql
(is_platform_admin() OR v4_is_management(school_id))
```
- WITH CHECK :
```sql
-- absent
```
- Évaluation : Restriction AND, ne confère aucun accès seule. Périmètre école mentionné ; tester changement de tenant et FK croisées. Exception plateforme ; vérifier autorité.

#### Politique 337 — timetable_slots / v4_write_guard_ins

- Opération : INSERT ; mode : RESTRICTIVE ; rôles : `{authenticated}`.
- USING :
```sql
-- absent
```
- WITH CHECK :
```sql
(is_platform_admin() OR v4_is_management(school_id))
```
- Évaluation : Restriction AND, ne confère aucun accès seule. Périmètre école mentionné ; tester changement de tenant et FK croisées. Exception plateforme ; vérifier autorité.

#### Politique 338 — timetable_slots / v4_write_guard_upd

- Opération : UPDATE ; mode : RESTRICTIVE ; rôles : `{authenticated}`.
- USING :
```sql
(is_platform_admin() OR v4_is_management(school_id))
```
- WITH CHECK :
```sql
(is_platform_admin() OR v4_is_management(school_id))
```
- Évaluation : Restriction AND, ne confère aucun accès seule. Périmètre école mentionné ; tester changement de tenant et FK croisées. Exception plateforme ; vérifier autorité.

#### Politique 339 — transport_enrollments / v3_tenant_manager_write

- Opération : ALL ; mode : PERMISSIVE ; rôles : `{authenticated}`.
- USING :
```sql
(is_platform_admin() OR has_school_role(school_id, ARRAY['owner'::text, 'director'::text, 'pedagogic_director'::text, 'school_admin'::text, 'staff'::text]))
```
- WITH CHECK :
```sql
(is_platform_admin() OR has_school_role(school_id, ARRAY['owner'::text, 'director'::text, 'pedagogic_director'::text, 'school_admin'::text, 'staff'::text]))
```
- Évaluation : Permission OR avec les autres permissives applicables. ALL couvre les quatre opérations ; DELETE dépend de USING. Périmètre école mentionné ; tester changement de tenant et FK croisées. Helper historique à comparer à v4. Exception plateforme ; vérifier autorité.

#### Politique 340 — transport_enrollments / v3_tenant_staff_read

- Opération : SELECT ; mode : PERMISSIVE ; rôles : `{authenticated}`.
- USING :
```sql
(is_platform_admin() OR has_school_membership(school_id))
```
- WITH CHECK :
```sql
-- absent
```
- Évaluation : Permission OR avec les autres permissives applicables. Périmètre école mentionné ; tester changement de tenant et FK croisées. Helper historique à comparer à v4. Exception plateforme ; vérifier autorité.

#### Politique 341 — transport_enrollments / v4_module_guard

- Opération : ALL ; mode : RESTRICTIVE ; rôles : `{authenticated}`.
- USING :
```sql
(( SELECT is_platform_admin() AS is_platform_admin) OR v4_module_enabled(school_id, 'M07'::text))
```
- WITH CHECK :
```sql
(( SELECT is_platform_admin() AS is_platform_admin) OR v4_module_enabled(school_id, 'M07'::text))
```
- Évaluation : Restriction AND, ne confère aucun accès seule. ALL couvre les quatre opérations ; DELETE dépend de USING. Périmètre école mentionné ; tester changement de tenant et FK croisées. Garde module ; tester désactivation. Exception plateforme ; vérifier autorité.

#### Politique 342 — transport_routes / v3_tenant_manager_write

- Opération : ALL ; mode : PERMISSIVE ; rôles : `{authenticated}`.
- USING :
```sql
(is_platform_admin() OR has_school_role(school_id, ARRAY['owner'::text, 'director'::text, 'pedagogic_director'::text, 'school_admin'::text, 'staff'::text]))
```
- WITH CHECK :
```sql
(is_platform_admin() OR has_school_role(school_id, ARRAY['owner'::text, 'director'::text, 'pedagogic_director'::text, 'school_admin'::text, 'staff'::text]))
```
- Évaluation : Permission OR avec les autres permissives applicables. ALL couvre les quatre opérations ; DELETE dépend de USING. Périmètre école mentionné ; tester changement de tenant et FK croisées. Helper historique à comparer à v4. Exception plateforme ; vérifier autorité.

#### Politique 343 — transport_routes / v3_tenant_staff_read

- Opération : SELECT ; mode : PERMISSIVE ; rôles : `{authenticated}`.
- USING :
```sql
(is_platform_admin() OR has_school_membership(school_id))
```
- WITH CHECK :
```sql
-- absent
```
- Évaluation : Permission OR avec les autres permissives applicables. Périmètre école mentionné ; tester changement de tenant et FK croisées. Helper historique à comparer à v4. Exception plateforme ; vérifier autorité.

#### Politique 344 — transport_routes / v4_module_guard

- Opération : ALL ; mode : RESTRICTIVE ; rôles : `{authenticated}`.
- USING :
```sql
(( SELECT is_platform_admin() AS is_platform_admin) OR v4_module_enabled(school_id, 'M07'::text))
```
- WITH CHECK :
```sql
(( SELECT is_platform_admin() AS is_platform_admin) OR v4_module_enabled(school_id, 'M07'::text))
```
- Évaluation : Restriction AND, ne confère aucun accès seule. ALL couvre les quatre opérations ; DELETE dépend de USING. Périmètre école mentionné ; tester changement de tenant et FK croisées. Garde module ; tester désactivation. Exception plateforme ; vérifier autorité.

#### Politique 345 — user_modules / Directors can read user modules

- Opération : SELECT ; mode : PERMISSIVE ; rôles : `{public}`.
- USING :
```sql
(EXISTS ( SELECT 1
   FROM user_profiles
  WHERE ((user_profiles.user_id = auth.uid()) AND (user_profiles.role = 'director'::text) AND (user_profiles.school_id = user_modules.school_id))))
```
- WITH CHECK :
```sql
-- absent
```
- Évaluation : Permission OR avec les autres permissives applicables. PUBLIC inclut anon ; vérifier grants et refus sans identité. Périmètre école mentionné ; tester changement de tenant et FK croisées. Helper historique à comparer à v4. Identité liée à auth.uid ; vérifier champs modifiables.

#### Politique 346 — user_modules / School admins can manage user modules

- Opération : ALL ; mode : PERMISSIVE ; rôles : `{public}`.
- USING :
```sql
(EXISTS ( SELECT 1
   FROM user_profiles
  WHERE ((user_profiles.user_id = auth.uid()) AND (user_profiles.role = 'school_admin'::text) AND (user_profiles.school_id = user_modules.school_id))))
```
- WITH CHECK :
```sql
-- absent
```
- Évaluation : Permission OR avec les autres permissives applicables. PUBLIC inclut anon ; vérifier grants et refus sans identité. ALL couvre les quatre opérations ; DELETE dépend de USING. WITH CHECK implicite reprend USING. Périmètre école mentionné ; tester changement de tenant et FK croisées. Helper historique à comparer à v4. Identité liée à auth.uid ; vérifier champs modifiables. Vérifier intégrité des identités et affectations, champs sensibles et droits cumulés.

#### Politique 347 — user_modules / Super admins can read all user modules

- Opération : SELECT ; mode : PERMISSIVE ; rôles : `{public}`.
- USING :
```sql
(EXISTS ( SELECT 1
   FROM user_profiles
  WHERE ((user_profiles.user_id = auth.uid()) AND (user_profiles.role = 'super_admin'::text))))
```
- WITH CHECK :
```sql
-- absent
```
- Évaluation : Permission OR avec les autres permissives applicables. PUBLIC inclut anon ; vérifier grants et refus sans identité. Helper historique à comparer à v4. Identité liée à auth.uid ; vérifier champs modifiables.

#### Politique 348 — user_modules / Users can read own modules

- Opération : SELECT ; mode : PERMISSIVE ; rôles : `{public}`.
- USING :
```sql
(auth.uid() = user_id)
```
- WITH CHECK :
```sql
-- absent
```
- Évaluation : Permission OR avec les autres permissives applicables. PUBLIC inclut anon ; vérifier grants et refus sans identité. Identité liée à auth.uid ; vérifier champs modifiables.

#### Politique 349 — user_modules / v4_tenant_boundary

- Opération : ALL ; mode : RESTRICTIVE ; rôles : `{authenticated}`.
- USING :
```sql
(( SELECT is_platform_admin() AS is_platform_admin) OR v4_is_member(school_id))
```
- WITH CHECK :
```sql
(( SELECT is_platform_admin() AS is_platform_admin) OR v4_is_member(school_id))
```
- Évaluation : Restriction AND, ne confère aucun accès seule. ALL couvre les quatre opérations ; DELETE dépend de USING. Périmètre école mentionné ; tester changement de tenant et FK croisées. Exception plateforme ; vérifier autorité. Adhésion seule ne garantit pas permission métier.

#### Politique 350 — user_profiles / School admins can create profiles for their school

- Opération : INSERT ; mode : PERMISSIVE ; rôles : `{public}`.
- USING :
```sql
-- absent
```
- WITH CHECK :
```sql
is_school_admin(school_id)
```
- Évaluation : Permission OR avec les autres permissives applicables. PUBLIC inclut anon ; vérifier grants et refus sans identité. Périmètre école mentionné ; tester changement de tenant et FK croisées. Vérifier intégrité des identités et affectations, champs sensibles et droits cumulés.

#### Politique 351 — user_profiles / School admins can read profiles of their school

- Opération : SELECT ; mode : PERMISSIVE ; rôles : `{public}`.
- USING :
```sql
is_school_admin(school_id)
```
- WITH CHECK :
```sql
-- absent
```
- Évaluation : Permission OR avec les autres permissives applicables. PUBLIC inclut anon ; vérifier grants et refus sans identité. Périmètre école mentionné ; tester changement de tenant et FK croisées.

#### Politique 352 — user_profiles / Super admins can create profiles

- Opération : INSERT ; mode : PERMISSIVE ; rôles : `{public}`.
- USING :
```sql
-- absent
```
- WITH CHECK :
```sql
is_super_admin()
```
- Évaluation : Permission OR avec les autres permissives applicables. PUBLIC inclut anon ; vérifier grants et refus sans identité. Exception plateforme ; vérifier autorité. Vérifier intégrité des identités et affectations, champs sensibles et droits cumulés.

#### Politique 353 — user_profiles / Super admins can read all profiles

- Opération : SELECT ; mode : PERMISSIVE ; rôles : `{public}`.
- USING :
```sql
is_super_admin()
```
- WITH CHECK :
```sql
-- absent
```
- Évaluation : Permission OR avec les autres permissives applicables. PUBLIC inclut anon ; vérifier grants et refus sans identité. Exception plateforme ; vérifier autorité.

#### Politique 354 — user_profiles / Users can read own profile

- Opération : SELECT ; mode : PERMISSIVE ; rôles : `{public}`.
- USING :
```sql
(auth.uid() = user_id)
```
- WITH CHECK :
```sql
-- absent
```
- Évaluation : Permission OR avec les autres permissives applicables. PUBLIC inclut anon ; vérifier grants et refus sans identité. Identité liée à auth.uid ; vérifier champs modifiables.

#### Politique 355 — v1_grade_revisions / v1_revision_school_management_read

- Opération : SELECT ; mode : PERMISSIVE ; rôles : `{authenticated}`.
- USING :
```sql
v4_has_role(school_id, ARRAY['director'::text, 'school_admin'::text])
```
- WITH CHECK :
```sql
-- absent
```
- Évaluation : Permission OR avec les autres permissives applicables. Périmètre école mentionné ; tester changement de tenant et FK croisées. Rôles v4 explicites ; vérifier adhésion active.

#### Politique 356 — v1_platform_school_audit / v3_platform_school_audit_read

- Opération : SELECT ; mode : PERMISSIVE ; rôles : `{authenticated}`.
- USING :
```sql
is_platform_admin()
```
- WITH CHECK :
```sql
-- absent
```
- Évaluation : Permission OR avec les autres permissives applicables. Exception plateforme ; vérifier autorité.

#### Politique 357 — v2_platform_audit / v3_platform_audit_read

- Opération : SELECT ; mode : PERMISSIVE ; rôles : `{authenticated}`.
- USING :
```sql
is_platform_admin()
```
- WITH CHECK :
```sql
-- absent
```
- Évaluation : Permission OR avec les autres permissives applicables. Exception plateforme ; vérifier autorité.

#### Politique 358 — v4_school_responsibilities / v4_resp_read

- Opération : SELECT ; mode : PERMISSIVE ; rôles : `{authenticated}`.
- USING :
```sql
(is_platform_admin() OR v4_is_member(school_id))
```
- WITH CHECK :
```sql
-- absent
```
- Évaluation : Permission OR avec les autres permissives applicables. Périmètre école mentionné ; tester changement de tenant et FK croisées. Exception plateforme ; vérifier autorité. Adhésion seule ne garantit pas permission métier.

#### Politique 359 — v4_school_responsibilities / v4_resp_write

- Opération : ALL ; mode : PERMISSIVE ; rôles : `{authenticated}`.
- USING :
```sql
v4_has_role(school_id, ARRAY['owner'::text, 'director'::text])
```
- WITH CHECK :
```sql
v4_has_role(school_id, ARRAY['owner'::text, 'director'::text])
```
- Évaluation : Permission OR avec les autres permissives applicables. ALL couvre les quatre opérations ; DELETE dépend de USING. Périmètre école mentionné ; tester changement de tenant et FK croisées. Rôles v4 explicites ; vérifier adhésion active. P0 candidat : mutation du référentiel d'autorité ; vérifier élévation de privilèges.

### Synthèse B6

41 permissives, 18 restrictives, 21 PUBLIC. Total live 359 ; inventaire 359/359. Alertes candidates :

- P0 v4_school_responsibilities / v4_resp_write : mutation du référentiel d'autorité ; vérifier élévation de privilèges.

Analyse statique, sans test JWT ; pagination sans snapshot commun.


## 3. REF-004-C — Rôles et permissions réelles

### 3.1 État DEV (agrégats, aucune identité personnelle)

- school_roles : 20
- role_permissions : 0
- memberships : 0
- school_memberships : 0
- delegations : 0
- platform_admins : 1
- responsibilities : 0
- groups : 0

| Code | Origine | Route | Sensible | Nombre |
|---|---|---|---|---:|
| director | system | /school/dashboard | true | 2 |
| finance | system | /school/finance | true | 2 |
| owner | system | /school/dashboard | true | 2 |
| parent | system | /portal/parent | false | 2 |
| pedagogic_director | system | /school/academics | false | 2 |
| school_admin | system | /school/workspace | false | 2 |
| secretary | system | /school/workspace | false | 2 |
| staff | system | /school/workspace | false | 2 |
| student | system | /portal/student | false | 2 |
| teacher | system | /portal/teacher | false | 2 |

Le catalogue existe, mais role_permissions et les deux tables d'adhésion sont vides. Cela ne signifie pas absence de tout accès : owner_user_id, plateforme et helpers historiques peuvent conférer des droits. Aucune matrice personnalisée peuplée ni délégation effective démontrée. Les routes sont des destinations, non des autorisations.

### 3.2 Matrice cible et confrontation

| Espace / rôle | Cible métier | Preuve et écart |
|---|---|---|
| Plateforme | Super Admin, gouvernance SaaS, pas de confusion finance scolaire | 1 ligne platform_admins ; RPC is_platform_admin et fallback profile.role côté contexte ; parité à vérifier |
| Groupe | Administrateur groupe, agrégats par défaut, rattachement consenti, délégation explicite | 0 school_groups ; aucun code groupe dans le catalogue observé ; page /group fictive, aucune preuve de droits groupe |
| École owner | Autorité locale complète, finance comprise, délégation contrôlée | code owner et owner_user_id ; aucune adhésion peuplée ; vérifier toutes les actions |
| director | Direction opérationnelle déléguée | code sensible ; aucune permission configurée |
| finance | Factures, paiements, caisse via RPC | code sensible ; vérifier grants et RPC, pas de droit SaaS implicite |
| pedagogic_director | Pilotage pédagogique | code présent ; portée effective à tester |
| school_admin / secretary / staff | Tâches administratives selon mandat | codes présents ; ne pas assimiler à owner ; granularité non peuplée |
| teacher | Classes et matières assignées | code présent ; helper v4_teacher_can (A) ; affectations à tester |
| parent | Enfants liés uniquement | code présent ; helpers famille (A) ; relation et portail à tester |
| student | Dossier propre uniquement | code présent ; helper identité (A) ; parcours à tester |

### 3.3 Contrôles SQL structurants — corps live

#### has_school_membership

```sql
CREATE OR REPLACE FUNCTION public.has_school_membership(p_school_id uuid)
 RETURNS boolean
 LANGUAGE sql
 STABLE SECURITY DEFINER
 SET search_path TO 'public'
AS $function$ SELECT public.v4_is_member(p_school_id); $function$

```

#### is_platform_admin

```sql
CREATE OR REPLACE FUNCTION public.is_platform_admin()
 RETURNS boolean
 LANGUAGE sql
 STABLE SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
  SELECT EXISTS (
    SELECT 1 FROM public.platform_admins
    WHERE user_id = auth.uid() AND is_active = TRUE
  ) OR public.is_super_admin();
$function$

```

#### v4_has_responsibility

```sql
CREATE OR REPLACE FUNCTION public.v4_has_responsibility(p_school uuid, p_code text)
 RETURNS boolean
 LANGUAGE sql
 STABLE SECURITY DEFINER
 SET search_path TO ''
AS $function$
  SELECT CASE
    WHEN EXISTS (SELECT 1 FROM public.v4_school_responsibilities r
                  WHERE r.school_id = p_school AND r.responsibility_code = p_code)
    THEN public.v4_has_role(p_school, ARRAY(
           SELECT r.role_code FROM public.v4_school_responsibilities r
            WHERE r.school_id = p_school AND r.responsibility_code = p_code))
         OR public.v4_has_role(p_school, ARRAY['owner'])
    ELSE public.v4_has_role(p_school, ARRAY['owner','director','pedagogic_director','school_admin','secretary'])
  END;
$function$

```

#### v4_has_role

```sql
CREATE OR REPLACE FUNCTION public.v4_has_role(p_school uuid, p_roles text[])
 RETURNS boolean
 LANGUAGE sql
 STABLE SECURITY DEFINER
 SET search_path TO ''
AS $function$ SELECT public.v4_user_roles(p_school) && p_roles; $function$

```

#### v4_is_member

```sql
CREATE OR REPLACE FUNCTION public.v4_is_member(p_school uuid)
 RETURNS boolean
 LANGUAGE sql
 STABLE SECURITY DEFINER
 SET search_path TO ''
AS $function$ SELECT cardinality(public.v4_user_roles(p_school)) > 0; $function$

```

Comparer les branches owner, plateforme, adhésions historiques et v4, dates et responsabilités ; les droits effectifs par opération nécessitent D/E/F. Aucun appel métier exécuté.

### 3.4 Contrôle côté code — baseline source 5d7b64ca2335783ccb6a86538803104a47a1b38b

Cinq fichiers relus directement :

- apps/web/src/lib/school-context.ts : auth.getUser obligatoire ; écoles visibles via RLS ; fallback première école si sélection absente ou invalide ; années filtrées par école ; isPlatformAdmin = ligne active platform_admins OU profiles.role super_admin ; isOwner = owner_user_id OU plateforme. P0 candidat : vérifier parité avec RPC et refuser une sélection invalide pour les mutations plutôt que basculer silencieusement.
- apps/web/src/lib/session-view.ts : RPC is_platform_admin, profiles, schools et memberships actives ; première école alphabétique, rôle associé via school_roles ; priorité plateforme puis propriétaire puis membership, sinon unknown. Ne consulte pas role_permissions. P1 : sélection multi-écoles et divergence avec school-context ; tester rôle actif dans une autre école.
- apps/web/src/lib/module-guard.ts : requireSchoolModule appelle contexte puis vérifie enabled_modules ; bypass plateforme ; 15 préfixes couvrent M02–M13, M01/M14 absents de cette carte. Garde abonnement, pas autorisation métier. Vérifier chaque action serveur et route, y compris accès direct.
- apps/web/src/app/auth/continue/page.tsx : redirection plateforme, teacher/parent/student, sinon dashboard ; user_metadata.role et school_id utilisés pour rediriger unknown vers accept-invitation. P1 : métadonnées modifiables par utilisateur, redirection seule ne prouve pas élévation ; vérifier validation serveur de l'invitation, ne jamais utiliser metadata comme autorité.
- apps/web/src/app/group/page.tsx : deux écoles et indicateurs codés en dur ; aucun contrôle local ni requête DB dans ce composant ; ne conclut pas à absence de garde ancêtre. Groupe non démontré fonctionnel.

### 3.5 Recommandations et critères de sortie

P0 : définir source canonique des rôles et adhésions, comparer droits avant/après, empêcher auto-attribution et mutation inter-écoles, sécuriser owner et plateforme, vérifier toutes les mutations financières. P1 : peupler le référentiel de permissions après validation métier, définir scopes et délégations, aligner contexte/session/guards, construire autorisations groupe indépendantes, valider invitations et affectations. P2 : harmoniser destinations et messages d'accès refusé. Tests futurs : plateforme, groupe sans délégation, owner A/B, direction, finance, secrétaire, enseignant assigné/non assigné, parent A/B, élève, rôle révoqué, module désactivé, sélection école invalide ; contrôle lecture/écriture par API et UI. Aucune donnée de test créée. Analyse statique ciblée de cinq fichiers, non exhaustive des Server Actions ni des routes ; aucun test JWT. C clôturée pour ce périmètre documentaire, pas certification des permissions effectives.

## 4. REF-004-D à H

En attente : fonctions sensibles, grants/Storage/Auth, isolation quatre espaces, matrice des écarts, consolidation. NO GO production maintenu.
