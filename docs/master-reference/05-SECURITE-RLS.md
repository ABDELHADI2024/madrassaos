# MADRASSAOS — Sécurité et RLS (REF-004)

Date 2026-12-06. DEV sms-pro-dev. Statut intermédiaire A/B1/B2/B3/B4/B5/B6/C/D/E (partiel Auth/Data API). Lecture seule, métadonnées et corps de helpers ; aucun test JWT ni modification. Référence : 04-BASE-DE-DONNEES.md, commit c0a093f5e56ccf846e707df4d99b4bfb7d84194f.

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

## 4. REF-004-D — Fonctions SECURITY DEFINER

Inventaire live des 77 signatures publiques, corps SQL et privilèges effectifs. Analyse statique par motifs et catégories, sans exécution métier. Les motifs ne prouvent ni présence d'un contrôle sur tous les chemins ni absence de contrôle indirect.

#### Fonction sensible 1 — _saas_actor_profile_id()

- OID : 23008 ; propriétaire : postgres ; BYPASSRLS : true ; superuser : false.
- EXECUTE effectif : anon=false, authenticated=true, service_role=true.
- Configuration : `["search_path=public"]`.
- Contrôles repérés (indices textuels, pas preuve de dominance) : `CREATE OR REPLACE FUNCTION public._saas_actor_profile_id()` ; `SELECT id FROM public.profiles WHERE id = auth.uid() LIMIT 1;`.
- Mutation SQL repérée : non (appels indirects possibles).
- Évaluation : Vérifier divulgation de données et portée des résultats. Propriétaire privilégié : RLS ne constitue pas une protection suffisante.  search_path local présent ; vérifier schémas modifiables et pg_temp.

```sql
CREATE OR REPLACE FUNCTION public._saas_actor_profile_id()
 RETURNS uuid
 LANGUAGE sql
 STABLE SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
  SELECT id FROM public.profiles WHERE id = auth.uid() LIMIT 1;
$function$

```

#### Fonction sensible 2 — debug_rls_context()

- OID : 20748 ; propriétaire : postgres ; BYPASSRLS : true ; superuser : false.
- EXECUTE effectif : anon=false, authenticated=false, service_role=true.
- Configuration : `["search_path=\"\"","row_security=off"]`.
- Contrôles repérés (indices textuels, pas preuve de dominance) : `'auth_uid', auth.uid(),` ; `'is_super_admin', public.is_super_admin(),`.
- Mutation SQL repérée : non (appels indirects possibles).
- Évaluation : Vérifier divulgation de données et portée des résultats. Propriétaire privilégié : RLS ne constitue pas une protection suffisante.  search_path local présent ; vérifier schémas modifiables et pg_temp.

```sql
CREATE OR REPLACE FUNCTION public.debug_rls_context()
 RETURNS json
 LANGUAGE sql
 STABLE SECURITY DEFINER
 SET search_path TO ''
 SET row_security TO 'off'
AS $function$
  SELECT json_build_object(
    'auth_uid', auth.uid(),
    'is_staff_or_admin', public.is_staff_or_admin(),
    'is_super_admin', public.is_super_admin(),
    'school_id', public.get_user_school_id()
  );
$function$

```

#### Fonction sensible 3 — get_user_school_id()

- OID : 20749 ; propriétaire : postgres ; BYPASSRLS : true ; superuser : false.
- EXECUTE effectif : anon=false, authenticated=true, service_role=true.
- Configuration : `["search_path=\"\"","row_security=off"]`.
- Contrôles repérés (indices textuels, pas preuve de dominance) : `WHERE up.user_id = auth.uid()`.
- Mutation SQL repérée : non (appels indirects possibles).
- Évaluation : Vérifier divulgation de données et portée des résultats. Propriétaire privilégié : RLS ne constitue pas une protection suffisante.  search_path local présent ; vérifier schémas modifiables et pg_temp.

```sql
CREATE OR REPLACE FUNCTION public.get_user_school_id()
 RETURNS uuid
 LANGUAGE sql
 STABLE SECURITY DEFINER
 SET search_path TO ''
 SET row_security TO 'off'
AS $function$
  SELECT up.school_id
  FROM public.user_profiles AS up
  WHERE up.user_id = auth.uid()
  LIMIT 1;
$function$

```

#### Fonction sensible 4 — has_school_membership(p_school_id uuid)

- OID : 20750 ; propriétaire : postgres ; BYPASSRLS : true ; superuser : false.
- EXECUTE effectif : anon=false, authenticated=true, service_role=true.
- Configuration : `["search_path=public"]`.
- Contrôles repérés (indices textuels, pas preuve de dominance) : `CREATE OR REPLACE FUNCTION public.has_school_membership(p_school_id uuid)` ; `AS $function$ SELECT public.v4_is_member(p_school_id); $function$`.
- Mutation SQL repérée : non (appels indirects possibles).
- Évaluation : Vérifier divulgation de données et portée des résultats. Propriétaire privilégié : RLS ne constitue pas une protection suffisante.  search_path local présent ; vérifier schémas modifiables et pg_temp.

```sql
CREATE OR REPLACE FUNCTION public.has_school_membership(p_school_id uuid)
 RETURNS boolean
 LANGUAGE sql
 STABLE SECURITY DEFINER
 SET search_path TO 'public'
AS $function$ SELECT public.v4_is_member(p_school_id); $function$

```

#### Fonction sensible 5 — has_school_role(p_school_id uuid, p_roles text[])

- OID : 20751 ; propriétaire : postgres ; BYPASSRLS : true ; superuser : false.
- EXECUTE effectif : anon=false, authenticated=true, service_role=true.
- Configuration : `["search_path=public"]`.
- Contrôles repérés (indices textuels, pas preuve de dominance) : `CREATE OR REPLACE FUNCTION public.has_school_role(p_school_id uuid, p_roles text[])` ; `AS $function$ SELECT public.v4_has_role(p_school_id, p_roles); $function$`.
- Mutation SQL repérée : non (appels indirects possibles).
- Évaluation : Vérifier divulgation de données et portée des résultats. Propriétaire privilégié : RLS ne constitue pas une protection suffisante.  search_path local présent ; vérifier schémas modifiables et pg_temp.

```sql
CREATE OR REPLACE FUNCTION public.has_school_role(p_school_id uuid, p_roles text[])
 RETURNS boolean
 LANGUAGE sql
 STABLE SECURITY DEFINER
 SET search_path TO 'public'
AS $function$ SELECT public.v4_has_role(p_school_id, p_roles); $function$

```

#### Fonction sensible 6 — is_aal2_verified()

- OID : 20753 ; propriétaire : postgres ; BYPASSRLS : true ; superuser : false.
- EXECUTE effectif : anon=false, authenticated=true, service_role=true.
- Configuration : `["search_path=public"]`.
- Contrôles repérés (indices textuels, pas preuve de dominance) : `SELECT COALESCE((auth.jwt() ->> 'aal') = 'aal2', FALSE);`.
- Mutation SQL repérée : non (appels indirects possibles).
- Évaluation : Vérifier divulgation de données et portée des résultats. Propriétaire privilégié : RLS ne constitue pas une protection suffisante.  search_path local présent ; vérifier schémas modifiables et pg_temp.

```sql
CREATE OR REPLACE FUNCTION public.is_aal2_verified()
 RETURNS boolean
 LANGUAGE sql
 STABLE SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
  SELECT COALESCE((auth.jwt() ->> 'aal') = 'aal2', FALSE);
$function$

```

#### Fonction sensible 7 — is_parent_of_student(p_student_id uuid)

- OID : 20754 ; propriétaire : postgres ; BYPASSRLS : true ; superuser : false.
- EXECUTE effectif : anon=false, authenticated=true, service_role=true.
- Configuration : `["search_path=public"]`.
- Contrôles repérés (indices textuels, pas preuve de dominance) : `WHERE sg.student_id = p_student_id AND g.user_id = auth.uid()` ; `WHERE gr.student_id = p_student_id AND gr.guardian_user_id = auth.uid() AND gr.is_active = TRUE` ; `WHERE s.id = p_student_id AND s.parent_user_id = auth.uid()`.
- Mutation SQL repérée : non (appels indirects possibles).
- Évaluation : Vérifier divulgation de données et portée des résultats. Propriétaire privilégié : RLS ne constitue pas une protection suffisante.  search_path local présent ; vérifier schémas modifiables et pg_temp.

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

#### Fonction sensible 8 — is_platform_admin()

- OID : 20755 ; propriétaire : postgres ; BYPASSRLS : true ; superuser : false.
- EXECUTE effectif : anon=false, authenticated=true, service_role=true.
- Configuration : `["search_path=public"]`.
- Contrôles repérés (indices textuels, pas preuve de dominance) : `CREATE OR REPLACE FUNCTION public.is_platform_admin()` ; `WHERE user_id = auth.uid() AND is_active = TRUE` ; `) OR public.is_super_admin();`.
- Mutation SQL repérée : non (appels indirects possibles).
- Évaluation : Vérifier divulgation de données et portée des résultats. Propriétaire privilégié : RLS ne constitue pas une protection suffisante.  search_path local présent ; vérifier schémas modifiables et pg_temp.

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

#### Fonction sensible 9 — is_school_admin(target_school_id uuid)

- OID : 20756 ; propriétaire : postgres ; BYPASSRLS : true ; superuser : false.
- EXECUTE effectif : anon=false, authenticated=true, service_role=true.
- Configuration : `["search_path=public"]`.
- Contrôles repérés (indices textuels, pas preuve de dominance) : `WHERE up.user_id = auth.uid()`.
- Mutation SQL repérée : non (appels indirects possibles).
- Évaluation : Vérifier divulgation de données et portée des résultats. Propriétaire privilégié : RLS ne constitue pas une protection suffisante.  search_path local présent ; vérifier schémas modifiables et pg_temp.

```sql
CREATE OR REPLACE FUNCTION public.is_school_admin(target_school_id uuid)
 RETURNS boolean
 LANGUAGE sql
 STABLE SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
  SELECT EXISTS (
    SELECT 1 FROM user_profiles up
    WHERE up.user_id = auth.uid()
      AND up.role = 'school_admin'
      AND up.school_id = target_school_id
  );
$function$

```

#### Fonction sensible 10 — is_school_manager(target_school_id uuid)

- OID : 20757 ; propriétaire : postgres ; BYPASSRLS : true ; superuser : false.
- EXECUTE effectif : anon=false, authenticated=true, service_role=true.
- Configuration : `["search_path=public"]`.
- Contrôles repérés (indices textuels, pas preuve de dominance) : `WHERE user_id = auth.uid()`.
- Mutation SQL repérée : non (appels indirects possibles).
- Évaluation : Vérifier divulgation de données et portée des résultats. Propriétaire privilégié : RLS ne constitue pas une protection suffisante.  search_path local présent ; vérifier schémas modifiables et pg_temp.

```sql
CREATE OR REPLACE FUNCTION public.is_school_manager(target_school_id uuid)
 RETURNS boolean
 LANGUAGE sql
 STABLE SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
  SELECT EXISTS (
    SELECT 1
    FROM public.user_profiles
    WHERE user_id = auth.uid()
      AND school_id = target_school_id
      AND role IN (
        'school_admin',
        'director'
      )
  );
$function$

```

#### Fonction sensible 11 — is_school_member(target_school_id uuid)

- OID : 20758 ; propriétaire : postgres ; BYPASSRLS : true ; superuser : false.
- EXECUTE effectif : anon=false, authenticated=true, service_role=true.
- Configuration : `["search_path=public"]`.
- Contrôles repérés (indices textuels, pas preuve de dominance) : `WHERE up.user_id = auth.uid() AND up.school_id = target_school_id`.
- Mutation SQL repérée : non (appels indirects possibles).
- Évaluation : Vérifier divulgation de données et portée des résultats. Propriétaire privilégié : RLS ne constitue pas une protection suffisante.  search_path local présent ; vérifier schémas modifiables et pg_temp.

```sql
CREATE OR REPLACE FUNCTION public.is_school_member(target_school_id uuid)
 RETURNS boolean
 LANGUAGE sql
 STABLE SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
  SELECT EXISTS (
    SELECT 1 FROM user_profiles up
    WHERE up.user_id = auth.uid() AND up.school_id = target_school_id
  );
$function$

```

#### Fonction sensible 12 — is_school_owner(p_school_id uuid)

- OID : 20759 ; propriétaire : postgres ; BYPASSRLS : true ; superuser : false.
- EXECUTE effectif : anon=false, authenticated=true, service_role=true.
- Configuration : `["search_path=public"]`.
- Contrôles repérés (indices textuels, pas preuve de dominance) : `SELECT public.v4_has_role(p_school_id, array['owner','director','school_admin']);`.
- Mutation SQL repérée : non (appels indirects possibles).
- Évaluation : Vérifier divulgation de données et portée des résultats. Propriétaire privilégié : RLS ne constitue pas une protection suffisante.  search_path local présent ; vérifier schémas modifiables et pg_temp.

```sql
CREATE OR REPLACE FUNCTION public.is_school_owner(p_school_id uuid)
 RETURNS boolean
 LANGUAGE sql
 STABLE SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
  SELECT public.v4_has_role(p_school_id, array['owner','director','school_admin']);
$function$

```

#### Fonction sensible 13 — is_school_staff(target_school_id uuid)

- OID : 20760 ; propriétaire : postgres ; BYPASSRLS : true ; superuser : false.
- EXECUTE effectif : anon=false, authenticated=true, service_role=true.
- Configuration : `["search_path=public"]`.
- Contrôles repérés (indices textuels, pas preuve de dominance) : `WHERE user_id = auth.uid()`.
- Mutation SQL repérée : non (appels indirects possibles).
- Évaluation : Vérifier divulgation de données et portée des résultats. Propriétaire privilégié : RLS ne constitue pas une protection suffisante.  search_path local présent ; vérifier schémas modifiables et pg_temp.

```sql
CREATE OR REPLACE FUNCTION public.is_school_staff(target_school_id uuid)
 RETURNS boolean
 LANGUAGE sql
 STABLE SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
  SELECT EXISTS (
    SELECT 1
    FROM public.user_profiles
    WHERE user_id = auth.uid()
      AND school_id = target_school_id
      AND role IN (
        'school_admin',
        'director',
        'staff',
        'teacher'
      )
  );
$function$

```

#### Fonction sensible 14 — is_staff_member()

- OID : 20761 ; propriétaire : postgres ; BYPASSRLS : true ; superuser : false.
- EXECUTE effectif : anon=false, authenticated=true, service_role=true.
- Configuration : `["search_path=public"]`.
- Contrôles repérés (indices textuels, pas preuve de dominance) : `WHERE up.user_id = auth.uid()`.
- Mutation SQL repérée : non (appels indirects possibles).
- Évaluation : Vérifier divulgation de données et portée des résultats. Propriétaire privilégié : RLS ne constitue pas une protection suffisante.  search_path local présent ; vérifier schémas modifiables et pg_temp.

```sql
CREATE OR REPLACE FUNCTION public.is_staff_member()
 RETURNS boolean
 LANGUAGE sql
 STABLE SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
  SELECT EXISTS (
    SELECT 1 FROM user_profiles up
    WHERE up.user_id = auth.uid()
      AND up.role IN ('school_admin', 'director', 'staff', 'teacher')
  );
$function$

```

#### Fonction sensible 15 — is_staff_or_admin()

- OID : 20762 ; propriétaire : postgres ; BYPASSRLS : true ; superuser : false.
- EXECUTE effectif : anon=false, authenticated=true, service_role=true.
- Configuration : `["search_path=\"\"","row_security=off"]`.
- Contrôles repérés (indices textuels, pas preuve de dominance) : `WHERE up.user_id = auth.uid()`.
- Mutation SQL repérée : non (appels indirects possibles).
- Évaluation : Vérifier divulgation de données et portée des résultats. Propriétaire privilégié : RLS ne constitue pas une protection suffisante.  search_path local présent ; vérifier schémas modifiables et pg_temp.

```sql
CREATE OR REPLACE FUNCTION public.is_staff_or_admin()
 RETURNS boolean
 LANGUAGE sql
 STABLE SECURITY DEFINER
 SET search_path TO ''
 SET row_security TO 'off'
AS $function$
  SELECT EXISTS (
    SELECT 1
    FROM public.user_profiles AS up
    WHERE up.user_id = auth.uid()
      AND up.role IN (
        'super_admin',
        'school_admin',
        'owner',
        'director',
        'teacher',
        'staff'
      )
  );
$function$

```

#### Fonction sensible 16 — is_strict_school_owner(p_school uuid)

- OID : 23068 ; propriétaire : postgres ; BYPASSRLS : true ; superuser : false.
- EXECUTE effectif : anon=false, authenticated=true, service_role=true.
- Configuration : `["search_path=\"\""]`.
- Contrôles repérés (indices textuels, pas preuve de dominance) : `AS $function$ SELECT EXISTS (SELECT 1 FROM public.schools s WHERE s.id=p_school AND s.owner_user_id=auth.uid()); $function$`.
- Mutation SQL repérée : non (appels indirects possibles).
- Évaluation : Vérifier divulgation de données et portée des résultats. Propriétaire privilégié : RLS ne constitue pas une protection suffisante.  search_path local présent ; vérifier schémas modifiables et pg_temp.

```sql
CREATE OR REPLACE FUNCTION public.is_strict_school_owner(p_school uuid)
 RETURNS boolean
 LANGUAGE sql
 STABLE SECURITY DEFINER
 SET search_path TO ''
AS $function$ SELECT EXISTS (SELECT 1 FROM public.schools s WHERE s.id=p_school AND s.owner_user_id=auth.uid()); $function$

```

#### Fonction sensible 17 — is_student_self(p_student_id uuid)

- OID : 20763 ; propriétaire : postgres ; BYPASSRLS : true ; superuser : false.
- EXECUTE effectif : anon=false, authenticated=true, service_role=true.
- Configuration : `["search_path=public"]`.
- Contrôles repérés (indices textuels, pas preuve de dominance) : `WHERE s.id = p_student_id AND s.user_id = auth.uid()`.
- Mutation SQL repérée : non (appels indirects possibles).
- Évaluation : Vérifier divulgation de données et portée des résultats. Propriétaire privilégié : RLS ne constitue pas une protection suffisante.  search_path local présent ; vérifier schémas modifiables et pg_temp.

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

#### Fonction sensible 18 — is_super_admin()

- OID : 20764 ; propriétaire : postgres ; BYPASSRLS : true ; superuser : false.
- EXECUTE effectif : anon=false, authenticated=true, service_role=true.
- Configuration : `["search_path=\"\"","row_security=off"]`.
- Contrôles repérés (indices textuels, pas preuve de dominance) : `CREATE OR REPLACE FUNCTION public.is_super_admin()` ; `WHERE up.user_id = auth.uid()`.
- Mutation SQL repérée : non (appels indirects possibles).
- Évaluation : Vérifier divulgation de données et portée des résultats. Propriétaire privilégié : RLS ne constitue pas une protection suffisante.  search_path local présent ; vérifier schémas modifiables et pg_temp.

```sql
CREATE OR REPLACE FUNCTION public.is_super_admin()
 RETURNS boolean
 LANGUAGE sql
 STABLE SECURITY DEFINER
 SET search_path TO ''
 SET row_security TO 'off'
AS $function$
  SELECT EXISTS (
    SELECT 1
    FROM public.user_profiles AS up
    WHERE up.user_id = auth.uid()
      AND up.role = 'super_admin'
  );
$function$

```

#### Fonction sensible 19 — record_payment(p_school_id uuid, p_invoice_id uuid, p_amount_paid numeric, p_payment_method text, p_payment_date date, p_reference text, p_note text, p_recorded_by uuid)

- OID : 20766 ; propriétaire : postgres ; BYPASSRLS : true ; superuser : false.
- EXECUTE effectif : anon=false, authenticated=false, service_role=true.
- Configuration : `["search_path=public"]`.
- Contrôles repérés (indices textuels, pas preuve de dominance) : `RAISE EXCEPTION` ; `RAISE EXCEPTION` ; `RAISE EXCEPTION`.
- Mutation SQL repérée : oui.
- Évaluation : Vérifier identité dérivée du JWT, autorisation avant mutation, cohérence des identifiants tenant, atomicité et appels indirects. Propriétaire privilégié : RLS ne constitue pas une protection suffisante.  search_path local présent ; vérifier schémas modifiables et pg_temp.

```sql
CREATE OR REPLACE FUNCTION public.record_payment(p_school_id uuid, p_invoice_id uuid, p_amount_paid numeric, p_payment_method text DEFAULT 'cash'::text, p_payment_date date DEFAULT CURRENT_DATE, p_reference text DEFAULT NULL::text, p_note text DEFAULT NULL::text, p_recorded_by uuid DEFAULT NULL::uuid)
 RETURNS payments
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
DECLARE
  target_invoice public.invoices;
  new_payment public.payments;
  new_amount_paid NUMERIC;
BEGIN

  IF p_amount_paid IS NULL OR p_amount_paid <= 0 THEN
    RAISE EXCEPTION
      'Le montant du paiement doit être positif';
  END IF;


  SELECT *
  INTO target_invoice
  FROM public.invoices
  WHERE id = p_invoice_id
    AND school_id = p_school_id
  FOR UPDATE;


  IF NOT FOUND THEN
    RAISE EXCEPTION
      'Facture introuvable pour cette école';
  END IF;


  IF p_amount_paid >
     target_invoice.amount_due - target_invoice.amount_paid
  THEN
    RAISE EXCEPTION
      'Le paiement dépasse le solde de la facture';
  END IF;


  INSERT INTO public.payments (
    school_id,
    invoice_id,
    amount_paid,
    payment_method,
    payment_date,
    reference,
    note,
    recorded_by
  )
  VALUES (
    p_school_id,
    p_invoice_id,
    p_amount_paid,
    p_payment_method,
    p_payment_date,
    p_reference,
    p_note,
    p_recorded_by
  )
  RETURNING *
  INTO new_payment;


  SELECT COALESCE(
    SUM(amount_paid),
    0
  )
  INTO new_amount_paid
  FROM public.payments
  WHERE invoice_id = p_invoice_id;


  UPDATE public.invoices
  SET
    amount_paid = new_amount_paid,
    status =
      CASE
        WHEN new_amount_paid >= amount_due
          THEN 'paid'

        WHEN new_amount_paid > 0
          THEN 'partial'

        WHEN due_date IS NOT NULL
             AND due_date < CURRENT_DATE
          THEN 'overdue'

        ELSE 'pending'
      END
  WHERE id = p_invoice_id
    AND school_id = p_school_id;


  RETURN new_payment;

END;
$function$

```

#### Fonction sensible 20 — saas_complete_invitation_send(p_send_key uuid, p_is_resend boolean)

- OID : 23063 ; propriétaire : postgres ; BYPASSRLS : true ; superuser : false.
- EXECUTE effectif : anon=false, authenticated=true, service_role=true.
- Configuration : `["search_path=public"]`.
- Contrôles repérés (indices textuels, pas preuve de dominance) : `IF auth.uid() IS NULL OR NOT COALESCE(public.is_platform_admin(), false) THEN` ; `RAISE EXCEPTION 'ACCESS_DENIED' USING ERRCODE = '42501';` ; `IF NOT FOUND THEN RAISE EXCEPTION 'INVITATION_SCHOOL_STATE_CHANGED'; END IF;` ; `RAISE EXCEPTION 'INVITATION_SEND_NOT_FOUND';` ; `RAISE EXCEPTION 'INVITATION_SEND_NOT_RESERVED';` ; `RAISE EXCEPTION 'INVITATION_SEND_MODE_MISMATCH';` ; `RAISE EXCEPTION 'INVITATION_STATE_CHANGED';` ; `domain, school_id, actor_user_id, action_code, entity_type, entity_id, metadata` ; `'saas', v_res.school_id, public._saas_actor_profile_id(), 'SAAS_OWNER_INVITATION_SEND_COMPLETED',`.
- Mutation SQL repérée : oui.
- Évaluation : Vérifier identité dérivée du JWT, autorisation avant mutation, cohérence des identifiants tenant, atomicité et appels indirects. Propriétaire privilégié : RLS ne constitue pas une protection suffisante.  search_path local présent ; vérifier schémas modifiables et pg_temp.

```sql
CREATE OR REPLACE FUNCTION public.saas_complete_invitation_send(p_send_key uuid, p_is_resend boolean DEFAULT false)
 RETURNS jsonb
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
DECLARE
  v_res RECORD;
BEGIN
  IF auth.uid() IS NULL OR NOT COALESCE(public.is_platform_admin(), false) THEN
    RAISE EXCEPTION 'ACCESS_DENIED' USING ERRCODE = '42501';
  END IF;
  PERFORM 1 FROM public.schools s
  JOIN public.saas_invitation_send_reservations r ON r.school_id = s.id
  WHERE r.send_key = p_send_key AND s.status IN ('active','trial')
    AND s.owner_user_id IS NULL FOR UPDATE OF s;
  IF NOT FOUND THEN RAISE EXCEPTION 'INVITATION_SCHOOL_STATE_CHANGED'; END IF;
  SELECT * INTO v_res FROM public.saas_invitation_send_reservations
  WHERE send_key = p_send_key FOR UPDATE;
  IF NOT FOUND THEN
    RAISE EXCEPTION 'INVITATION_SEND_NOT_FOUND';
  END IF;
  IF v_res.status <> 'reserved' THEN
    RAISE EXCEPTION 'INVITATION_SEND_NOT_RESERVED';
  END IF;

  IF v_res.is_resend IS NULL OR v_res.is_resend IS DISTINCT FROM p_is_resend THEN
    RAISE EXCEPTION 'INVITATION_SEND_MODE_MISMATCH';
  END IF;
  UPDATE public.saas_invitation_send_reservations
  SET status = 'sent',
      completed_at = NOW()
  WHERE send_key = p_send_key
  RETURNING * INTO v_res;

  UPDATE public.saas_owner_invitations
  SET status = 'sent',
      sent_at = NOW(),
      expires_at = NOW() + INTERVAL '7 days',
      resend_count = resend_count + CASE WHEN p_is_resend THEN 1 ELSE 0 END
  WHERE school_id = v_res.school_id AND email = v_res.email
    AND ((NOT p_is_resend AND status = 'pending') OR (p_is_resend AND status IN ('sent','expired')));
  IF NOT FOUND THEN
    RAISE EXCEPTION 'INVITATION_STATE_CHANGED';
  END IF;

  INSERT INTO public.audit_logs (
    domain, school_id, actor_user_id, action_code, entity_type, entity_id, metadata
  )
  VALUES (
    'saas', v_res.school_id, public._saas_actor_profile_id(), 'SAAS_OWNER_INVITATION_SEND_COMPLETED',
    'saas_invitation_send_reservation', v_res.id::text,
    jsonb_build_object('send_key', p_send_key, 'is_resend', p_is_resend, 'result', 'success')
  );

  RETURN jsonb_build_object('send_key', p_send_key, 'status', 'sent');
END;
$function$

```

#### Fonction sensible 21 — saas_convert_prospect_to_school(p_prospect_id uuid, p_school_name text, p_school_code text, p_city text, p_agreement_id uuid)

- OID : 23014 ; propriétaire : postgres ; BYPASSRLS : true ; superuser : false.
- EXECUTE effectif : anon=false, authenticated=true, service_role=true.
- Configuration : `["search_path=public"]`.
- Contrôles repérés (indices textuels, pas preuve de dominance) : `v_actor UUID;` ; `IF NOT public.is_platform_admin() THEN` ; `RAISE EXCEPTION 'FORBIDDEN_PLATFORM_ADMIN_REQUIRED';` ; `RAISE EXCEPTION 'PROSPECT_NOT_FOUND';` ; `RAISE EXCEPTION 'PROSPECT_ALREADY_CONVERTED';` ; `RAISE EXCEPTION 'AGREEMENT_MUST_BE_VALIDATED';` ; `RAISE EXCEPTION 'AGREEMENT_PROSPECT_OR_SCHOOL_MISMATCH';` ; `v_actor := public._saas_actor_profile_id();` ; `INSERT INTO public.saas_prospect_events (prospect_id, from_stage, to_stage, note, actor_user_id)` ; `VALUES (p_prospect_id, v_prospect.stage, 'won', 'Converted to school ' || v_school_id::text, v_actor);` ; `INSERT INTO public.audit_logs (domain, school_id, actor_user_id, action_code, entity_type, entity_id, metadata)` ; `'saas', v_school_id, v_actor, 'SAAS_PROSPECT_CONVERTED', 'saas_prospect', p_prospect_id::text,`.
- Mutation SQL repérée : oui.
- Évaluation : Vérifier identité dérivée du JWT, autorisation avant mutation, cohérence des identifiants tenant, atomicité et appels indirects. Propriétaire privilégié : RLS ne constitue pas une protection suffisante.  search_path local présent ; vérifier schémas modifiables et pg_temp.

```sql
CREATE OR REPLACE FUNCTION public.saas_convert_prospect_to_school(p_prospect_id uuid, p_school_name text, p_school_code text, p_city text DEFAULT NULL::text, p_agreement_id uuid DEFAULT NULL::uuid)
 RETURNS jsonb
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
DECLARE
  v_prospect RECORD;
  v_school_id UUID;
  v_actor UUID;
  v_modules TEXT[] := ARRAY['M01', 'M02', 'M03', 'M04']::TEXT[];
  v_agr RECORD;
BEGIN
  IF NOT public.is_platform_admin() THEN
    RAISE EXCEPTION 'FORBIDDEN_PLATFORM_ADMIN_REQUIRED';
  END IF;

  SELECT * INTO v_prospect FROM public.saas_prospects WHERE id = p_prospect_id FOR UPDATE;
  IF NOT FOUND THEN
    RAISE EXCEPTION 'PROSPECT_NOT_FOUND';
  END IF;

  IF v_prospect.converted_school_id IS NOT NULL THEN
    RAISE EXCEPTION 'PROSPECT_ALREADY_CONVERTED';
  END IF;

  IF p_agreement_id IS NOT NULL THEN
    SELECT * INTO v_agr FROM public.saas_commercial_agreements WHERE id = p_agreement_id FOR UPDATE;
    IF NOT FOUND OR v_agr.status <> 'validated' THEN
      RAISE EXCEPTION 'AGREEMENT_MUST_BE_VALIDATED';
    END IF;
    IF v_agr.prospect_id IS DISTINCT FROM p_prospect_id OR v_agr.school_id IS NOT NULL THEN
      RAISE EXCEPTION 'AGREEMENT_PROSPECT_OR_SCHOOL_MISMATCH';
    END IF;
    v_modules := ARRAY(SELECT DISTINCT unnest(ARRAY['M01','M02']::TEXT[] || v_agr.included_modules || v_agr.optional_modules));
  END IF;

  INSERT INTO public.schools (
    name, official_name, commercial_name, slug, code, city, email, phone,
    status, is_active, enabled_modules
  )
  VALUES (
    p_school_name, p_school_name, p_school_name, lower(p_school_code), lower(p_school_code),
    COALESCE(NULLIF(btrim(p_city), ''), v_prospect.city),
    v_prospect.contact_email, v_prospect.contact_phone,
    'draft'::public.school_status, FALSE, v_modules
  )
  RETURNING id INTO v_school_id;

  UPDATE public.saas_prospects
     SET converted_school_id = v_school_id,
         converted_at = NOW(),
         stage = 'won',
         updated_at = NOW()
   WHERE id = p_prospect_id;

  IF p_agreement_id IS NOT NULL THEN
    UPDATE public.saas_commercial_agreements
       SET school_id = v_school_id,
           prospect_id = COALESCE(prospect_id, p_prospect_id)
     WHERE id = p_agreement_id;
  END IF;

  v_actor := public._saas_actor_profile_id();
  INSERT INTO public.saas_prospect_events (prospect_id, from_stage, to_stage, note, actor_user_id)
  VALUES (p_prospect_id, v_prospect.stage, 'won', 'Converted to school ' || v_school_id::text, v_actor);

  INSERT INTO public.audit_logs (domain, school_id, actor_user_id, action_code, entity_type, entity_id, metadata)
  VALUES (
    'saas', v_school_id, v_actor, 'SAAS_PROSPECT_CONVERTED', 'saas_prospect', p_prospect_id::text,
    jsonb_build_object('school_id', v_school_id, 'agreement_id', p_agreement_id, 'result', 'success')
  );

  RETURN jsonb_build_object('prospect_id', p_prospect_id, 'school_id', v_school_id);
END;
$function$

```

#### Fonction sensible 22 — saas_create_subscription_with_invoice(p_school_id uuid, p_plan_id uuid, p_starts_on date, p_ends_on date, p_agreement_id uuid, p_currency_code character)

- OID : 23012 ; propriétaire : postgres ; BYPASSRLS : true ; superuser : false.
- EXECUTE effectif : anon=false, authenticated=true, service_role=true.
- Configuration : `["search_path=public"]`.
- Contrôles repérés (indices textuels, pas preuve de dominance) : `v_actor UUID;` ; `IF NOT public.is_platform_admin() THEN` ; `RAISE EXCEPTION 'FORBIDDEN_PLATFORM_ADMIN_REQUIRED';` ; `RAISE EXCEPTION 'INVALID_SUBSCRIPTION_DATES';` ; `RAISE EXCEPTION 'SCHOOL_NOT_FOUND';` ; `RAISE EXCEPTION 'SAAS_PLAN_NOT_FOUND';` ; `RAISE EXCEPTION 'AGREEMENT_NOT_FOUND_OR_NOT_VALIDATED';` ; `RAISE EXCEPTION 'AGREEMENT_PLAN_OR_DATES_MISMATCH';` ; `RAISE EXCEPTION 'AGREEMENT_SCHOOL_MISMATCH';` ; `RAISE EXCEPTION 'PAID_SUBSCRIPTION_REQUIRES_AGREEMENT';` ; `RAISE EXCEPTION 'NON_TRIAL_REQUIRES_POSITIVE_AMOUNT';` ; `v_actor := public._saas_actor_profile_id();` ; `INSERT INTO public.audit_logs (domain, school_id, actor_user_id, action_code, entity_type, entity_id, metadata)` ; `v_actor,`.
- Mutation SQL repérée : oui.
- Évaluation : Vérifier identité dérivée du JWT, autorisation avant mutation, cohérence des identifiants tenant, atomicité et appels indirects. Propriétaire privilégié : RLS ne constitue pas une protection suffisante.  search_path local présent ; vérifier schémas modifiables et pg_temp.

```sql
CREATE OR REPLACE FUNCTION public.saas_create_subscription_with_invoice(p_school_id uuid, p_plan_id uuid, p_starts_on date, p_ends_on date, p_agreement_id uuid DEFAULT NULL::uuid, p_currency_code character DEFAULT 'MAD'::bpchar)
 RETURNS jsonb
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
DECLARE
  v_plan RECORD;
  v_agr RECORD;
  v_sub_id UUID;
  v_inv_id UUID;
  v_inv_num TEXT;
  v_inv_seq TEXT;
  v_amount INTEGER;
  v_currency CHAR(3);
  v_actor UUID;
BEGIN
  IF NOT public.is_platform_admin() THEN
    RAISE EXCEPTION 'FORBIDDEN_PLATFORM_ADMIN_REQUIRED';
  END IF;

  IF p_starts_on IS NULL OR p_ends_on IS NULL OR p_ends_on <= p_starts_on THEN
    RAISE EXCEPTION 'INVALID_SUBSCRIPTION_DATES';
  END IF;

  PERFORM 1 FROM public.schools WHERE id = p_school_id FOR UPDATE;
  IF NOT FOUND THEN
    RAISE EXCEPTION 'SCHOOL_NOT_FOUND';
  END IF;

  SELECT * INTO v_plan FROM public.saas_plans WHERE id = p_plan_id AND is_active = TRUE;
  IF NOT FOUND THEN
    RAISE EXCEPTION 'SAAS_PLAN_NOT_FOUND';
  END IF;

  v_currency := UPPER(COALESCE(p_currency_code, 'MAD'));
  v_amount := CASE WHEN v_plan.is_trial_plan THEN 0 ELSE v_plan.price_cents END;

  IF p_agreement_id IS NOT NULL THEN
    SELECT * INTO v_agr FROM public.saas_commercial_agreements WHERE id = p_agreement_id FOR UPDATE;
    IF NOT FOUND OR v_agr.status <> 'validated' THEN
      RAISE EXCEPTION 'AGREEMENT_NOT_FOUND_OR_NOT_VALIDATED';
    END IF;
    IF v_agr.plan_id IS DISTINCT FROM p_plan_id OR v_agr.starts_on IS DISTINCT FROM p_starts_on OR v_agr.ends_on IS DISTINCT FROM p_ends_on THEN
      RAISE EXCEPTION 'AGREEMENT_PLAN_OR_DATES_MISMATCH';
    END IF;
    IF v_agr.school_id IS NOT NULL AND v_agr.school_id <> p_school_id THEN
      RAISE EXCEPTION 'AGREEMENT_SCHOOL_MISMATCH';
    END IF;
    v_amount := CASE WHEN v_plan.is_trial_plan THEN 0 ELSE v_agr.agreed_amount_cents END;
    v_currency := v_agr.currency_code;

    IF v_agr.school_id IS NULL THEN
      UPDATE public.saas_commercial_agreements SET school_id = p_school_id WHERE id = p_agreement_id;
    END IF;
    UPDATE public.schools
       SET enabled_modules = (SELECT ARRAY(SELECT DISTINCT unnest(ARRAY['M01','M02']::TEXT[] || v_agr.included_modules || v_agr.optional_modules)))
     WHERE id = p_school_id;
  END IF;

  IF NOT v_plan.is_trial_plan AND p_agreement_id IS NULL THEN
    RAISE EXCEPTION 'PAID_SUBSCRIPTION_REQUIRES_AGREEMENT';
  END IF;
  IF NOT v_plan.is_trial_plan AND v_amount <= 0 THEN
    RAISE EXCEPTION 'NON_TRIAL_REQUIRES_POSITIVE_AMOUNT';
  END IF;

  INSERT INTO public.saas_subscriptions (
    school_id, plan_id, agreement_id, status, starts_on, ends_on,
    auto_renew, currency_code, agreed_amount_cents
  )
  VALUES (
    p_school_id, p_plan_id, p_agreement_id,
    CASE WHEN v_plan.is_trial_plan THEN 'trial'::public.subscription_status ELSE 'suspended'::public.subscription_status END,
    p_starts_on, p_ends_on, true, v_currency, v_amount
  )
  RETURNING id INTO v_sub_id;

  v_inv_seq := nextval('public.saas_invoice_number_seq')::text;
  v_inv_num := 'SAAS-' || to_char(CURRENT_DATE, 'YYYY') || '-' || lpad(v_inv_seq, greatest(6, length(v_inv_seq)), '0');

  INSERT INTO public.saas_invoices (
    school_id, subscription_id, agreement_id, invoice_number,
    period_start, period_end, amount_cents, paid_cents, currency_code, status
  )
  VALUES (
    p_school_id, v_sub_id, p_agreement_id, v_inv_num,
    p_starts_on, p_ends_on, v_amount, 0, v_currency,
    CASE WHEN v_plan.is_trial_plan THEN 'paid'::public.invoice_status ELSE 'issued'::public.invoice_status END
  )
  RETURNING id INTO v_inv_id;

  v_actor := public._saas_actor_profile_id();
  INSERT INTO public.audit_logs (domain, school_id, actor_user_id, action_code, entity_type, entity_id, metadata)
  VALUES (
    'saas',
    p_school_id,
    v_actor,
    'SAAS_SUBSCRIPTION_AND_INVOICE_CREATED',
    'saas_subscription',
    v_sub_id::text,
    jsonb_build_object(
      'subscription_id', v_sub_id,
      'invoice_id', v_inv_id,
      'invoice_number', v_inv_num,
      'agreement_id', p_agreement_id,
      'amount_cents', v_amount,
      'currency_code', v_currency,
      'result', 'success'
    )
  );

  RETURN jsonb_build_object(
    'subscription_id', v_sub_id,
    'invoice_id', v_inv_id,
    'invoice_number', v_inv_num,
    'amount_cents', v_amount,
    'currency_code', v_currency
  );
END;
$function$

```

#### Fonction sensible 23 — saas_manage_owner_invitation(p_action text, p_school_id uuid, p_email text, p_first_name text, p_last_name text, p_accepted_user_id uuid)

- OID : 23015 ; propriétaire : postgres ; BYPASSRLS : true ; superuser : false.
- EXECUTE effectif : anon=false, authenticated=true, service_role=true.
- Configuration : `["search_path=public"]`.
- Contrôles repérés (indices textuels, pas preuve de dominance) : `v_actor UUID;` ; `RAISE EXCEPTION 'INVALID_EMAIL';` ; `IF NOT public.is_platform_admin() THEN` ; `RAISE EXCEPTION 'FORBIDDEN_PLATFORM_ADMIN_REQUIRED';` ; `IF auth.uid() IS NULL OR p_accepted_user_id IS DISTINCT FROM auth.uid() THEN` ; `RAISE EXCEPTION 'FORBIDDEN_ACCEPT_SELF_ONLY';` ; `IF NOT EXISTS (SELECT 1 FROM auth.users u WHERE u.id = auth.uid() AND lower(btrim(u.email)) = v_email AND u.email_confirmed_at IS NOT NULL) THEN` ; `RAISE EXCEPTION 'INVITATION_EMAIL_MISMATCH_OR_UNVERIFIED';` ; `RAISE EXCEPTION 'UNKNOWN_INVITATION_ACTION';` ; `RAISE EXCEPTION 'SCHOOL_NOT_FOUND';` ; `RAISE EXCEPTION 'TRIAL_EXPIRED_CANNOT_INVITE';` ; `RAISE EXCEPTION 'SCHOOL_MUST_BE_ACTIVE_OR_VALID_TRIAL';` ; `RAISE EXCEPTION 'INVITATION_NOT_ACCEPTABLE';` ; `VALUES (auth.uid(), p_school_id, 'school_admin', v_inv.first_name, v_inv.last_name, v_email,` ; `v_actor := public._saas_actor_profile_id();` ; `RAISE EXCEPTION 'SCHOOL_OWNER_ALREADY_ASSIGNED';` ; `RAISE EXCEPTION 'INVITATION_TERMINAL_STATE_CANNOT_REPREPARE';` ; `VALUES (p_school_id, v_email, COALESCE(p_first_name, ''), COALESCE(p_last_name, ''), 'pending', v_actor, NOW() + INTERVAL '7 days')` ; `RAISE EXCEPTION 'INVITATION_NOT_FOUND';` ; `RAISE EXCEPTION 'INVITATION_TERMINAL_STATE';` ; `RAISE EXCEPTION 'INVITATION_NOT_FOUND';` ; `RAISE EXCEPTION 'CANNOT_REVOKE_ACCEPTED_INVITATION';` ; `RAISE EXCEPTION 'INVITATION_NOT_ACCEPTABLE';` ; `RAISE EXCEPTION 'SCHOOL_ALREADY_HAS_OWNER';` ; `RAISE EXCEPTION 'SCHOOL_OWNER_ALREADY_ASSIGNED';` ; `RAISE EXCEPTION 'OWNER_ROLE_NOT_CONFIGURED';` ; `RAISE EXCEPTION 'OWNER_MEMBERSHIP_NOT_ACTIVE';` ; `INSERT INTO public.audit_logs (domain, school_id, actor_user_id, action_code, entity_type, entity_id, metadata)` ; `'saas', p_school_id, v_actor, 'SAAS_OWNER_INVITATION_' || upper(p_action),`.
- Mutation SQL repérée : oui.
- Évaluation : Vérifier identité dérivée du JWT, autorisation avant mutation, cohérence des identifiants tenant, atomicité et appels indirects. Propriétaire privilégié : RLS ne constitue pas une protection suffisante.  search_path local présent ; vérifier schémas modifiables et pg_temp.

```sql
CREATE OR REPLACE FUNCTION public.saas_manage_owner_invitation(p_action text, p_school_id uuid, p_email text, p_first_name text DEFAULT NULL::text, p_last_name text DEFAULT NULL::text, p_accepted_user_id uuid DEFAULT NULL::uuid)
 RETURNS jsonb
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
DECLARE
  v_school RECORD;
  v_sub RECORD;
  v_inv RECORD;
  v_actor UUID;
  v_email TEXT;
  v_owner_role_id UUID;
BEGIN
  v_email := lower(btrim(COALESCE(p_email, '')));
  IF v_email = '' THEN
    RAISE EXCEPTION 'INVALID_EMAIL';
  END IF;

  IF p_action IN ('prepare', 'mark_sent', 'resend', 'revoke') THEN
    IF NOT public.is_platform_admin() THEN
      RAISE EXCEPTION 'FORBIDDEN_PLATFORM_ADMIN_REQUIRED';
    END IF;
  ELSIF p_action = 'accept' THEN
    IF auth.uid() IS NULL OR p_accepted_user_id IS DISTINCT FROM auth.uid() THEN
      RAISE EXCEPTION 'FORBIDDEN_ACCEPT_SELF_ONLY';
    END IF;
    IF NOT EXISTS (SELECT 1 FROM auth.users u WHERE u.id = auth.uid() AND lower(btrim(u.email)) = v_email AND u.email_confirmed_at IS NOT NULL) THEN
      RAISE EXCEPTION 'INVITATION_EMAIL_MISMATCH_OR_UNVERIFIED';
    END IF;
  ELSE
    RAISE EXCEPTION 'UNKNOWN_INVITATION_ACTION';
  END IF;

  SELECT * INTO v_school FROM public.schools WHERE id = p_school_id FOR UPDATE;
  IF NOT FOUND THEN
    RAISE EXCEPTION 'SCHOOL_NOT_FOUND';
  END IF;

  IF p_action <> 'revoke' THEN
    IF v_school.status = 'trial' THEN
      SELECT * INTO v_sub FROM public.saas_subscriptions WHERE school_id = p_school_id AND status = 'trial' ORDER BY created_at DESC LIMIT 1;
      IF NOT FOUND OR v_sub.starts_on > CURRENT_DATE OR v_sub.ends_on < CURRENT_DATE THEN
        RAISE EXCEPTION 'TRIAL_EXPIRED_CANNOT_INVITE';
      END IF;
    ELSIF v_school.status <> 'active' THEN
      RAISE EXCEPTION 'SCHOOL_MUST_BE_ACTIVE_OR_VALID_TRIAL';
    END IF;
  END IF;

  SELECT * INTO v_inv FROM public.saas_owner_invitations WHERE school_id = p_school_id AND email = v_email FOR UPDATE;
  IF p_action = 'accept' THEN
    IF v_inv.id IS NULL OR v_inv.status <> 'sent' OR v_inv.sent_at IS NULL THEN
      RAISE EXCEPTION 'INVITATION_NOT_ACCEPTABLE';
    END IF;
    IF v_inv.expires_at IS NOT NULL AND v_inv.expires_at < NOW() THEN
      UPDATE public.saas_owner_invitations SET status = 'expired' WHERE id = v_inv.id;
      RETURN jsonb_build_object('invitation_id', v_inv.id, 'status', 'expired', 'error', 'INVITATION_EXPIRED');
    END IF;
    INSERT INTO public.profiles (id, school_id, role, first_name, last_name, email, full_name)
    VALUES (auth.uid(), p_school_id, 'school_admin', v_inv.first_name, v_inv.last_name, v_email,
            btrim(v_inv.first_name || ' ' || v_inv.last_name))
    ON CONFLICT (id) DO NOTHING;
  END IF;
  v_actor := public._saas_actor_profile_id();

  IF p_action IN ('prepare', 'mark_sent', 'resend') AND v_school.owner_user_id IS NOT NULL THEN
    RAISE EXCEPTION 'SCHOOL_OWNER_ALREADY_ASSIGNED';
  END IF;

  IF p_action = 'prepare' THEN
    IF v_inv.id IS NOT NULL AND v_inv.status IN ('accepted', 'revoked') THEN
      RAISE EXCEPTION 'INVITATION_TERMINAL_STATE_CANNOT_REPREPARE';
    END IF;
    IF v_inv.id IS NULL THEN
      INSERT INTO public.saas_owner_invitations (school_id, email, first_name, last_name, status, invited_by, expires_at)
      VALUES (p_school_id, v_email, COALESCE(p_first_name, ''), COALESCE(p_last_name, ''), 'pending', v_actor, NOW() + INTERVAL '7 days')
      RETURNING * INTO v_inv;
    ELSE
      UPDATE public.saas_owner_invitations
         SET first_name = COALESCE(NULLIF(btrim(p_first_name), ''), first_name),
             last_name = COALESCE(NULLIF(btrim(p_last_name), ''), last_name),
             expires_at = NOW() + INTERVAL '7 days'
       WHERE id = v_inv.id
      RETURNING * INTO v_inv;
    END IF;
  ELSIF p_action IN ('mark_sent', 'resend') THEN
    IF v_inv.id IS NULL THEN
      RAISE EXCEPTION 'INVITATION_NOT_FOUND';
    END IF;
    IF v_inv.status IN ('accepted', 'revoked') THEN
      RAISE EXCEPTION 'INVITATION_TERMINAL_STATE';
    END IF;
    UPDATE public.saas_owner_invitations
       SET status = 'sent',
           sent_at = NOW(),
           expires_at = NOW() + INTERVAL '7 days',
           resend_count = CASE WHEN p_action = 'resend' THEN resend_count + 1 ELSE resend_count END
     WHERE id = v_inv.id
    RETURNING * INTO v_inv;
  ELSIF p_action = 'revoke' THEN
    IF NOT FOUND THEN
      RAISE EXCEPTION 'INVITATION_NOT_FOUND';
    END IF;
    IF v_inv.status = 'accepted' THEN
      RAISE EXCEPTION 'CANNOT_REVOKE_ACCEPTED_INVITATION';
    END IF;
    UPDATE public.saas_owner_invitations
       SET status = 'revoked', revoked_at = NOW()
     WHERE id = v_inv.id
    RETURNING * INTO v_inv;
  ELSIF p_action = 'accept' THEN
    IF v_inv.id IS NULL OR v_inv.status <> 'sent' OR v_inv.sent_at IS NULL THEN
      RAISE EXCEPTION 'INVITATION_NOT_ACCEPTABLE';
    END IF;
    IF v_inv.expires_at IS NOT NULL AND v_inv.expires_at < NOW() THEN
      UPDATE public.saas_owner_invitations SET status = 'expired' WHERE id = v_inv.id;
      RETURN jsonb_build_object('invitation_id', v_inv.id, 'status', 'expired', 'error', 'INVITATION_EXPIRED');
    END IF;

    IF v_school.owner_user_id IS NOT NULL AND v_school.owner_user_id IS DISTINCT FROM p_accepted_user_id THEN
      RAISE EXCEPTION 'SCHOOL_ALREADY_HAS_OWNER';
    END IF;

    UPDATE public.saas_owner_invitations
       SET status = 'accepted', accepted_at = NOW(), accepted_user_id = p_accepted_user_id
     WHERE id = v_inv.id
    RETURNING * INTO v_inv;

    UPDATE public.schools SET owner_user_id = p_accepted_user_id
     WHERE id = p_school_id AND (owner_user_id IS NULL OR owner_user_id = p_accepted_user_id);
    IF NOT FOUND THEN
      RAISE EXCEPTION 'SCHOOL_OWNER_ALREADY_ASSIGNED';
    END IF;

    SELECT id INTO v_owner_role_id FROM public.school_roles WHERE school_id = p_school_id AND code = 'owner' LIMIT 1;
    IF v_owner_role_id IS NULL THEN
      RAISE EXCEPTION 'OWNER_ROLE_NOT_CONFIGURED';
    END IF;
    INSERT INTO public.memberships (school_id, user_id, role_id, status)
    VALUES (p_school_id, p_accepted_user_id, v_owner_role_id, 'active')
    ON CONFLICT DO NOTHING;
    IF NOT EXISTS (SELECT 1 FROM public.memberships WHERE school_id = p_school_id AND user_id = p_accepted_user_id AND role_id = v_owner_role_id AND status = 'active') THEN
      RAISE EXCEPTION 'OWNER_MEMBERSHIP_NOT_ACTIVE';
    END IF;
  END IF;

  INSERT INTO public.audit_logs (domain, school_id, actor_user_id, action_code, entity_type, entity_id, metadata)
  VALUES (
    'saas', p_school_id, v_actor, 'SAAS_OWNER_INVITATION_' || upper(p_action),
    'saas_owner_invitation', v_inv.id::text,
    jsonb_build_object('status', v_inv.status, 'resend_count', v_inv.resend_count, 'result', 'success')
  );

  RETURN jsonb_build_object('invitation_id', v_inv.id, 'status', v_inv.status, 'resend_count', v_inv.resend_count);
END;
$function$

```

#### Fonction sensible 24 — saas_record_payment(p_invoice_id uuid, p_amount_cents integer, p_currency_code character, p_method payment_method, p_reference text, p_idempotency_key text)

- OID : 23010 ; propriétaire : postgres ; BYPASSRLS : true ; superuser : false.
- EXECUTE effectif : anon=false, authenticated=true, service_role=true.
- Configuration : `["search_path=public"]`.
- Contrôles repérés (indices textuels, pas preuve de dominance) : `v_actor UUID;` ; `IF NOT public.is_platform_admin() THEN` ; `RAISE EXCEPTION 'FORBIDDEN_PLATFORM_ADMIN_REQUIRED';` ; `RAISE EXCEPTION 'INVALID_AMOUNT_CENTS';` ; `RAISE EXCEPTION 'IDEMPOTENCY_KEY_REQUIRED';` ; `RAISE EXCEPTION 'INVALID_CURRENCY_CODE';` ; `RAISE EXCEPTION 'SAAS_INVOICE_NOT_FOUND';` ; `RAISE EXCEPTION 'SAAS_INVOICE_CANCELLED';` ; `RAISE EXCEPTION 'CURRENCY_MISMATCH: expected %, got %', v_inv.currency_code, v_currency;` ; `RAISE EXCEPTION 'IDEMPOTENCY_KEY_CONFLICT_DIFFERENT_PARAMS';` ; `RAISE EXCEPTION 'OVERPAYMENT_REJECTED: remaining % cents', (v_inv.amount_cents - v_current_paid);` ; `v_actor := public._saas_actor_profile_id();` ; `v_fingerprint, p_method, NULLIF(btrim(p_reference), ''), v_actor` ; `INSERT INTO public.audit_logs (domain, school_id, actor_user_id, action_code, entity_type, entity_id, metadata)` ; `v_actor,`.
- Mutation SQL repérée : oui.
- Évaluation : Vérifier identité dérivée du JWT, autorisation avant mutation, cohérence des identifiants tenant, atomicité et appels indirects. Propriétaire privilégié : RLS ne constitue pas une protection suffisante.  search_path local présent ; vérifier schémas modifiables et pg_temp.

```sql
CREATE OR REPLACE FUNCTION public.saas_record_payment(p_invoice_id uuid, p_amount_cents integer, p_currency_code character, p_method payment_method, p_reference text, p_idempotency_key text)
 RETURNS jsonb
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
DECLARE
  v_inv RECORD;
  v_existing RECORD;
  v_fingerprint TEXT;
  v_current_paid INTEGER;
  v_new_paid INTEGER;
  v_new_status public.invoice_status;
  v_payment_id UUID;
  v_actor UUID;
  v_currency CHAR(3);
BEGIN
  IF NOT public.is_platform_admin() THEN
    RAISE EXCEPTION 'FORBIDDEN_PLATFORM_ADMIN_REQUIRED';
  END IF;

  IF p_amount_cents IS NULL OR p_amount_cents <= 0 THEN
    RAISE EXCEPTION 'INVALID_AMOUNT_CENTS';
  END IF;

  IF p_idempotency_key IS NULL OR btrim(p_idempotency_key) = '' THEN
    RAISE EXCEPTION 'IDEMPOTENCY_KEY_REQUIRED';
  END IF;

  v_currency := UPPER(COALESCE(p_currency_code, 'MAD'));
  IF v_currency !~ '^[A-Z]{3}$' THEN
    RAISE EXCEPTION 'INVALID_CURRENCY_CODE';
  END IF;

  -- Lock invoice row first to prevent concurrent overpayment race conditions
  SELECT * INTO v_inv FROM public.saas_invoices WHERE id = p_invoice_id FOR UPDATE;
  IF NOT FOUND THEN
    RAISE EXCEPTION 'SAAS_INVOICE_NOT_FOUND';
  END IF;

  IF v_inv.status = 'cancelled' THEN
    RAISE EXCEPTION 'SAAS_INVOICE_CANCELLED';
  END IF;

  IF UPPER(v_inv.currency_code) <> v_currency THEN
    RAISE EXCEPTION 'CURRENCY_MISMATCH: expected %, got %', v_inv.currency_code, v_currency;
  END IF;

  v_fingerprint := md5(
    p_invoice_id::text || ':' ||
    p_amount_cents::text || ':' ||
    v_currency || ':' ||
    p_method::text || ':' ||
    COALESCE(btrim(p_reference), '')
  );

  SELECT * INTO v_existing FROM public.saas_payments WHERE idempotency_key = p_idempotency_key;
  IF FOUND THEN
    IF v_existing.request_fingerprint IS DISTINCT FROM v_fingerprint THEN
      RAISE EXCEPTION 'IDEMPOTENCY_KEY_CONFLICT_DIFFERENT_PARAMS';
    END IF;
    RETURN jsonb_build_object(
      'payment_id', v_existing.id,
      'invoice_id', v_inv.id,
      'paid_cents', v_inv.paid_cents,
      'status', v_inv.status,
      'replayed', true
    );
  END IF;

  SELECT COALESCE(SUM(amount_cents), 0)::INTEGER INTO v_current_paid
    FROM public.saas_payments
   WHERE saas_invoice_id = p_invoice_id;

  IF p_amount_cents > (v_inv.amount_cents - v_current_paid) THEN
    RAISE EXCEPTION 'OVERPAYMENT_REJECTED: remaining % cents', (v_inv.amount_cents - v_current_paid);
  END IF;

  v_actor := public._saas_actor_profile_id();

  INSERT INTO public.saas_payments (
    saas_invoice_id, amount_cents, currency_code, idempotency_key,
    request_fingerprint, method, reference, recorded_by
  )
  VALUES (
    p_invoice_id, p_amount_cents, v_currency, p_idempotency_key,
    v_fingerprint, p_method, NULLIF(btrim(p_reference), ''), v_actor
  )
  RETURNING id INTO v_payment_id;

  SELECT COALESCE(SUM(amount_cents), 0)::INTEGER INTO v_new_paid
    FROM public.saas_payments
   WHERE saas_invoice_id = p_invoice_id;

  v_new_status := CASE
    WHEN v_new_paid >= v_inv.amount_cents THEN 'paid'::public.invoice_status
    ELSE 'partial'::public.invoice_status
  END;

  UPDATE public.saas_invoices
     SET paid_cents = v_new_paid,
         status = v_new_status
   WHERE id = p_invoice_id;

  IF v_new_status = 'paid' AND v_inv.subscription_id IS NOT NULL THEN
    UPDATE public.saas_subscriptions
       SET status = 'active'::public.subscription_status
     WHERE id = v_inv.subscription_id
       AND status = 'suspended';
  END IF;

  INSERT INTO public.audit_logs (domain, school_id, actor_user_id, action_code, entity_type, entity_id, metadata)
  VALUES (
    'saas',
    v_inv.school_id,
    v_actor,
    'SAAS_PAYMENT_RECORDED',
    'saas_invoice',
    v_inv.id::text,
    jsonb_build_object(
      'payment_id', v_payment_id,
      'amount_cents', p_amount_cents,
      'currency_code', v_currency,
      'paid_cents', v_new_paid,
      'status', v_new_status,
      'idempotency_key', p_idempotency_key,
      'result', 'success'
    )
  );

  RETURN jsonb_build_object(
    'payment_id', v_payment_id,
    'invoice_id', v_inv.id,
    'paid_cents', v_new_paid,
    'status', v_new_status,
    'replayed', false
  );
END;
$function$

```

#### Fonction sensible 25 — saas_release_invitation_send(p_send_key uuid, p_error text)

- OID : 23064 ; propriétaire : postgres ; BYPASSRLS : true ; superuser : false.
- EXECUTE effectif : anon=false, authenticated=true, service_role=true.
- Configuration : `["search_path=public"]`.
- Contrôles repérés (indices textuels, pas preuve de dominance) : `IF auth.uid() IS NULL OR NOT COALESCE(public.is_platform_admin(), false) THEN` ; `RAISE EXCEPTION 'ACCESS_DENIED' USING ERRCODE = '42501';` ; `RAISE EXCEPTION 'INVITATION_SEND_NOT_FOUND';` ; `RAISE EXCEPTION 'INVITATION_SEND_NOT_RESERVED';` ; `domain, school_id, actor_user_id, action_code, entity_type, entity_id, metadata` ; `'saas', v_res.school_id, public._saas_actor_profile_id(), 'SAAS_OWNER_INVITATION_SEND_RELEASED',`.
- Mutation SQL repérée : oui.
- Évaluation : Vérifier identité dérivée du JWT, autorisation avant mutation, cohérence des identifiants tenant, atomicité et appels indirects. Propriétaire privilégié : RLS ne constitue pas une protection suffisante.  search_path local présent ; vérifier schémas modifiables et pg_temp.

```sql
CREATE OR REPLACE FUNCTION public.saas_release_invitation_send(p_send_key uuid, p_error text DEFAULT NULL::text)
 RETURNS jsonb
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
DECLARE
  v_res RECORD;
BEGIN
  IF auth.uid() IS NULL OR NOT COALESCE(public.is_platform_admin(), false) THEN
    RAISE EXCEPTION 'ACCESS_DENIED' USING ERRCODE = '42501';
  END IF;
  SELECT * INTO v_res FROM public.saas_invitation_send_reservations
  WHERE send_key = p_send_key FOR UPDATE;
  IF NOT FOUND THEN
    RAISE EXCEPTION 'INVITATION_SEND_NOT_FOUND';
  END IF;
  IF v_res.status <> 'reserved' THEN
    RAISE EXCEPTION 'INVITATION_SEND_NOT_RESERVED';
  END IF;

  UPDATE public.saas_invitation_send_reservations
  SET status = 'failed',
      completed_at = NOW(),
      error_message = COALESCE(p_error, 'INVITATION_EMAIL_FAILED')
  WHERE send_key = p_send_key
  RETURNING * INTO v_res;

  INSERT INTO public.audit_logs (
    domain, school_id, actor_user_id, action_code, entity_type, entity_id, metadata
  )
  VALUES (
    'saas', v_res.school_id, public._saas_actor_profile_id(), 'SAAS_OWNER_INVITATION_SEND_RELEASED',
    'saas_invitation_send_reservation', v_res.id::text,
    jsonb_build_object('send_key', p_send_key, 'error', p_error, 'result', 'failure')
  );

  RETURN jsonb_build_object('send_key', p_send_key, 'status', 'failed');
END;
$function$

```

#### Fonction sensible 26 — saas_reserve_invitation_send(p_school_id uuid, p_email text, p_is_resend boolean)

- OID : 23062 ; propriétaire : postgres ; BYPASSRLS : true ; superuser : false.
- EXECUTE effectif : anon=false, authenticated=true, service_role=true.
- Configuration : `["search_path=public"]`.
- Contrôles repérés (indices textuels, pas preuve de dominance) : `IF auth.uid() IS NULL OR NOT COALESCE(public.is_platform_admin(), false) THEN` ; `RAISE EXCEPTION 'ACCESS_DENIED' USING ERRCODE = '42501';` ; `RAISE EXCEPTION 'INVALID_EMAIL';` ; `RAISE EXCEPTION 'SCHOOL_NOT_FOUND';` ; `RAISE EXCEPTION 'SCHOOL_OWNER_ALREADY_ASSIGNED';` ; `RAISE EXCEPTION 'SCHOOL_MUST_BE_ACTIVE_OR_VALID_TRIAL';` ; `RAISE EXCEPTION 'INVITATION_NOT_FOUND';` ; `RAISE EXCEPTION 'INVITATION_TERMINAL_STATE';` ; `RAISE EXCEPTION 'INVITATION_ALREADY_SENT';` ; `RAISE EXCEPTION 'INVITATION_NOT_RESENDABLE';`.
- Mutation SQL repérée : oui.
- Évaluation : Vérifier identité dérivée du JWT, autorisation avant mutation, cohérence des identifiants tenant, atomicité et appels indirects. Propriétaire privilégié : RLS ne constitue pas une protection suffisante.  search_path local présent ; vérifier schémas modifiables et pg_temp.

```sql
CREATE OR REPLACE FUNCTION public.saas_reserve_invitation_send(p_school_id uuid, p_email text, p_is_resend boolean DEFAULT false)
 RETURNS jsonb
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
DECLARE
  v_school RECORD;
  v_inv RECORD;
  v_res RECORD;
  v_email TEXT;
BEGIN
  IF auth.uid() IS NULL OR NOT COALESCE(public.is_platform_admin(), false) THEN
    RAISE EXCEPTION 'ACCESS_DENIED' USING ERRCODE = '42501';
  END IF;
  v_email := lower(btrim(COALESCE(p_email, '')));
  IF v_email = '' THEN
    RAISE EXCEPTION 'INVALID_EMAIL';
  END IF;

  SELECT * INTO v_school FROM public.schools WHERE id = p_school_id FOR UPDATE;
  IF NOT FOUND THEN
    RAISE EXCEPTION 'SCHOOL_NOT_FOUND';
  END IF;
  IF v_school.owner_user_id IS NOT NULL THEN
    RAISE EXCEPTION 'SCHOOL_OWNER_ALREADY_ASSIGNED';
  END IF;
  IF v_school.status NOT IN ('active', 'trial') THEN
    RAISE EXCEPTION 'SCHOOL_MUST_BE_ACTIVE_OR_VALID_TRIAL';
  END IF;

  SELECT * INTO v_inv FROM public.saas_owner_invitations
  WHERE school_id = p_school_id AND email = v_email FOR UPDATE;
  IF NOT FOUND THEN
    RAISE EXCEPTION 'INVITATION_NOT_FOUND';
  END IF;
  IF v_inv.status IN ('accepted', 'revoked') THEN
    RAISE EXCEPTION 'INVITATION_TERMINAL_STATE';
  END IF;
  IF NOT p_is_resend AND v_inv.status <> 'pending' THEN
    RAISE EXCEPTION 'INVITATION_ALREADY_SENT';
  END IF;
  IF p_is_resend AND v_inv.status NOT IN ('sent', 'expired') THEN
    RAISE EXCEPTION 'INVITATION_NOT_RESENDABLE';
  END IF;

  PERFORM pg_advisory_xact_lock(hashtext('sms:invitation-send:' || p_school_id::text || ':' || v_email));

  INSERT INTO public.saas_invitation_send_reservations (school_id, email, status, is_resend)
  VALUES (p_school_id, v_email, 'reserved', p_is_resend)
  ON CONFLICT (school_id, email) DO UPDATE
  SET send_key = gen_random_uuid(),
      is_resend = p_is_resend,
      status = 'reserved',
      reserved_at = NOW(),
      completed_at = NULL,
      error_message = NULL
  WHERE public.saas_invitation_send_reservations.status <> 'reserved'

  RETURNING * INTO v_res;

  IF NOT FOUND THEN
    RETURN jsonb_build_object(
      'send_key', NULL,
      'status', 'busy',
      'reason', 'INVITATION_SEND_IN_PROGRESS'
    );
  END IF;

  RETURN jsonb_build_object('send_key', v_res.send_key, 'status', 'reserved');
END;
$function$

```

#### Fonction sensible 27 — saas_transition_school_status(p_school_id uuid, p_next_status school_status, p_reason text)

- OID : 23009 ; propriétaire : postgres ; BYPASSRLS : true ; superuser : false.
- EXECUTE effectif : anon=false, authenticated=true, service_role=true.
- Configuration : `["search_path=public"]`.
- Contrôles repérés (indices textuels, pas preuve de dominance) : `v_actor UUID;` ; `IF NOT public.is_platform_admin() THEN` ; `RAISE EXCEPTION 'FORBIDDEN_PLATFORM_ADMIN_REQUIRED';` ; `RAISE EXCEPTION 'SCHOOL_NOT_FOUND';` ; `RAISE EXCEPTION 'SCHOOL_ARCHIVED_IMMUTABLE';` ; `RAISE EXCEPTION 'SUBSCRIPTION_REQUIRED';` ; `RAISE EXCEPTION 'SUBSCRIPTION_DATES_INVALID_OR_EXPIRED';` ; `RAISE EXCEPTION 'AGREEMENT_NOT_VALIDATED';` ; `RAISE EXCEPTION 'SCHOOL_MODULES_EXCEED_AGREEMENT';` ; `RAISE EXCEPTION 'SAAS_INVOICE_REQUIRED';` ; `RAISE EXCEPTION 'PAYMENT_REQUIRED_BEFORE_ACTIVATION';` ; `v_actor := public._saas_actor_profile_id();` ; `INSERT INTO public.audit_logs (domain, school_id, actor_user_id, action_code, entity_type, entity_id, metadata)` ; `v_actor,`.
- Mutation SQL repérée : oui.
- Évaluation : Vérifier identité dérivée du JWT, autorisation avant mutation, cohérence des identifiants tenant, atomicité et appels indirects. Propriétaire privilégié : RLS ne constitue pas une protection suffisante.  search_path local présent ; vérifier schémas modifiables et pg_temp.

```sql
CREATE OR REPLACE FUNCTION public.saas_transition_school_status(p_school_id uuid, p_next_status school_status, p_reason text DEFAULT NULL::text)
 RETURNS jsonb
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
DECLARE
  v_school RECORD;
  v_sub RECORD;
  v_plan RECORD;
  v_inv RECORD;
  v_agr RECORD;
  v_actor UUID;
  v_mode TEXT;
BEGIN
  IF NOT public.is_platform_admin() THEN
    RAISE EXCEPTION 'FORBIDDEN_PLATFORM_ADMIN_REQUIRED';
  END IF;

  SELECT * INTO v_school FROM public.schools WHERE id = p_school_id FOR UPDATE;
  IF NOT FOUND THEN
    RAISE EXCEPTION 'SCHOOL_NOT_FOUND';
  END IF;

  IF v_school.status = 'archived' THEN
    RAISE EXCEPTION 'SCHOOL_ARCHIVED_IMMUTABLE';
  END IF;

  IF p_next_status IN ('active', 'trial') THEN
    SELECT * INTO v_sub
      FROM public.saas_subscriptions
     WHERE school_id = p_school_id AND status <> 'cancelled'
     ORDER BY created_at DESC LIMIT 1;

    IF NOT FOUND THEN
      RAISE EXCEPTION 'SUBSCRIPTION_REQUIRED';
    END IF;
    IF v_sub.starts_on > CURRENT_DATE OR v_sub.ends_on < CURRENT_DATE OR v_sub.ends_on <= v_sub.starts_on THEN
      RAISE EXCEPTION 'SUBSCRIPTION_DATES_INVALID_OR_EXPIRED';
    END IF;

    IF v_sub.agreement_id IS NOT NULL THEN
      SELECT * INTO v_agr FROM public.saas_commercial_agreements WHERE id = v_sub.agreement_id;
      IF NOT FOUND OR v_agr.status <> 'validated' THEN
        RAISE EXCEPTION 'AGREEMENT_NOT_VALIDATED';
      END IF;
      IF NOT ((ARRAY['M01','M02']::TEXT[] || v_agr.included_modules || v_agr.optional_modules) @> COALESCE(v_school.enabled_modules, ARRAY[]::TEXT[])) THEN
        RAISE EXCEPTION 'SCHOOL_MODULES_EXCEED_AGREEMENT';
      END IF;
    END IF;

    SELECT * INTO v_plan FROM public.saas_plans WHERE id = v_sub.plan_id;
    SELECT * INTO v_inv
      FROM public.saas_invoices
     WHERE subscription_id = v_sub.id
     ORDER BY created_at DESC LIMIT 1;

    IF NOT FOUND THEN
      RAISE EXCEPTION 'SAAS_INVOICE_REQUIRED';
    END IF;

    IF v_plan.is_trial_plan = TRUE AND v_inv.amount_cents = 0 THEN
      v_mode := 'trial';
    ELSIF v_inv.status = 'paid' AND v_inv.paid_cents >= v_inv.amount_cents THEN
      v_mode := 'paid';
    ELSE
      RAISE EXCEPTION 'PAYMENT_REQUIRED_BEFORE_ACTIVATION';
    END IF;

    UPDATE public.saas_subscriptions
       SET status = CASE WHEN v_mode = 'trial' THEN 'trial'::public.subscription_status ELSE 'active'::public.subscription_status END
     WHERE id = v_sub.id;
  ELSIF p_next_status = 'suspended' THEN
    v_mode := 'suspended';
  ELSE
    v_mode := p_next_status::text;
  END IF;

  UPDATE public.schools
     SET status = p_next_status,
         is_active = (p_next_status IN ('active', 'trial'))
   WHERE id = p_school_id;

  v_actor := public._saas_actor_profile_id();
  INSERT INTO public.audit_logs (domain, school_id, actor_user_id, action_code, entity_type, entity_id, metadata)
  VALUES (
    'saas',
    p_school_id,
    v_actor,
    CASE WHEN p_next_status = 'suspended' THEN 'SAAS_SCHOOL_SUSPENDED' ELSE 'SAAS_SCHOOL_STATUS_UPDATED' END,
    'school',
    p_school_id::text,
    jsonb_build_object(
      'from_status', v_school.status,
      'to_status', p_next_status,
      'activation_mode', v_mode,
      'reason', p_reason,
      'result', 'success'
    )
  );

  RETURN jsonb_build_object('school_id', p_school_id, 'status', p_next_status, 'mode', v_mode);
END;
$function$

```

#### Fonction sensible 28 — saas_update_school_modules(p_school_id uuid, p_modules text[])

- OID : 23032 ; propriétaire : postgres ; BYPASSRLS : true ; superuser : false.
- EXECUTE effectif : anon=false, authenticated=true, service_role=true.
- Configuration : `["search_path=\"\""]`.
- Contrôles repérés (indices textuels, pas preuve de dominance) : `IF auth.uid() IS NULL OR NOT public.is_platform_admin() THEN RAISE EXCEPTION 'FORBIDDEN_PLATFORM_ADMIN_REQUIRED'; END IF;` ; `IF NOT FOUND THEN RAISE EXCEPTION 'SCHOOL_NOT_FOUND'; END IF;` ; `IF v_school.status='archived' THEN RAISE EXCEPTION 'SCHOOL_ARCHIVED'; END IF;` ; `IF v_allowed IS NULL THEN RAISE EXCEPTION 'VALIDATED_AGREEMENT_REQUIRED'; END IF;` ; `IF NOT (v_allowed @> v_modules) THEN RAISE EXCEPTION 'MODULES_OUTSIDE_AGREEMENT'; END IF;` ; `INSERT INTO public.audit_logs(domain,school_id,actor_user_id,action_code,entity_type,entity_id,metadata)` ; `VALUES ('saas',p_school_id,public._saas_actor_profile_id(),'SAAS_SCHOOL_MODULES_UPDATED','school',p_school_id::text,jsonb_build_object('enabled_modules',v_modules));`.
- Mutation SQL repérée : oui.
- Évaluation : Vérifier identité dérivée du JWT, autorisation avant mutation, cohérence des identifiants tenant, atomicité et appels indirects. Propriétaire privilégié : RLS ne constitue pas une protection suffisante.  search_path local présent ; vérifier schémas modifiables et pg_temp.

```sql
CREATE OR REPLACE FUNCTION public.saas_update_school_modules(p_school_id uuid, p_modules text[])
 RETURNS void
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO ''
AS $function$
DECLARE v_school public.schools%ROWTYPE; v_allowed text[]; v_modules text[];
BEGIN
  IF auth.uid() IS NULL OR NOT public.is_platform_admin() THEN RAISE EXCEPTION 'FORBIDDEN_PLATFORM_ADMIN_REQUIRED'; END IF;
  SELECT * INTO v_school FROM public.schools WHERE id=p_school_id FOR UPDATE;
  IF NOT FOUND THEN RAISE EXCEPTION 'SCHOOL_NOT_FOUND'; END IF;
  IF v_school.status='archived' THEN RAISE EXCEPTION 'SCHOOL_ARCHIVED'; END IF;
  SELECT ARRAY['M01','M02']::text[] || a.included_modules || a.optional_modules INTO v_allowed
    FROM public.saas_subscriptions s JOIN public.saas_commercial_agreements a ON a.id=s.agreement_id
    WHERE s.school_id=p_school_id AND a.school_id=p_school_id AND a.status='validated' AND s.status<>'cancelled'
    ORDER BY s.created_at DESC LIMIT 1;
  IF v_allowed IS NULL THEN RAISE EXCEPTION 'VALIDATED_AGREEMENT_REQUIRED'; END IF;
  SELECT ARRAY(SELECT DISTINCT m FROM unnest(ARRAY['M01','M02']::text[] || coalesce(p_modules,ARRAY[]::text[])) AS t(m) ORDER BY m) INTO v_modules;
  IF NOT (v_allowed @> v_modules) THEN RAISE EXCEPTION 'MODULES_OUTSIDE_AGREEMENT'; END IF;
  UPDATE public.schools SET enabled_modules=v_modules WHERE id=p_school_id;
  INSERT INTO public.audit_logs(domain,school_id,actor_user_id,action_code,entity_type,entity_id,metadata)
  VALUES ('saas',p_school_id,public._saas_actor_profile_id(),'SAAS_SCHOOL_MODULES_UPDATED','school',p_school_id::text,jsonb_build_object('enabled_modules',v_modules));
END;
$function$

```

#### Fonction sensible 29 — sms_cancel_school_invoice(p_school_id uuid, p_year_id uuid, p_invoice_id uuid, p_reason text)

- OID : 23310 ; propriétaire : postgres ; BYPASSRLS : true ; superuser : false.
- EXECUTE effectif : anon=false, authenticated=true, service_role=true.
- Configuration : `["search_path=\"\""]`.
- Contrôles repérés (indices textuels, pas preuve de dominance) : `IF auth.uid() IS NULL` ; `OR NOT public.v4_has_role(p_school_id, ARRAY['owner','director','finance','school_admin'])` ; `RAISE EXCEPTION 'Cancel access denied' USING ERRCODE = '42501';` ; `RAISE EXCEPTION 'Cancel reason required' USING ERRCODE = '22023';` ; `IF NOT FOUND THEN RAISE EXCEPTION 'Invoice unavailable' USING ERRCODE = 'P0002'; END IF;` ; `RAISE EXCEPTION 'INVOICE_HAS_PAYMENTS' USING ERRCODE = '22023';` ; `INSERT INTO public.audit_logs (actor_user_id, school_id, action_code, entity_type, entity_id, metadata)` ; `VALUES (auth.uid(), p_school_id, 'SCHOOL_INVOICE_CANCELLED', 'school_invoices', inv.id,`.
- Mutation SQL repérée : oui.
- Évaluation : Vérifier identité dérivée du JWT, autorisation avant mutation, cohérence des identifiants tenant, atomicité et appels indirects. Propriétaire privilégié : RLS ne constitue pas une protection suffisante.  search_path local présent ; vérifier schémas modifiables et pg_temp.

```sql
CREATE OR REPLACE FUNCTION public.sms_cancel_school_invoice(p_school_id uuid, p_year_id uuid, p_invoice_id uuid, p_reason text)
 RETURNS uuid
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO ''
AS $function$
DECLARE
  inv public.school_invoices%rowtype;
BEGIN
  IF auth.uid() IS NULL
     OR NOT public.v4_has_role(p_school_id, ARRAY['owner','director','finance','school_admin'])
     OR NOT public.v4_module_enabled(p_school_id, 'M05') THEN
    RAISE EXCEPTION 'Cancel access denied' USING ERRCODE = '42501';
  END IF;
  IF p_reason IS NULL OR length(btrim(p_reason)) = 0 THEN
    RAISE EXCEPTION 'Cancel reason required' USING ERRCODE = '22023';
  END IF;

  SELECT * INTO inv FROM public.school_invoices
   WHERE id = p_invoice_id AND school_id = p_school_id AND academic_year_id = p_year_id FOR UPDATE;
  IF NOT FOUND THEN RAISE EXCEPTION 'Invoice unavailable' USING ERRCODE = 'P0002'; END IF;
  IF inv.status = 'cancelled' THEN RETURN inv.id; END IF;
  IF inv.paid_cents > 0 THEN
    RAISE EXCEPTION 'INVOICE_HAS_PAYMENTS' USING ERRCODE = '22023';
  END IF;

  UPDATE public.school_invoices SET status = 'cancelled' WHERE id = inv.id;

  INSERT INTO public.audit_logs (actor_user_id, school_id, action_code, entity_type, entity_id, metadata)
  VALUES (auth.uid(), p_school_id, 'SCHOOL_INVOICE_CANCELLED', 'school_invoices', inv.id,
          jsonb_build_object('invoice_number', inv.invoice_number, 'reason', p_reason));

  RETURN inv.id;
END;
$function$

```

#### Fonction sensible 30 — sms_close_school_cash_register(p_school_id uuid, p_register_id uuid, p_closing_balance_cents integer)

- OID : 23137 ; propriétaire : postgres ; BYPASSRLS : true ; superuser : false.
- EXECUTE effectif : anon=false, authenticated=true, service_role=true.
- Configuration : `["search_path=\"\""]`.
- Contrôles repérés (indices textuels, pas preuve de dominance) : `if auth.uid() is null` ; `or not public.v4_has_role(p_school_id, array['owner','director','finance','school_admin'])` ; `raise exception 'Cash register access denied' using errcode = '42501';` ; `raise exception 'Invalid closing balance' using errcode = '22023';` ; `set closed_by = auth.uid(),` ; `raise exception 'Register not open or not found' using errcode = 'P0002';`.
- Mutation SQL repérée : oui.
- Évaluation : Vérifier identité dérivée du JWT, autorisation avant mutation, cohérence des identifiants tenant, atomicité et appels indirects. Propriétaire privilégié : RLS ne constitue pas une protection suffisante.  search_path local présent ; vérifier schémas modifiables et pg_temp.

```sql
CREATE OR REPLACE FUNCTION public.sms_close_school_cash_register(p_school_id uuid, p_register_id uuid, p_closing_balance_cents integer)
 RETURNS uuid
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO ''
AS $function$
declare
  v_register_id uuid;
begin
  if auth.uid() is null
     or not public.v4_has_role(p_school_id, array['owner','director','finance','school_admin'])
     or not public.v4_module_enabled(p_school_id, 'M05') then
    raise exception 'Cash register access denied' using errcode = '42501';
  end if;
  if p_closing_balance_cents is null or p_closing_balance_cents < 0 then
    raise exception 'Invalid closing balance' using errcode = '22023';
  end if;

  update public.school_cash_registers
     set closed_by = auth.uid(),
         closing_balance_cents = p_closing_balance_cents,
         closed_at = pg_catalog.now(),
         status = 'closed'
   where id = p_register_id
     and school_id = p_school_id
     and status = 'open'
  returning id into v_register_id;

  if v_register_id is null then
    raise exception 'Register not open or not found' using errcode = 'P0002';
  end if;
  return v_register_id;
end;
$function$

```

#### Fonction sensible 31 — sms_convert_admission(p_school uuid, p_year uuid, p_admission uuid, p_class uuid, p_student uuid)

- OID : 23110 ; propriétaire : postgres ; BYPASSRLS : true ; superuser : false.
- EXECUTE effectif : anon=false, authenticated=true, service_role=true.
- Configuration : `["search_path=\"\""]`.
- Contrôles repérés (indices textuels, pas preuve de dominance) : `if auth.uid() is null` ; `or not public.v4_has_role(p_school,array['owner','director','pedagogic_director','school_admin','secretary','admissions'])` ; `raise exception 'Admission access denied' using errcode='42501';` ; `if not found then raise exception 'Admission unavailable' using errcode='P0002'; end if;` ; `raise exception 'Conversion conflict' using errcode='23505';` ; `if a.stage<>'accepted' then raise exception 'Admission not accepted' using errcode='22023'; end if;` ; `raise exception 'Invalid class' using errcode='22023';` ; `raise exception 'Invalid year' using errcode='22023';` ; `if not found then raise exception 'Student unavailable' using errcode='P0002'; end if;` ; `if not found then raise exception 'Conversion denied' using errcode='42501'; end if;`.
- Mutation SQL repérée : oui.
- Évaluation : Vérifier identité dérivée du JWT, autorisation avant mutation, cohérence des identifiants tenant, atomicité et appels indirects. Propriétaire privilégié : RLS ne constitue pas une protection suffisante.  search_path local présent ; vérifier schémas modifiables et pg_temp.

```sql
CREATE OR REPLACE FUNCTION public.sms_convert_admission(p_school uuid, p_year uuid, p_admission uuid, p_class uuid, p_student uuid DEFAULT NULL::uuid)
 RETURNS uuid
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO ''
AS $function$
declare a public.admissions%rowtype; sid uuid; gid uuid; matric text;
begin
  if auth.uid() is null
     or not public.v4_has_role(p_school,array['owner','director','pedagogic_director','school_admin','secretary','admissions'])
     or not public.v4_module_enabled(p_school,'M02') then
    raise exception 'Admission access denied' using errcode='42501';
  end if;
  select * into a from public.admissions
   where id=p_admission and school_id=p_school and target_academic_year_id=p_year for update;
  if not found then raise exception 'Admission unavailable' using errcode='P0002'; end if;
  if a.stage='converted' then
    if a.converted_student_id is null
       or (p_student is not null and p_student<>a.converted_student_id)
       or not exists(select 1 from public.enrollments where school_id=p_school and student_id=a.converted_student_id and academic_year_id=p_year and class_id=p_class) then
      raise exception 'Conversion conflict' using errcode='23505';
    end if;
    return a.converted_student_id;
  end if;
  if a.stage<>'accepted' then raise exception 'Admission not accepted' using errcode='22023'; end if;
  if not exists(select 1 from public.classes where id=p_class and school_id=p_school and academic_year_id=p_year) then
    raise exception 'Invalid class' using errcode='22023';
  end if;
  if not exists(select 1 from public.academic_years where id=p_year and school_id=p_school) then
    raise exception 'Invalid year' using errcode='22023';
  end if;
  if p_student is null then
    matric:='STU-'||replace(pg_catalog.gen_random_uuid()::text,'-','');
    insert into public.students(school_id,matricule,student_number,first_name,last_name)
    values(p_school,matric,matric,a.candidate_first_name,a.candidate_last_name) returning id into sid;
  else
    select id into sid from public.students where id=p_student and school_id=p_school for update;
    if not found then raise exception 'Student unavailable' using errcode='P0002'; end if;
  end if;
  insert into public.enrollments(school_id,student_id,academic_year_id,class_id,status)
  values(p_school,sid,p_year,p_class,'enrolled');
  insert into public.guardians(school_id,full_name,phone,email)
  values(p_school,a.guardian_name,a.guardian_phone,a.guardian_email) returning id into gid;
  insert into public.student_guardians(school_id,student_id,guardian_id,is_primary)
  values(p_school,sid,gid,true);
  update public.admissions set stage='converted',converted_student_id=sid,updated_at=now()
   where id=a.id and school_id=p_school and stage='accepted';
  if not found then raise exception 'Conversion denied' using errcode='42501'; end if;
  return sid;
end;
$function$

```

#### Fonction sensible 32 — sms_create_school_credit_note(p_school_id uuid, p_year_id uuid, p_origin_invoice_id uuid, p_amount_cents integer, p_reason text)

- OID : 23409 ; propriétaire : postgres ; BYPASSRLS : true ; superuser : false.
- EXECUTE effectif : anon=false, authenticated=true, service_role=true.
- Configuration : `["search_path=\"\""]`.
- Contrôles repérés (indices textuels, pas preuve de dominance) : `if auth.uid() is null` ; `or not public.v4_has_role(p_school_id, array['owner','director','finance','school_admin'])` ; `raise exception 'Credit note access denied' using errcode = '42501';` ; `raise exception 'Invalid credit note amount' using errcode = '22023';` ; `raise exception 'Credit note reason required' using errcode = '22023';` ; `if not found then raise exception 'Invoice unavailable' using errcode = 'P0002'; end if;` ; `raise exception 'CANNOT_CREDIT_CANCELLED_INVOICE' using errcode = '22023';` ; `raise exception 'CANNOT_CREDIT_A_CREDIT_NOTE' using errcode = '22023';` ; `raise exception 'Academic year unavailable' using errcode = 'P0002';` ; `raise exception 'CREDIT_EXCEEDS_OUTSTANDING' using errcode = '22023';` ; `insert into public.audit_logs (actor_user_id, school_id, action_code, entity_type, entity_id, metadata)` ; `values (auth.uid(), p_school_id, 'SCHOOL_CREDIT_NOTE_CREATED', 'school_invoices', v_credit_id,`.
- Mutation SQL repérée : oui.
- Évaluation : Vérifier identité dérivée du JWT, autorisation avant mutation, cohérence des identifiants tenant, atomicité et appels indirects. Propriétaire privilégié : RLS ne constitue pas une protection suffisante.  search_path local présent ; vérifier schémas modifiables et pg_temp.

```sql
CREATE OR REPLACE FUNCTION public.sms_create_school_credit_note(p_school_id uuid, p_year_id uuid, p_origin_invoice_id uuid, p_amount_cents integer, p_reason text)
 RETURNS uuid
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO ''
AS $function$
declare
  inv public.school_invoices%rowtype;
  v_year_starts_on date;
  v_next bigint;
  v_cn_number text;
  v_credit_id uuid;
  v_new_total integer;
  v_new_status public.invoice_status;
begin
  if auth.uid() is null
     or not public.v4_has_role(p_school_id, array['owner','director','finance','school_admin'])
     or not public.v4_module_enabled(p_school_id, 'M05') then
    raise exception 'Credit note access denied' using errcode = '42501';
  end if;
  if p_amount_cents is null or p_amount_cents <= 0 then
    raise exception 'Invalid credit note amount' using errcode = '22023';
  end if;
  if p_reason is null or length(btrim(p_reason)) = 0 then
    raise exception 'Credit note reason required' using errcode = '22023';
  end if;

  select * into inv from public.school_invoices
   where id = p_origin_invoice_id and school_id = p_school_id and academic_year_id = p_year_id
   for update;
  if not found then raise exception 'Invoice unavailable' using errcode = 'P0002'; end if;
  if inv.status = 'cancelled' then
    raise exception 'CANNOT_CREDIT_CANCELLED_INVOICE' using errcode = '22023';
  end if;
  if inv.status = 'credit_note' then
    raise exception 'CANNOT_CREDIT_A_CREDIT_NOTE' using errcode = '22023';
  end if;

  select ay.starts_on into v_year_starts_on
    from public.academic_years ay
   where ay.id = p_year_id and ay.school_id = p_school_id;
  if v_year_starts_on is null then
    raise exception 'Academic year unavailable' using errcode = 'P0002';
  end if;

  if inv.total_cents - inv.paid_cents < p_amount_cents then
    raise exception 'CREDIT_EXCEEDS_OUTSTANDING' using errcode = '22023';
  end if;

  insert into public.school_credit_counters as c (school_id, last_number)
  values (p_school_id, 1)
  on conflict (school_id) do update
    set last_number = c.last_number + 1
  returning last_number into v_next;

  v_cn_number := 'CR-' || pg_catalog.to_char(v_year_starts_on, 'YYYY') || '-' || pg_catalog.lpad(v_next::text, 4, '0');

  v_new_total := inv.total_cents - p_amount_cents;
  v_new_status := case
    when inv.paid_cents >= v_new_total then 'paid'::public.invoice_status
    when inv.paid_cents > 0 then 'partial'::public.invoice_status
    else 'issued'::public.invoice_status
  end;

  update public.school_invoices
     set total_cents = v_new_total,
         status = v_new_status
   where id = inv.id;

  insert into public.school_invoices
    (school_id, academic_year_id, student_id, invoice_number, due_date,
     total_cents, paid_cents, status, origin_invoice_id, credit_note_number, reason)
  values
    (p_school_id, p_year_id, inv.student_id, v_cn_number, inv.due_date,
     p_amount_cents, 0, 'credit_note', inv.id, v_cn_number, btrim(p_reason))
  returning id into v_credit_id;

  insert into public.audit_logs (actor_user_id, school_id, action_code, entity_type, entity_id, metadata)
  values (auth.uid(), p_school_id, 'SCHOOL_CREDIT_NOTE_CREATED', 'school_invoices', v_credit_id,
          jsonb_build_object('credit_note_number', v_cn_number, 'origin_invoice', inv.invoice_number,
                             'amount_cents', p_amount_cents, 'reason', btrim(p_reason)));

  return v_credit_id;
end;
$function$

```

#### Fonction sensible 33 — sms_create_school_invoice(p_school_id uuid, p_student_id uuid, p_academic_year_id uuid, p_amount_cents integer, p_due_date date)

- OID : 23135 ; propriétaire : postgres ; BYPASSRLS : true ; superuser : false.
- EXECUTE effectif : anon=false, authenticated=true, service_role=true.
- Configuration : `["search_path=\"\""]`.
- Contrôles repérés (indices textuels, pas preuve de dominance) : `if auth.uid() is null` ; `or not public.v4_has_role(p_school_id, array['owner','director','finance','school_admin'])` ; `raise exception 'Invoice access denied' using errcode = '42501';` ; `raise exception 'Invalid invoice data' using errcode = '22023';` ; `raise exception 'Student does not belong to the school' using errcode = '22023';` ; `raise exception 'Academic year does not belong to the school' using errcode = '22023';`.
- Mutation SQL repérée : oui.
- Évaluation : Vérifier identité dérivée du JWT, autorisation avant mutation, cohérence des identifiants tenant, atomicité et appels indirects. Propriétaire privilégié : RLS ne constitue pas une protection suffisante.  search_path local présent ; vérifier schémas modifiables et pg_temp.

```sql
CREATE OR REPLACE FUNCTION public.sms_create_school_invoice(p_school_id uuid, p_student_id uuid, p_academic_year_id uuid, p_amount_cents integer, p_due_date date)
 RETURNS uuid
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO ''
AS $function$
declare
  v_existing_max bigint;
  v_next bigint;
  v_invoice_id uuid;
  v_invoice_number text;
begin
  if auth.uid() is null
     or not public.v4_has_role(p_school_id, array['owner','director','finance','school_admin'])
     or not public.v4_module_enabled(p_school_id, 'M05') then
    raise exception 'Invoice access denied' using errcode = '42501';
  end if;
  if p_school_id is null or p_student_id is null or p_academic_year_id is null
     or p_amount_cents is null or p_amount_cents <= 0 or p_due_date is null then
    raise exception 'Invalid invoice data' using errcode = '22023';
  end if;
  if not exists (
    select 1 from public.students s
     where s.id = p_student_id and s.school_id = p_school_id
  ) then
    raise exception 'Student does not belong to the school' using errcode = '22023';
  end if;
  if not exists (
    select 1 from public.academic_years ay
     where ay.id = p_academic_year_id and ay.school_id = p_school_id
  ) then
    raise exception 'Academic year does not belong to the school' using errcode = '22023';
  end if;

  select coalesce(max(substring(i.invoice_number from '([0-9]+)$')::bigint), 0)
    into v_existing_max
    from public.school_invoices i
   where i.school_id = p_school_id
     and i.invoice_number ~ '-[0-9]+$';

  insert into public.school_invoice_counters as c (school_id, last_number)
  values (p_school_id, v_existing_max + 1)
  on conflict (school_id) do update
     set last_number = greatest(c.last_number, v_existing_max) + 1
  returning last_number into v_next;

  v_invoice_number :=
    'INV-' || pg_catalog.upper(pg_catalog.substr(p_school_id::text, 1, 8))
    || '-' || pg_catalog.lpad(v_next::text, 6, '0');

  insert into public.school_invoices
    (school_id, academic_year_id, student_id, invoice_number, due_date, total_cents, paid_cents, status)
  values
    (p_school_id, p_academic_year_id, p_student_id, v_invoice_number, p_due_date, p_amount_cents, 0, 'issued')
  returning id into v_invoice_id;

  return v_invoice_id;
end;
$function$

```

#### Fonction sensible 34 — sms_create_school_invoice(p_school_id uuid, p_student_id uuid, p_academic_year_id uuid, p_amount_cents integer, p_due_date date, p_label text)

- OID : 23697 ; propriétaire : postgres ; BYPASSRLS : true ; superuser : false.
- EXECUTE effectif : anon=true, authenticated=true, service_role=true.
- Configuration : `["search_path=\"\""]`.
- Contrôles repérés (indices textuels, pas preuve de dominance) : `if auth.uid() is null` ; `or not public.v4_has_role(p_school_id, array['owner','director','finance','school_admin'])` ; `raise exception 'Invoice access denied' using errcode = '42501';` ; `raise exception 'Invalid invoice data' using errcode = '22023';` ; `raise exception 'Student does not belong to the school' using errcode = '22023';` ; `raise exception 'Academic year does not belong to the school' using errcode = '22023';` ; `raise exception 'Invalid invoice label' using errcode = '22023';`.
- Mutation SQL repérée : oui.
- Évaluation : P0/P1 candidat : EXECUTE anon, vérifier nécessité publique et refus des mutations non autorisées. Vérifier identité dérivée du JWT, autorisation avant mutation, cohérence des identifiants tenant, atomicité et appels indirects. Propriétaire privilégié : RLS ne constitue pas une protection suffisante.  search_path local présent ; vérifier schémas modifiables et pg_temp.

```sql
CREATE OR REPLACE FUNCTION public.sms_create_school_invoice(p_school_id uuid, p_student_id uuid, p_academic_year_id uuid, p_amount_cents integer, p_due_date date, p_label text DEFAULT NULL::text)
 RETURNS uuid
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO ''
AS $function$
declare
  v_existing_max bigint;
  v_next bigint;
  v_invoice_id uuid;
  v_invoice_number text;
  v_label text;
begin
  if auth.uid() is null
     or not public.v4_has_role(p_school_id, array['owner','director','finance','school_admin'])
     or not public.v4_module_enabled(p_school_id, 'M05') then
    raise exception 'Invoice access denied' using errcode = '42501';
  end if;
  if p_school_id is null or p_student_id is null or p_academic_year_id is null
     or p_amount_cents is null or p_amount_cents <= 0 or p_due_date is null then
    raise exception 'Invalid invoice data' using errcode = '22023';
  end if;
  if not exists (
    select 1 from public.students s
     where s.id = p_student_id and s.school_id = p_school_id
  ) then
    raise exception 'Student does not belong to the school' using errcode = '22023';
  end if;
  if not exists (
    select 1 from public.academic_years ay
     where ay.id = p_academic_year_id and ay.school_id = p_school_id
  ) then
    raise exception 'Academic year does not belong to the school' using errcode = '22023';
  end if;

  v_label := nullif(btrim(coalesce(p_label, '')), '');
  if v_label is not null and length(v_label) > 200 then
    raise exception 'Invalid invoice label' using errcode = '22023';
  end if;

  select coalesce(max(substring(i.invoice_number from '([0-9]+)$')::bigint), 0)
    into v_existing_max
    from public.school_invoices i
   where i.school_id = p_school_id
     and i.invoice_number ~ '-[0-9]+$';

  insert into public.school_invoice_counters as c (school_id, last_number)
  values (p_school_id, v_existing_max + 1)
  on conflict (school_id) do update
     set last_number = greatest(c.last_number, v_existing_max) + 1
  returning last_number into v_next;

  v_invoice_number :=
    'INV-' || pg_catalog.upper(pg_catalog.substr(p_school_id::text, 1, 8))
    || '-' || pg_catalog.lpad(v_next::text, 6, '0');

  insert into public.school_invoices
    (school_id, academic_year_id, student_id, invoice_number, due_date, total_cents, paid_cents, status, label)
  values
    (p_school_id, p_academic_year_id, p_student_id, v_invoice_number, p_due_date, p_amount_cents, 0, 'issued', v_label)
  returning id into v_invoice_id;

  return v_invoice_id;
end;
$function$

```

#### Fonction sensible 35 — sms_generate_schedule_invoices(p_school_id uuid, p_year_id uuid, p_student_id uuid, p_first_due_date date, p_interval_days integer)

- OID : 23417 ; propriétaire : postgres ; BYPASSRLS : true ; superuser : false.
- EXECUTE effectif : anon=false, authenticated=true, service_role=true.
- Configuration : `["search_path=\"\""]`.
- Contrôles repérés (indices textuels, pas preuve de dominance) : `if auth.uid() is null` ; `or not public.v4_has_role(p_school_id, array['owner','director','finance','school_admin'])` ; `raise exception 'Schedule invoicing access denied' using errcode = '42501';` ; `raise exception 'First due date required' using errcode = '22023';` ; `raise exception 'Student does not belong to the school' using errcode = '22023';` ; `raise exception 'Academic year does not belong to the school' using errcode = '22023';` ; `raise exception 'STUDENT_CLASS_OR_LEVEL_NOT_FOUND' using errcode = 'P0002';` ; `insert into public.audit_logs (actor_user_id, school_id, action_code, entity_type, entity_id, metadata)` ; `values (auth.uid(), p_school_id, 'SCHEDULE_INVOICES_GENERATED', 'students', p_student_id,`.
- Mutation SQL repérée : oui.
- Évaluation : Vérifier identité dérivée du JWT, autorisation avant mutation, cohérence des identifiants tenant, atomicité et appels indirects. Propriétaire privilégié : RLS ne constitue pas une protection suffisante.  search_path local présent ; vérifier schémas modifiables et pg_temp.

```sql
CREATE OR REPLACE FUNCTION public.sms_generate_schedule_invoices(p_school_id uuid, p_year_id uuid, p_student_id uuid, p_first_due_date date, p_interval_days integer DEFAULT 30)
 RETURNS integer
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO ''
AS $function$
declare
  v_level text;
  v_next bigint;
  v_created integer := 0;
  v_total integer;
  v_n integer;
  v_base integer;
  v_amount integer;
  v_due date;
  v_label text;
  v_invoice_number text;
  sched record;
  i integer;
begin
  if auth.uid() is null
     or not public.v4_has_role(p_school_id, array['owner','director','finance','school_admin'])
     or not public.v4_module_enabled(p_school_id, 'M05') then
    raise exception 'Schedule invoicing access denied' using errcode = '42501';
  end if;
  if p_first_due_date is null then
    raise exception 'First due date required' using errcode = '22023';
  end if;
  if p_interval_days is null or p_interval_days <= 0 then
    p_interval_days := 30;
  end if;

  if not exists (
    select 1 from public.students s
     where s.id = p_student_id and s.school_id = p_school_id
  ) then
    raise exception 'Student does not belong to the school' using errcode = '22023';
  end if;
  if not exists (
    select 1 from public.academic_years ay
     where ay.id = p_year_id and ay.school_id = p_school_id
  ) then
    raise exception 'Academic year does not belong to the school' using errcode = '22023';
  end if;

  select coalesce(c.level_name, c.level) into v_level
    from public.students s
    join public.classes c on c.id = s.class_id
   where s.id = p_student_id and s.school_id = p_school_id and c.academic_year_id = p_year_id
   limit 1;
  if v_level is null then
    raise exception 'STUDENT_CLASS_OR_LEVEL_NOT_FOUND' using errcode = 'P0002';
  end if;

  for sched in
    select * from public.school_fee_schedules
     where school_id = p_school_id
       and academic_year_id = p_year_id
       and level_name = v_level
     order by created_at
  loop
    v_total := sched.amount_cents;
    v_n := greatest(coalesce(sched.installments_count, 1), 1);
    v_base := v_total / v_n;

    for i in 1..v_n loop
      if exists (
        select 1 from public.school_invoices si
         where si.fee_schedule_id = sched.id
           and si.installment_no = i
      ) then
        continue;
      end if;

      v_amount := case when i = v_n then v_total - v_base * (v_n - 1) else v_base end;
      if v_amount <= 0 then
        continue;
      end if;
      v_due := p_first_due_date + (i - 1) * p_interval_days;
      v_label := sched.label || case when v_n > 1 then ' - echeance ' || i || '/' || v_n else '' end;

      insert into public.school_invoice_counters as c (school_id, last_number)
      values (p_school_id, 1)
      on conflict (school_id) do update
        set last_number = c.last_number + 1
      returning last_number into v_next;

      v_invoice_number :=
        'INV-' || pg_catalog.upper(pg_catalog.substr(p_school_id::text, 1, 8))
        || '-' || pg_catalog.lpad(v_next::text, 6, '0');

      insert into public.school_invoices
        (school_id, academic_year_id, student_id, invoice_number, due_date,
         total_cents, paid_cents, status, fee_schedule_id, installment_no, reason)
      values
        (p_school_id, p_year_id, p_student_id, v_invoice_number, v_due,
         v_amount, 0, 'issued', sched.id, i, v_label);

      v_created := v_created + 1;
    end loop;
  end loop;

  insert into public.audit_logs (actor_user_id, school_id, action_code, entity_type, entity_id, metadata)
  values (auth.uid(), p_school_id, 'SCHEDULE_INVOICES_GENERATED', 'students', p_student_id,
          jsonb_build_object('level', v_level, 'invoices_created', v_created,
                             'first_due_date', p_first_due_date, 'interval_days', p_interval_days));

  return v_created;
end;
$function$

```

#### Fonction sensible 36 — sms_guard_task_assignee_update()

- OID : 23292 ; propriétaire : postgres ; BYPASSRLS : true ; superuser : false.
- EXECUTE effectif : anon=false, authenticated=false, service_role=true.
- Configuration : `["search_path=\"\""]`.
- Contrôles repérés (indices textuels, pas preuve de dominance) : `AND NEW.assignee_user_id = auth.uid()` ; `public.is_platform_admin()` ; `OR public.v4_has_role(OLD.school_id, ARRAY['owner','director','school_admin','finance','pedagogic_director'])` ; `RAISE EXCEPTION 'TASK_ASSIGNEE_LIMITED_FIELDS' USING ERRCODE = '42501';`.
- Mutation SQL repérée : non (appels indirects possibles).
- Évaluation : Vérifier divulgation de données et portée des résultats. Propriétaire privilégié : RLS ne constitue pas une protection suffisante.  search_path local présent ; vérifier schémas modifiables et pg_temp.

```sql
CREATE OR REPLACE FUNCTION public.sms_guard_task_assignee_update()
 RETURNS trigger
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO ''
AS $function$
BEGIN
  IF TG_OP = 'UPDATE'
     AND NEW.assignee_user_id IS NOT DISTINCT FROM OLD.assignee_user_id
     AND NEW.assignee_user_id = auth.uid()
     AND NOT (
       public.is_platform_admin()
       OR public.v4_has_role(OLD.school_id, ARRAY['owner','director','school_admin','finance','pedagogic_director'])
     ) THEN
    IF NEW.title IS DISTINCT FROM OLD.title
       OR NEW.description IS DISTINCT FROM OLD.description
       OR NEW.priority IS DISTINCT FROM OLD.priority
       OR NEW.due_date IS DISTINCT FROM OLD.due_date
       OR NEW.due_at IS DISTINCT FROM OLD.due_at
       OR NEW.school_id IS DISTINCT FROM OLD.school_id THEN
      RAISE EXCEPTION 'TASK_ASSIGNEE_LIMITED_FIELDS' USING ERRCODE = '42501';
    END IF;
  END IF;
  RETURN NEW;
END;
$function$

```

#### Fonction sensible 37 — sms_mark_overdue_school_invoices(p_school_id uuid, p_year_id uuid)

- OID : 23320 ; propriétaire : postgres ; BYPASSRLS : true ; superuser : false.
- EXECUTE effectif : anon=false, authenticated=true, service_role=true.
- Configuration : `["search_path=\"\""]`.
- Contrôles repérés (indices textuels, pas preuve de dominance) : `IF auth.uid() IS NULL` ; `OR NOT public.v4_has_role(p_school_id, ARRAY['owner','director','finance','school_admin','secretary'])` ; `RAISE EXCEPTION 'Overdue access denied' USING ERRCODE = '42501';`.
- Mutation SQL repérée : oui.
- Évaluation : Vérifier identité dérivée du JWT, autorisation avant mutation, cohérence des identifiants tenant, atomicité et appels indirects. Propriétaire privilégié : RLS ne constitue pas une protection suffisante.  search_path local présent ; vérifier schémas modifiables et pg_temp.

```sql
CREATE OR REPLACE FUNCTION public.sms_mark_overdue_school_invoices(p_school_id uuid, p_year_id uuid)
 RETURNS integer
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO ''
AS $function$
DECLARE
  v_count integer := 0;
  v_row record;
BEGIN
  IF auth.uid() IS NULL
     OR NOT public.v4_has_role(p_school_id, ARRAY['owner','director','finance','school_admin','secretary'])
     OR NOT public.v4_module_enabled(p_school_id, 'M05') THEN
    RAISE EXCEPTION 'Overdue access denied' USING ERRCODE = '42501';
  END IF;

  UPDATE public.school_invoices
     SET status = 'overdue'
   WHERE school_id = p_school_id
     AND academic_year_id = p_year_id
     AND status IN ('issued','partial')
     AND due_date < CURRENT_DATE;
  GET DIAGNOSTICS v_count = ROW_COUNT;

  FOR v_row IN
    SELECT i.id AS invoice_id, i.student_id, i.invoice_number, i.total_cents - i.paid_cents AS remaining_cents
      FROM public.school_invoices i
     WHERE i.school_id = p_school_id
       AND i.academic_year_id = p_year_id
       AND i.status = 'overdue'
       AND NOT EXISTS (
         SELECT 1 FROM public.notifications_log nl
          WHERE nl.school_id = i.school_id
            AND nl.student_id = i.student_id
            AND nl.type = 'finance_due'
            AND nl.message LIKE '%(' || i.invoice_number || ')%'
       )
  LOOP
    INSERT INTO public.notifications_log (id, school_id, student_id, type, message)
    VALUES (gen_random_uuid(), p_school_id, v_row.student_id, 'finance_due',
            'Relance: facture ' || v_row.invoice_number || ' echue, solde ' || v_row.remaining_cents || ' centimes. (' || v_row.invoice_number || ')');
  END LOOP;

  RETURN v_count;
END;
$function$

```

#### Fonction sensible 38 — sms_notify_attendance_late()

- OID : 23112 ; propriétaire : postgres ; BYPASSRLS : true ; superuser : false.
- EXECUTE effectif : anon=false, authenticated=false, service_role=true.
- Configuration : `["search_path=\"\""]`.
- Contrôles repérés (indices textuels, pas preuve de dominance) : aucun motif reconnu ; vérifier appels indirects et contexte trigger.
- Mutation SQL repérée : oui.
- Évaluation : Vérifier identité dérivée du JWT, autorisation avant mutation, cohérence des identifiants tenant, atomicité et appels indirects. Propriétaire privilégié : RLS ne constitue pas une protection suffisante.  search_path local présent ; vérifier schémas modifiables et pg_temp.

```sql
CREATE OR REPLACE FUNCTION public.sms_notify_attendance_late()
 RETURNS trigger
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO ''
AS $function$
begin
 if new.status <> 'late' then return new; end if;
 if tg_op='UPDATE' then
 if old.status='late' then return new; end if;
 end if;
 insert into public.notifications_log(school_id,student_id,type,message)
 values(new.school_id,new.student_id,'absence_late','Retard enregistré le '||new.attendance_date::text||' ('||new.late_minutes::text||' min).');
 return new;
end;
$function$

```

#### Fonction sensible 39 — sms_open_school_cash_register(p_school_id uuid, p_opening_balance_cents integer)

- OID : 23136 ; propriétaire : postgres ; BYPASSRLS : true ; superuser : false.
- EXECUTE effectif : anon=false, authenticated=true, service_role=true.
- Configuration : `["search_path=\"\""]`.
- Contrôles repérés (indices textuels, pas preuve de dominance) : `if auth.uid() is null` ; `or not public.v4_has_role(p_school_id, array['owner','director','finance','school_admin'])` ; `raise exception 'Cash register access denied' using errcode = '42501';` ; `raise exception 'Invalid opening balance' using errcode = '22023';` ; `raise exception 'Register already open' using errcode = '23505';` ; `values (p_school_id, auth.uid(), p_opening_balance_cents, 'open')`.
- Mutation SQL repérée : oui.
- Évaluation : Vérifier identité dérivée du JWT, autorisation avant mutation, cohérence des identifiants tenant, atomicité et appels indirects. Propriétaire privilégié : RLS ne constitue pas une protection suffisante.  search_path local présent ; vérifier schémas modifiables et pg_temp.

```sql
CREATE OR REPLACE FUNCTION public.sms_open_school_cash_register(p_school_id uuid, p_opening_balance_cents integer)
 RETURNS uuid
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO ''
AS $function$
declare
  v_register_id uuid;
begin
  if auth.uid() is null
     or not public.v4_has_role(p_school_id, array['owner','director','finance','school_admin'])
     or not public.v4_module_enabled(p_school_id, 'M05') then
    raise exception 'Cash register access denied' using errcode = '42501';
  end if;
  if p_opening_balance_cents is null or p_opening_balance_cents < 0 then
    raise exception 'Invalid opening balance' using errcode = '22023';
  end if;
  if exists (
    select 1 from public.school_cash_registers
     where school_id = p_school_id and status = 'open'
  ) then
    raise exception 'Register already open' using errcode = '23505';
  end if;
  insert into public.school_cash_registers (school_id, opened_by, opening_balance_cents, status)
  values (p_school_id, auth.uid(), p_opening_balance_cents, 'open')
  returning id into v_register_id;
  return v_register_id;
end;
$function$

```

#### Fonction sensible 40 — sms_record_school_payment(p_school_id uuid, p_year_id uuid, p_invoice_id uuid, p_amount integer, p_method payment_method, p_reference text, p_key text)

- OID : 23109 ; propriétaire : postgres ; BYPASSRLS : true ; superuser : false.
- EXECUTE effectif : anon=false, authenticated=true, service_role=true.
- Configuration : `["search_path=\"\""]`.
- Contrôles repérés (indices textuels, pas preuve de dominance) : `if auth.uid() is null` ; `or not public.v4_has_role(p_school_id, array['owner','director','finance','school_admin'])` ; `raise exception 'Payment access denied' using errcode = '42501';` ; `raise exception 'Invalid payment' using errcode = '22023';` ; `if not found then raise exception 'Invoice unavailable' using errcode = 'P0002'; end if;` ; `raise exception 'Idempotency conflict' using errcode = '23505';` ; `raise exception 'Invoice cancelled' using errcode = '22023';` ; `raise exception 'Overpayment rejected' using errcode = '22023';` ; `(p_school_id, p_invoice_id, p_amount, p_method, p_reference, p_key, 'recorded', auth.uid())` ; `if not found then raise exception 'Invoice update denied' using errcode = '42501'; end if;`.
- Mutation SQL repérée : oui.
- Évaluation : Vérifier identité dérivée du JWT, autorisation avant mutation, cohérence des identifiants tenant, atomicité et appels indirects. Propriétaire privilégié : RLS ne constitue pas une protection suffisante.  search_path local présent ; vérifier schémas modifiables et pg_temp.

```sql
CREATE OR REPLACE FUNCTION public.sms_record_school_payment(p_school_id uuid, p_year_id uuid, p_invoice_id uuid, p_amount integer, p_method payment_method, p_reference text, p_key text)
 RETURNS uuid
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO ''
AS $function$
declare
  inv public.school_invoices%rowtype;
  existing public.school_payments%rowtype;
  payment_id uuid;
begin
  if auth.uid() is null
     or not public.v4_has_role(p_school_id, array['owner','director','finance','school_admin'])
     or not public.v4_module_enabled(p_school_id, 'M05') then
    raise exception 'Payment access denied' using errcode = '42501';
  end if;

  if p_amount is null or p_amount <= 0
     or p_method is null
     or p_key is null
     or pg_catalog.length(pg_catalog.btrim(p_key)) = 0
     or pg_catalog.length(p_key) > 200 then
    raise exception 'Invalid payment' using errcode = '22023';
  end if;

  perform pg_catalog.pg_advisory_xact_lock(
    pg_catalog.hashtextextended(p_school_id::text || ':' || p_key, 0)
  );

  select * into inv
    from public.school_invoices
   where id = p_invoice_id
     and school_id = p_school_id
     and academic_year_id = p_year_id
   for update;
  if not found then raise exception 'Invoice unavailable' using errcode = 'P0002'; end if;

  select * into existing
    from public.school_payments
   where school_id = p_school_id
     and idempotency_key = p_key;
  if found then
    if existing.invoice_id is distinct from p_invoice_id
       or existing.amount_cents is distinct from p_amount
       or existing.method is distinct from p_method
       or existing.reference is distinct from p_reference
       or existing.status <> 'recorded' then
      raise exception 'Idempotency conflict' using errcode = '23505';
    end if;
    return existing.id;
  end if;

  if inv.status = 'cancelled' then
    raise exception 'Invoice cancelled' using errcode = '22023';
  end if;
  if inv.status not in ('issued','partial')
     or p_amount > inv.total_cents - inv.paid_cents then
    raise exception 'Overpayment rejected' using errcode = '22023';
  end if;

  insert into public.school_payments
    (school_id, invoice_id, amount_cents, method, reference, idempotency_key, status, recorded_by)
  values
    (p_school_id, p_invoice_id, p_amount, p_method, p_reference, p_key, 'recorded', auth.uid())
  returning id into payment_id;

  update public.school_invoices
     set paid_cents = inv.paid_cents + p_amount,
         status = case
           when inv.paid_cents + p_amount = inv.total_cents then 'paid'::public.invoice_status
           else 'partial'::public.invoice_status
         end
   where id = inv.id and school_id = p_school_id;
  if not found then raise exception 'Invoice update denied' using errcode = '42501'; end if;

  return payment_id;
end;
$function$

```

#### Fonction sensible 41 — sms_reverse_school_payment(p_school_id uuid, p_year_id uuid, p_payment_id uuid, p_reason text)

- OID : 23309 ; propriétaire : postgres ; BYPASSRLS : true ; superuser : false.
- EXECUTE effectif : anon=false, authenticated=true, service_role=true.
- Configuration : `["search_path=\"\""]`.
- Contrôles repérés (indices textuels, pas preuve de dominance) : `IF auth.uid() IS NULL` ; `OR NOT public.v4_has_role(p_school_id, ARRAY['owner','director','finance','school_admin'])` ; `RAISE EXCEPTION 'Reversal access denied' USING ERRCODE = '42501';` ; `RAISE EXCEPTION 'Reversal reason required' USING ERRCODE = '22023';` ; `IF NOT FOUND THEN RAISE EXCEPTION 'Payment unavailable' USING ERRCODE = 'P0002'; END IF;` ; `IF NOT FOUND THEN RAISE EXCEPTION 'Invoice unavailable' USING ERRCODE = 'P0002'; END IF;` ; `IF NOT FOUND THEN RAISE EXCEPTION 'Invoice update denied' USING ERRCODE = '42501'; END IF;` ; `INSERT INTO public.audit_logs (actor_user_id, school_id, action_code, entity_type, entity_id, metadata)` ; `VALUES (auth.uid(), p_school_id, 'SCHOOL_PAYMENT_REVERSED', 'school_payments', pay.id,`.
- Mutation SQL repérée : oui.
- Évaluation : Vérifier identité dérivée du JWT, autorisation avant mutation, cohérence des identifiants tenant, atomicité et appels indirects. Propriétaire privilégié : RLS ne constitue pas une protection suffisante.  search_path local présent ; vérifier schémas modifiables et pg_temp.

```sql
CREATE OR REPLACE FUNCTION public.sms_reverse_school_payment(p_school_id uuid, p_year_id uuid, p_payment_id uuid, p_reason text)
 RETURNS uuid
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO ''
AS $function$
DECLARE
  pay public.school_payments%rowtype;
  inv public.school_invoices%rowtype;
  new_status public.invoice_status;
BEGIN
  IF auth.uid() IS NULL
     OR NOT public.v4_has_role(p_school_id, ARRAY['owner','director','finance','school_admin'])
     OR NOT public.v4_module_enabled(p_school_id, 'M05') THEN
    RAISE EXCEPTION 'Reversal access denied' USING ERRCODE = '42501';
  END IF;
  IF p_reason IS NULL OR length(btrim(p_reason)) = 0 THEN
    RAISE EXCEPTION 'Reversal reason required' USING ERRCODE = '22023';
  END IF;

  SELECT * INTO pay FROM public.school_payments
   WHERE id = p_payment_id AND school_id = p_school_id FOR UPDATE;
  IF NOT FOUND THEN RAISE EXCEPTION 'Payment unavailable' USING ERRCODE = 'P0002'; END IF;
  IF pay.status = 'reversed' THEN RETURN pay.id; END IF;

  SELECT * INTO inv FROM public.school_invoices
   WHERE id = pay.invoice_id AND school_id = p_school_id AND academic_year_id = p_year_id FOR UPDATE;
  IF NOT FOUND THEN RAISE EXCEPTION 'Invoice unavailable' USING ERRCODE = 'P0002'; END IF;

  UPDATE public.school_payments
     SET status = 'reversed'
   WHERE id = pay.id;

  UPDATE public.school_invoices
     SET paid_cents = inv.paid_cents - pay.amount_cents,
         status = CASE
           WHEN inv.paid_cents - pay.amount_cents <= 0 THEN 'issued'::public.invoice_status
           ELSE 'partial'::public.invoice_status
         END
   WHERE id = inv.id;
  IF NOT FOUND THEN RAISE EXCEPTION 'Invoice update denied' USING ERRCODE = '42501'; END IF;

  INSERT INTO public.audit_logs (actor_user_id, school_id, action_code, entity_type, entity_id, metadata)
  VALUES (auth.uid(), p_school_id, 'SCHOOL_PAYMENT_REVERSED', 'school_payments', pay.id,
          jsonb_build_object('amount_cents', pay.amount_cents, 'invoice', inv.invoice_number, 'reason', p_reason));

  RETURN pay.id;
END;
$function$

```

#### Fonction sensible 42 — sms_review_attendance_justification(p_school uuid, p_year uuid, p_id uuid, p_status text)

- OID : 23111 ; propriétaire : postgres ; BYPASSRLS : true ; superuser : false.
- EXECUTE effectif : anon=false, authenticated=true, service_role=true.
- Configuration : `["search_path=\"\""]`.
- Contrôles repérés (indices textuels, pas preuve de dominance) : `if auth.uid() is null` ; `raise exception 'Justification review access denied' using errcode='42501';` ; `raise exception 'Invalid decision' using errcode='22023';` ; `if not found or j.status<>'pending' then raise exception 'Justification unavailable' using errcode='P0002'; end if;` ; `if not found or a.status<>'absent' then raise exception 'Absence unavailable' using errcode='P0002'; end if;` ; `update public.attendance_justifications set status=p_status,reviewed_by=auth.uid(),reviewed_at=now()` ; `if not found then raise exception 'Review denied' using errcode='42501'; end if;` ; `if not found then raise exception 'Attendance update denied' using errcode='42501'; end if;`.
- Mutation SQL repérée : oui.
- Évaluation : Vérifier identité dérivée du JWT, autorisation avant mutation, cohérence des identifiants tenant, atomicité et appels indirects. Propriétaire privilégié : RLS ne constitue pas une protection suffisante.  search_path local présent ; vérifier schémas modifiables et pg_temp.

```sql
CREATE OR REPLACE FUNCTION public.sms_review_attendance_justification(p_school uuid, p_year uuid, p_id uuid, p_status text)
 RETURNS uuid
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO ''
AS $function$
declare j public.attendance_justifications%rowtype; a public.attendance_records%rowtype;
begin
 if auth.uid() is null
    or not coalesce(public.v4_has_responsibility(p_school,'attendance.justification.review'),false)
    or not public.v4_module_enabled(p_school,'M04') then
  raise exception 'Justification review access denied' using errcode='42501';
 end if;
 if p_status is null or p_status not in ('accepted','rejected') then
  raise exception 'Invalid decision' using errcode='22023';
 end if;
 select * into j from public.attendance_justifications where id=p_id and school_id=p_school for update;
 if not found or j.status<>'pending' then raise exception 'Justification unavailable' using errcode='P0002'; end if;
 select * into a from public.attendance_records where id=j.attendance_record_id and school_id=p_school and academic_year_id=p_year for update;
 if not found or a.status<>'absent' then raise exception 'Absence unavailable' using errcode='P0002'; end if;
 update public.attendance_justifications set status=p_status,reviewed_by=auth.uid(),reviewed_at=now()
  where id=j.id and school_id=p_school and status='pending';
 if not found then raise exception 'Review denied' using errcode='42501'; end if;
 if p_status='accepted' then
  update public.attendance_records set status='excused',late_minutes=0 where id=a.id and school_id=p_school and status='absent';
  if not found then raise exception 'Attendance update denied' using errcode='42501'; end if;
 end if;
 return j.id;
end;
$function$

```

#### Fonction sensible 43 — tg_guard_school_activation()

- OID : 23006 ; propriétaire : postgres ; BYPASSRLS : true ; superuser : false.
- EXECUTE effectif : anon=false, authenticated=true, service_role=true.
- Configuration : `["search_path=public"]`.
- Contrôles repérés (indices textuels, pas preuve de dominance) : `RAISE EXCEPTION 'SCHOOL_MUST_BE_CREATED_INACTIVE';` ; `RAISE EXCEPTION 'SCHOOL_ACTIVATION_REQUIRES_VALID_SUBSCRIPTION';` ; `RAISE EXCEPTION 'SCHOOL_ACTIVATION_REQUIRES_VALIDATED_AGREEMENT';` ; `IF NOT FOUND THEN RAISE EXCEPTION 'SAAS_PLAN_NOT_FOUND'; END IF;` ; `RAISE EXCEPTION 'PAID_ACTIVATION_REQUIRES_AGREEMENT';` ; `RAISE EXCEPTION 'SCHOOL_STATUS_PLAN_MISMATCH';` ; `RAISE EXCEPTION 'SCHOOL_AGREEMENT_MISMATCH';` ; `RAISE EXCEPTION 'SCHOOL_ACTIVATION_REQUIRES_INVOICE';` ; `RAISE EXCEPTION 'SCHOOL_ACTIVATION_REQUIRES_PAYMENT_OR_VALID_TRIAL';`.
- Mutation SQL repérée : non (appels indirects possibles).
- Évaluation : Vérifier divulgation de données et portée des résultats. Propriétaire privilégié : RLS ne constitue pas une protection suffisante.  search_path local présent ; vérifier schémas modifiables et pg_temp.

```sql
CREATE OR REPLACE FUNCTION public.tg_guard_school_activation()
 RETURNS trigger
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
DECLARE
  v_sub RECORD;
  v_inv RECORD;
  v_plan RECORD;
  v_agr RECORD;
BEGIN
  IF TG_OP = 'INSERT' THEN
    IF NEW.status IN ('active', 'trial') OR NEW.is_active IS TRUE THEN
      RAISE EXCEPTION 'SCHOOL_MUST_BE_CREATED_INACTIVE';
    END IF;
    NEW.is_active := FALSE;
    RETURN NEW;
  END IF;

  IF NEW.status IN ('active', 'trial')
     AND (OLD.status IS DISTINCT FROM NEW.status OR OLD.is_active IS DISTINCT FROM NEW.is_active OR OLD.enabled_modules IS DISTINCT FROM NEW.enabled_modules) THEN

    SELECT * INTO v_sub
      FROM public.saas_subscriptions
     WHERE school_id = NEW.id AND status <> 'cancelled'
     ORDER BY created_at DESC LIMIT 1;

    IF NOT FOUND OR v_sub.starts_on > CURRENT_DATE OR v_sub.ends_on < CURRENT_DATE OR v_sub.ends_on <= v_sub.starts_on THEN
      RAISE EXCEPTION 'SCHOOL_ACTIVATION_REQUIRES_VALID_SUBSCRIPTION';
    END IF;

    IF v_sub.agreement_id IS NOT NULL THEN
      SELECT * INTO v_agr FROM public.saas_commercial_agreements WHERE id = v_sub.agreement_id;
      IF NOT FOUND OR v_agr.status <> 'validated' THEN
        RAISE EXCEPTION 'SCHOOL_ACTIVATION_REQUIRES_VALIDATED_AGREEMENT';
      END IF;
    END IF;

    SELECT * INTO v_plan FROM public.saas_plans WHERE id = v_sub.plan_id;
    IF NOT FOUND THEN RAISE EXCEPTION 'SAAS_PLAN_NOT_FOUND'; END IF;
    IF NOT v_plan.is_trial_plan AND v_sub.agreement_id IS NULL THEN
      RAISE EXCEPTION 'PAID_ACTIVATION_REQUIRES_AGREEMENT';
    END IF;
    IF (NEW.status = 'trial') IS DISTINCT FROM v_plan.is_trial_plan THEN
      RAISE EXCEPTION 'SCHOOL_STATUS_PLAN_MISMATCH';
    END IF;
    IF v_sub.agreement_id IS NOT NULL THEN
      IF v_agr.school_id IS DISTINCT FROM NEW.id OR v_agr.plan_id IS DISTINCT FROM v_sub.plan_id OR NOT ((ARRAY['M01','M02']::TEXT[] || v_agr.included_modules || v_agr.optional_modules) @> NEW.enabled_modules) THEN
        RAISE EXCEPTION 'SCHOOL_AGREEMENT_MISMATCH';
      END IF;
    END IF;
    SELECT * INTO v_inv
      FROM public.saas_invoices
     WHERE subscription_id = v_sub.id
     ORDER BY created_at DESC LIMIT 1;

    IF NOT FOUND THEN
      RAISE EXCEPTION 'SCHOOL_ACTIVATION_REQUIRES_INVOICE';
    END IF;

    IF NOT (
      (v_inv.status = 'paid' AND v_inv.paid_cents >= v_inv.amount_cents)
      OR (v_plan.is_trial_plan = TRUE AND v_inv.amount_cents = 0 AND NEW.status = 'trial')
    ) THEN
      RAISE EXCEPTION 'SCHOOL_ACTIVATION_REQUIRES_PAYMENT_OR_VALID_TRIAL';
    END IF;
  END IF;

  NEW.is_active := (NEW.status IN ('active', 'trial'));
  RETURN NEW;
END;
$function$

```

#### Fonction sensible 44 — tg_seed_default_school_roles()

- OID : 23025 ; propriétaire : postgres ; BYPASSRLS : true ; superuser : false.
- EXECUTE effectif : anon=false, authenticated=true, service_role=true.
- Configuration : `["search_path=public"]`.
- Contrôles repérés (indices textuels, pas preuve de dominance) : aucun motif reconnu ; vérifier appels indirects et contexte trigger.
- Mutation SQL repérée : oui.
- Évaluation : Vérifier identité dérivée du JWT, autorisation avant mutation, cohérence des identifiants tenant, atomicité et appels indirects. Propriétaire privilégié : RLS ne constitue pas une protection suffisante.  search_path local présent ; vérifier schémas modifiables et pg_temp.

```sql
CREATE OR REPLACE FUNCTION public.tg_seed_default_school_roles()
 RETURNS trigger
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
begin
  insert into public.school_roles (school_id, code, origin, route, label, is_sensitive)
  values
    (new.id, 'owner', 'system', '/school/dashboard', 'Propriétaire / Fondateur', true),
    (new.id, 'director', 'system', '/school/dashboard', 'Directeur Général', true),
    (new.id, 'pedagogic_director', 'system', '/school/academics', 'Directeur Pédagogique', false),
    (new.id, 'school_admin', 'system', '/school/workspace', 'Administration & Secrétariat', false),
    (new.id, 'finance', 'system', '/school/finance', 'Direction Financière / Économat', true),
    (new.id, 'teacher', 'system', '/portal/teacher', 'Enseignant', false),
    (new.id, 'parent', 'system', '/portal/parent', 'Parent / Tuteur', false),
    (new.id, 'student', 'system', '/portal/student', 'Élève', false),
    (new.id, 'staff', 'system', '/school/workspace', 'Personnel administratif', false),
    (new.id, 'secretary', 'system', '/school/workspace', 'Secrétariat', false)
  on conflict (school_id, code) do nothing;

  return new;
end;
$function$

```

#### Fonction sensible 45 — tg_seed_school_owner_role()

- OID : 23023 ; propriétaire : postgres ; BYPASSRLS : true ; superuser : false.
- EXECUTE effectif : anon=false, authenticated=false, service_role=true.
- Configuration : `["search_path=\"\""]`.
- Contrôles repérés (indices textuels, pas preuve de dominance) : aucun motif reconnu ; vérifier appels indirects et contexte trigger.
- Mutation SQL repérée : oui.
- Évaluation : Vérifier identité dérivée du JWT, autorisation avant mutation, cohérence des identifiants tenant, atomicité et appels indirects. Propriétaire privilégié : RLS ne constitue pas une protection suffisante.  search_path local présent ; vérifier schémas modifiables et pg_temp.

```sql
CREATE OR REPLACE FUNCTION public.tg_seed_school_owner_role()
 RETURNS trigger
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO ''
AS $function$
BEGIN
  INSERT INTO public.school_roles (school_id, code, origin, route, label, is_sensitive)
  VALUES (NEW.id, 'owner', 'system', '/school/dashboard', 'Propriétaire / Fondateur', TRUE)
  ON CONFLICT DO NOTHING;
  RETURN NEW;
END;
$function$

```

#### Fonction sensible 46 — v1_assign_teacher(p_school_id uuid, p_class_id uuid, p_subject_id uuid, p_teacher_id uuid, p_coefficient numeric)

- OID : 20771 ; propriétaire : postgres ; BYPASSRLS : true ; superuser : false.
- EXECUTE effectif : anon=false, authenticated=true, service_role=true.
- Configuration : `["search_path=\"\""]`.
- Contrôles repérés (indices textuels, pas preuve de dominance) : `declare actor uuid:=auth.uid(); output public.class_subjects;` ; `if actor is null then raise exception 'Authentication required' using errcode='28000'; end if;` ; `if not public.v4_has_role(p_school_id, array['director','school_admin']) then` ; `raise exception 'Teacher assignment forbidden' using errcode='42501';` ; `raise exception 'Invalid coefficient' using errcode='22023';` ; `then raise exception 'Class, subject or active teacher unavailable in school' using errcode='22023'; end if;`.
- Mutation SQL repérée : oui.
- Évaluation : Vérifier identité dérivée du JWT, autorisation avant mutation, cohérence des identifiants tenant, atomicité et appels indirects. Propriétaire privilégié : RLS ne constitue pas une protection suffisante.  search_path local présent ; vérifier schémas modifiables et pg_temp.

```sql
CREATE OR REPLACE FUNCTION public.v1_assign_teacher(p_school_id uuid, p_class_id uuid, p_subject_id uuid, p_teacher_id uuid, p_coefficient numeric DEFAULT 1)
 RETURNS class_subjects
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO ''
AS $function$
declare actor uuid:=auth.uid(); output public.class_subjects;
begin
 if actor is null then raise exception 'Authentication required' using errcode='28000'; end if;
 if not public.v4_has_role(p_school_id, array['director','school_admin']) then
   raise exception 'Teacher assignment forbidden' using errcode='42501';
 end if;
 if p_coefficient is null or p_coefficient<=0 or p_coefficient>100 then
   raise exception 'Invalid coefficient' using errcode='22023';
 end if;
 if not exists(select 1 from public.classes c where c.id=p_class_id and c.school_id=p_school_id)
 or not exists(select 1 from public.subjects s where s.id=p_subject_id and s.school_id=p_school_id)
 or not exists(select 1 from public.teachers t where t.id=p_teacher_id and t.school_id=p_school_id
    and t.user_id is not null and 'teacher' = any(public.v4_direct_roles(p_school_id, t.user_id)))
 then raise exception 'Class, subject or active teacher unavailable in school' using errcode='22023'; end if;
 insert into public.class_subjects(school_id,class_id,subject_id,teacher_id,coefficient)
 values(p_school_id,p_class_id,p_subject_id,p_teacher_id,p_coefficient)
 on conflict(class_id,subject_id) do update set
  teacher_id=excluded.teacher_id,coefficient=excluded.coefficient
 returning * into output;
 return output;
end
$function$

```

#### Fonction sensible 47 — v1_create_class(p_school_id uuid, p_name text, p_level text, p_year_id uuid, p_capacity integer)

- OID : 20772 ; propriétaire : postgres ; BYPASSRLS : true ; superuser : false.
- EXECUTE effectif : anon=false, authenticated=true, service_role=true.
- Configuration : `["search_path=\"\""]`.
- Contrôles repérés (indices textuels, pas preuve de dominance) : `declare actor uuid := auth.uid(); v_year public.academic_years; result public.classes;` ; `if actor is null then raise exception 'Authentication required' using errcode='28000'; end if;` ; `if not public.v4_has_role(p_school_id, array['school_admin','director'])` ; `then raise exception 'Class management denied' using errcode='42501'; end if;` ; `then raise exception 'Invalid class attributes' using errcode='22023'; end if;` ; `if not found then raise exception 'Unknown or closed academic year' using errcode='22023'; end if;` ; `then raise exception 'Class already exists for this school year' using errcode='23505'; end if;`.
- Mutation SQL repérée : oui.
- Évaluation : Vérifier identité dérivée du JWT, autorisation avant mutation, cohérence des identifiants tenant, atomicité et appels indirects. Propriétaire privilégié : RLS ne constitue pas une protection suffisante.  search_path local présent ; vérifier schémas modifiables et pg_temp.

```sql
CREATE OR REPLACE FUNCTION public.v1_create_class(p_school_id uuid, p_name text, p_level text, p_year_id uuid, p_capacity integer DEFAULT NULL::integer)
 RETURNS classes
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO ''
AS $function$
declare actor uuid := auth.uid(); v_year public.academic_years; result public.classes;
begin
 if actor is null then raise exception 'Authentication required' using errcode='28000'; end if;
 if not public.v4_has_role(p_school_id, array['school_admin','director'])
 then raise exception 'Class management denied' using errcode='42501'; end if;
 if p_name is null or btrim(p_name)='' or p_level is null or btrim(p_level)=''
 or p_capacity is not null and (p_capacity<1 or p_capacity>500)
 then raise exception 'Invalid class attributes' using errcode='22023'; end if;
 select * into v_year from public.academic_years
 where id=p_year_id and school_id=p_school_id and status in ('draft','active');
 if not found then raise exception 'Unknown or closed academic year' using errcode='22023'; end if;
 if exists(select 1 from public.classes c
 where c.school_id=p_school_id and c.name=p_name and c.academic_year=v_year.name)
 then raise exception 'Class already exists for this school year' using errcode='23505'; end if;
 insert into public.classes(school_id,name,level,academic_year,max_students)
 values(p_school_id,p_name,p_level,v_year.name,p_capacity) returning * into result;
 return result;
end
$function$

```

#### Fonction sensible 48 — v1_create_evaluation(p_school_id uuid, p_class_id uuid, p_subject_id uuid, p_title text, p_max_score numeric, p_type text, p_date date, p_coefficient numeric)

- OID : 20773 ; propriétaire : postgres ; BYPASSRLS : true ; superuser : false.
- EXECUTE effectif : anon=false, authenticated=true, service_role=true.
- Configuration : `["search_path=\"\""]`.
- Contrôles repérés (indices textuels, pas preuve de dominance) : `declare actor uuid:=auth.uid(); output public.evaluations;` ; `if actor is null then raise exception 'Authentication required' using errcode='28000'; end if;` ; `then raise exception 'Invalid evaluation' using errcode='22023'; end if;` ; `public.v4_has_role(p_school_id, array['director','school_admin'])` ; `and t.school_id=p_school_id and t.user_id=actor` ; `and 'teacher' = any(public.v4_direct_roles(p_school_id, actor)))` ; `)) then raise exception 'Not assigned to this class and subject' using errcode='42501'; end if;`.
- Mutation SQL repérée : oui.
- Évaluation : Vérifier identité dérivée du JWT, autorisation avant mutation, cohérence des identifiants tenant, atomicité et appels indirects. Propriétaire privilégié : RLS ne constitue pas une protection suffisante.  search_path local présent ; vérifier schémas modifiables et pg_temp.

```sql
CREATE OR REPLACE FUNCTION public.v1_create_evaluation(p_school_id uuid, p_class_id uuid, p_subject_id uuid, p_title text, p_max_score numeric, p_type text, p_date date DEFAULT CURRENT_DATE, p_coefficient numeric DEFAULT 1)
 RETURNS evaluations
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO ''
AS $function$
declare actor uuid:=auth.uid(); output public.evaluations;
begin
 if actor is null then raise exception 'Authentication required' using errcode='28000'; end if;
 if p_title is null or btrim(p_title)='' or p_max_score is null or p_max_score<=0
 or p_max_score>1000 or p_coefficient is null or p_coefficient<=0
 or p_type not in ('devoir','interro','examen')
 then raise exception 'Invalid evaluation' using errcode='22023'; end if;
 if not exists(select 1 from public.class_subjects cs where cs.school_id=p_school_id
 and cs.class_id=p_class_id and cs.subject_id=p_subject_id and (
   public.v4_has_role(p_school_id, array['director','school_admin'])
   or exists(select 1 from public.teachers t where t.id=cs.teacher_id
     and t.school_id=p_school_id and t.user_id=actor
     and 'teacher' = any(public.v4_direct_roles(p_school_id, actor)))
 )) then raise exception 'Not assigned to this class and subject' using errcode='42501'; end if;
 insert into public.evaluations(school_id,class_id,subject_id,title,max_score,coefficient,type,evaluation_date)
 values(p_school_id,p_class_id,p_subject_id,p_title,p_max_score,p_coefficient,p_type,p_date)
 returning * into output;
 return output;
end
$function$

```

#### Fonction sensible 49 — v1_create_invoice(p_school_id uuid, p_student_id uuid, p_title text, p_amount_due numeric, p_reference text, p_due_date date, p_fee_type_id uuid, p_note text)

- OID : 20774 ; propriétaire : postgres ; BYPASSRLS : true ; superuser : false.
- EXECUTE effectif : anon=false, authenticated=true, service_role=true.
- Configuration : `["search_path=\"\""]`.
- Contrôles repérés (indices textuels, pas preuve de dominance) : `declare actor uuid := auth.uid(); existing public.invoices; output public.invoices;` ; `if actor is null then raise exception 'Authentication required' using errcode='28000'; end if;` ; `if not public.v4_has_role(p_school_id, array['finance','school_admin','director'])` ; `then raise exception 'Invoice access denied' using errcode='42501'; end if;` ; `then raise exception 'Invalid invoice data' using errcode='22023'; end if;` ; `then raise exception 'Student does not belong to the school' using errcode='22023'; end if;` ; `then raise exception 'Fee type does not belong to the school' using errcode='22023'; end if;` ; `then raise exception 'Invoice reference reused with different data' using errcode='23505'; end if;`.
- Mutation SQL repérée : oui.
- Évaluation : Vérifier identité dérivée du JWT, autorisation avant mutation, cohérence des identifiants tenant, atomicité et appels indirects. Propriétaire privilégié : RLS ne constitue pas une protection suffisante.  search_path local présent ; vérifier schémas modifiables et pg_temp.

```sql
CREATE OR REPLACE FUNCTION public.v1_create_invoice(p_school_id uuid, p_student_id uuid, p_title text, p_amount_due numeric, p_reference text, p_due_date date DEFAULT NULL::date, p_fee_type_id uuid DEFAULT NULL::uuid, p_note text DEFAULT NULL::text)
 RETURNS invoices
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO ''
AS $function$
declare actor uuid := auth.uid(); existing public.invoices; output public.invoices;
begin
 if actor is null then raise exception 'Authentication required' using errcode='28000'; end if;
 if not public.v4_has_role(p_school_id, array['finance','school_admin','director'])
 then raise exception 'Invoice access denied' using errcode='42501'; end if;
 if p_title is null or btrim(p_title)='' or p_reference is null or btrim(p_reference)=''
    or p_amount_due is null or p_amount_due<=0 or p_amount_due>999999999
 then raise exception 'Invalid invoice data' using errcode='22023'; end if;
 if not exists(select 1 from public.students s where s.id=p_student_id and s.school_id=p_school_id)
 then raise exception 'Student does not belong to the school' using errcode='22023'; end if;
 if p_fee_type_id is not null and not exists (
  select 1 from public.fee_types f where f.id=p_fee_type_id and f.school_id=p_school_id)
 then raise exception 'Fee type does not belong to the school' using errcode='22023'; end if;
 perform pg_catalog.pg_advisory_xact_lock(pg_catalog.hashtextextended(p_school_id::text||':'||p_reference,0));
 select * into existing from public.invoices where school_id=p_school_id and reference=p_reference;
 if found then
   if existing.student_id <> p_student_id or existing.title <> p_title or existing.amount_due <> p_amount_due
    or existing.due_date is distinct from p_due_date
    or existing.fee_type_id is distinct from p_fee_type_id
   then raise exception 'Invoice reference reused with different data' using errcode='23505'; end if;
   return existing;
 end if;
 insert into public.invoices(school_id,student_id,fee_type_id,title,amount_due,amount_paid,due_date,status,note,reference)
 values(p_school_id,p_student_id,p_fee_type_id,p_title,p_amount_due,0,p_due_date,
   case when p_due_date is not null and p_due_date<current_date then 'overdue' else 'pending' end,p_note,p_reference)
 returning * into output;
 return output;
end
$function$

```

#### Fonction sensible 50 — v1_create_student(p_school_id uuid, p_matricule text, p_first_name text, p_last_name text, p_birth_date date, p_gender text)

- OID : 20775 ; propriétaire : postgres ; BYPASSRLS : true ; superuser : false.
- EXECUTE effectif : anon=false, authenticated=true, service_role=true.
- Configuration : `["search_path=\"\""]`.
- Contrôles repérés (indices textuels, pas preuve de dominance) : `declare actor uuid:=auth.uid(); result public.students;` ; `if actor is null then raise exception 'Authentication required' using errcode='28000'; end if;` ; `if not public.v4_has_role(p_school_id, array['school_admin','director','staff'])` ; `then raise exception 'Student creation denied' using errcode='42501'; end if;` ; `then raise exception 'Invalid student identity' using errcode='22023'; end if;` ; `then raise exception 'Invalid birth date' using errcode='22023'; end if;`.
- Mutation SQL repérée : oui.
- Évaluation : Vérifier identité dérivée du JWT, autorisation avant mutation, cohérence des identifiants tenant, atomicité et appels indirects. Propriétaire privilégié : RLS ne constitue pas une protection suffisante.  search_path local présent ; vérifier schémas modifiables et pg_temp.

```sql
CREATE OR REPLACE FUNCTION public.v1_create_student(p_school_id uuid, p_matricule text, p_first_name text, p_last_name text, p_birth_date date DEFAULT NULL::date, p_gender text DEFAULT NULL::text)
 RETURNS students
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO ''
AS $function$
declare actor uuid:=auth.uid(); result public.students;
begin
 if actor is null then raise exception 'Authentication required' using errcode='28000'; end if;
 if not public.v4_has_role(p_school_id, array['school_admin','director','staff'])
 then raise exception 'Student creation denied' using errcode='42501'; end if;
 if p_matricule is null or btrim(p_matricule)='' or p_first_name is null or btrim(p_first_name)=''
 or p_last_name is null or btrim(p_last_name)='' or length(p_matricule)>70
 then raise exception 'Invalid student identity' using errcode='22023'; end if;
 if p_birth_date is not null and p_birth_date>current_date
 then raise exception 'Invalid birth date' using errcode='22023'; end if;
 insert into public.students(school_id,matricule,first_name,last_name,birth_date,gender)
 values(p_school_id,btrim(p_matricule),btrim(p_first_name),btrim(p_last_name),p_birth_date,p_gender)
 returning * into result;
 return result;
end
$function$

```

#### Fonction sensible 51 — v1_create_subject(p_school_id uuid, p_name text, p_code text, p_coefficient numeric)

- OID : 20776 ; propriétaire : postgres ; BYPASSRLS : true ; superuser : false.
- EXECUTE effectif : anon=false, authenticated=true, service_role=true.
- Configuration : `["search_path=\"\""]`.
- Contrôles repérés (indices textuels, pas preuve de dominance) : `declare actor uuid:=auth.uid(); result public.subjects;` ; `if actor is null then raise exception 'Authentication required' using errcode='28000'; end if;` ; `if not public.v4_has_role(p_school_id, array['school_admin','director'])` ; `then raise exception 'Subject management denied' using errcode='42501'; end if;` ; `then raise exception 'Invalid subject attributes' using errcode='22023'; end if;` ; `and s.code=p_code) then raise exception 'Subject code already used' using errcode='23505'; end if;`.
- Mutation SQL repérée : oui.
- Évaluation : Vérifier identité dérivée du JWT, autorisation avant mutation, cohérence des identifiants tenant, atomicité et appels indirects. Propriétaire privilégié : RLS ne constitue pas une protection suffisante.  search_path local présent ; vérifier schémas modifiables et pg_temp.

```sql
CREATE OR REPLACE FUNCTION public.v1_create_subject(p_school_id uuid, p_name text, p_code text DEFAULT NULL::text, p_coefficient numeric DEFAULT 1)
 RETURNS subjects
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO ''
AS $function$
declare actor uuid:=auth.uid(); result public.subjects;
begin
 if actor is null then raise exception 'Authentication required' using errcode='28000'; end if;
 if not public.v4_has_role(p_school_id, array['school_admin','director'])
 then raise exception 'Subject management denied' using errcode='42501'; end if;
 if p_name is null or btrim(p_name)='' or p_coefficient is null or p_coefficient<=0
 then raise exception 'Invalid subject attributes' using errcode='22023'; end if;
 if p_code is not null and exists(select 1 from public.subjects s where s.school_id=p_school_id
  and s.code=p_code) then raise exception 'Subject code already used' using errcode='23505'; end if;
 insert into public.subjects(school_id,name,code,coefficient)
 values (p_school_id,btrim(p_name),nullif(btrim(p_code),''),p_coefficient)
 returning * into result;
 return result;
end
$function$

```

#### Fonction sensible 52 — v1_enroll_student(p_school_id uuid, p_student_id uuid, p_year_id uuid, p_class_id uuid, p_enrolled_on date)

- OID : 20777 ; propriétaire : postgres ; BYPASSRLS : true ; superuser : false.
- EXECUTE effectif : anon=false, authenticated=true, service_role=true.
- Configuration : `["search_path=\"\""]`.
- Contrôles repérés (indices textuels, pas preuve de dominance) : `declare actor uuid := auth.uid(); output public.student_enrollments;` ; `if actor is null then raise exception 'Authentication required' using errcode='28000'; end if;` ; `if not public.v4_has_role(p_school_id, array['school_admin','director','staff'])` ; `then raise exception 'Enrollment access denied' using errcode='42501'; end if;` ; `then raise exception 'Academic year does not allow enrollment on that date' using errcode='22023'; end if;` ; `then raise exception 'Student and class must belong to this school' using errcode='22023'; end if;`.
- Mutation SQL repérée : oui.
- Évaluation : Vérifier identité dérivée du JWT, autorisation avant mutation, cohérence des identifiants tenant, atomicité et appels indirects. Propriétaire privilégié : RLS ne constitue pas une protection suffisante.  search_path local présent ; vérifier schémas modifiables et pg_temp.

```sql
CREATE OR REPLACE FUNCTION public.v1_enroll_student(p_school_id uuid, p_student_id uuid, p_year_id uuid, p_class_id uuid, p_enrolled_on date DEFAULT CURRENT_DATE)
 RETURNS student_enrollments
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO ''
AS $function$
declare actor uuid := auth.uid(); output public.student_enrollments;
begin
 if actor is null then raise exception 'Authentication required' using errcode='28000'; end if;
 if not public.v4_has_role(p_school_id, array['school_admin','director','staff'])
 then raise exception 'Enrollment access denied' using errcode='42501'; end if;
 if not exists(select 1 from public.academic_years y where y.id=p_year_id and y.school_id=p_school_id and y.status in ('draft','active')
    and p_enrolled_on between y.starts_on and y.ends_on)
 then raise exception 'Academic year does not allow enrollment on that date' using errcode='22023'; end if;
 if not exists(select 1 from public.students s where s.id=p_student_id and s.school_id=p_school_id)
    or not exists(select 1 from public.classes c where c.id=p_class_id and c.school_id=p_school_id)
 then raise exception 'Student and class must belong to this school' using errcode='22023'; end if;
 insert into public.student_enrollments(school_id,student_id,academic_year_id,class_id,enrolled_on)
 values(p_school_id,p_student_id,p_year_id,p_class_id,p_enrolled_on)
 on conflict (student_id,academic_year_id) do update set
   class_id=excluded.class_id,status='active',enrolled_on=excluded.enrolled_on
 returning * into output;
 return output;
end
$function$

```

#### Fonction sensible 53 — v1_link_guardian(p_school_id uuid, p_student_id uuid, p_guardian_user_id uuid, p_relationship text, p_is_primary boolean)

- OID : 20778 ; propriétaire : postgres ; BYPASSRLS : true ; superuser : false.
- EXECUTE effectif : anon=false, authenticated=true, service_role=true.
- Configuration : `["search_path=\"\""]`.
- Contrôles repérés (indices textuels, pas preuve de dominance) : `declare actor uuid:=auth.uid(); result public.guardian_relationships;` ; `if actor is null then raise exception 'Authentication required' using errcode='28000'; end if;` ; `if not public.v4_has_role(p_school_id, array['school_admin','director','staff'])` ; `then raise exception 'Guardian linking denied' using errcode='42501'; end if;` ; `then raise exception 'Invalid guardian relationship' using errcode='22023'; end if;` ; `then raise exception 'Student does not belong to school' using errcode='22023'; end if;` ; `then raise exception 'Guardian must have active parent membership' using errcode='22023'; end if;`.
- Mutation SQL repérée : oui.
- Évaluation : Vérifier identité dérivée du JWT, autorisation avant mutation, cohérence des identifiants tenant, atomicité et appels indirects. Propriétaire privilégié : RLS ne constitue pas une protection suffisante.  search_path local présent ; vérifier schémas modifiables et pg_temp.

```sql
CREATE OR REPLACE FUNCTION public.v1_link_guardian(p_school_id uuid, p_student_id uuid, p_guardian_user_id uuid, p_relationship text, p_is_primary boolean DEFAULT false)
 RETURNS guardian_relationships
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO ''
AS $function$
declare actor uuid:=auth.uid(); result public.guardian_relationships;
begin
 if actor is null then raise exception 'Authentication required' using errcode='28000'; end if;
 if not public.v4_has_role(p_school_id, array['school_admin','director','staff'])
 then raise exception 'Guardian linking denied' using errcode='42501'; end if;
 if p_relationship is null or p_relationship not in ('mother','father','legal_guardian','other')
 then raise exception 'Invalid guardian relationship' using errcode='22023'; end if;
 if not exists(select 1 from public.students s where s.id=p_student_id and s.school_id=p_school_id)
 then raise exception 'Student does not belong to school' using errcode='22023'; end if;
 if not ('parent' = any(public.v4_direct_roles(p_school_id, p_guardian_user_id)))
 then raise exception 'Guardian must have active parent membership' using errcode='22023'; end if;
 insert into public.guardian_relationships(school_id,student_id,guardian_user_id,relationship,is_primary,is_active)
 values(p_school_id,p_student_id,p_guardian_user_id,p_relationship,coalesce(p_is_primary,false),true)
 on conflict (school_id,student_id,guardian_user_id) do update
 set relationship=excluded.relationship,is_primary=excluded.is_primary,is_active=true
 returning * into result;
 return result;
end
$function$

```

#### Fonction sensible 54 — v1_manage_academic_year(p_school_id uuid, p_name text, p_starts_on date, p_ends_on date, p_status text)

- OID : 20779 ; propriétaire : postgres ; BYPASSRLS : true ; superuser : false.
- EXECUTE effectif : anon=false, authenticated=true, service_role=true.
- Configuration : `["search_path=\"\""]`.
- Contrôles repérés (indices textuels, pas preuve de dominance) : `declare actor uuid := auth.uid(); output public.academic_years;` ; `if actor is null then raise exception 'Authentication required' using errcode='28000'; end if;` ; `if not public.v4_has_role(p_school_id, array['school_admin','director'])` ; `then raise exception 'Academic year access denied' using errcode='42501'; end if;` ; `then raise exception 'Invalid academic year data' using errcode='22023'; end if;` ; `then raise exception 'Another academic year is already active' using errcode='23505'; end if;`.
- Mutation SQL repérée : oui.
- Évaluation : Vérifier identité dérivée du JWT, autorisation avant mutation, cohérence des identifiants tenant, atomicité et appels indirects. Propriétaire privilégié : RLS ne constitue pas une protection suffisante.  search_path local présent ; vérifier schémas modifiables et pg_temp.

```sql
CREATE OR REPLACE FUNCTION public.v1_manage_academic_year(p_school_id uuid, p_name text, p_starts_on date, p_ends_on date, p_status text DEFAULT 'draft'::text)
 RETURNS academic_years
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO ''
AS $function$
declare actor uuid := auth.uid(); output public.academic_years;
begin
 if actor is null then raise exception 'Authentication required' using errcode='28000'; end if;
 if not public.v4_has_role(p_school_id, array['school_admin','director'])
 then raise exception 'Academic year access denied' using errcode='42501'; end if;
 if p_name is null or btrim(p_name)='' or p_starts_on is null or p_ends_on is null or p_starts_on>=p_ends_on
  or p_status is null or p_status not in ('draft','active','closed')
 then raise exception 'Invalid academic year data' using errcode='22023'; end if;
 if p_status='active' and exists(select 1 from public.academic_years y
    where y.school_id=p_school_id and y.status='active' and y.name<>p_name)
 then raise exception 'Another academic year is already active' using errcode='23505'; end if;
 insert into public.academic_years(school_id,name,starts_on,ends_on,status)
 values (p_school_id,p_name,p_starts_on,p_ends_on,p_status)
 on conflict (school_id,name) do update set
   starts_on=excluded.starts_on,ends_on=excluded.ends_on,status=excluded.status
 returning * into output;
 return output;
end
$function$

```

#### Fonction sensible 55 — v1_manage_school_membership(p_school_id uuid, p_user_id uuid, p_role text, p_status text, p_effective_from timestamp with time zone, p_effective_to timestamp with time zone)

- OID : 20780 ; propriétaire : postgres ; BYPASSRLS : true ; superuser : false.
- EXECUTE effectif : anon=false, authenticated=true, service_role=true.
- Configuration : `["search_path=\"\""]`.
- Contrôles repérés (indices textuels, pas preuve de dominance) : `actor uuid := auth.uid();` ; `if actor is null then raise exception 'Authentication required' using errcode='28000'; end if;` ; `raise exception 'Invalid school role' using errcode='22023';` ; `raise exception 'Invalid membership status' using errcode='22023';` ; `raise exception 'Invalid membership dates' using errcode='22023';` ; `raise exception 'School missing or inactive' using errcode='22023';` ; `raise exception 'User must exist in Supabase Auth' using errcode='22023';` ; `select exists(select 1 from public.user_profiles up where up.user_id=actor and up.role='super_admin')` ; `where m.user_id=actor and m.school_id=p_school_id and m.role='school_admin'` ; `raise exception 'School membership management denied' using errcode='42501';` ; `raise exception 'Only platform admin can grant privileged roles' using errcode='42501';` ; `raise exception 'Cannot change privileged school membership' using errcode='42501';` ; `values (p_school_id,p_user_id,actor,old_row.role,old_row.status,p_role,p_status);`.
- Mutation SQL repérée : oui.
- Évaluation : Vérifier identité dérivée du JWT, autorisation avant mutation, cohérence des identifiants tenant, atomicité et appels indirects. Propriétaire privilégié : RLS ne constitue pas une protection suffisante.  search_path local présent ; vérifier schémas modifiables et pg_temp.

```sql
CREATE OR REPLACE FUNCTION public.v1_manage_school_membership(p_school_id uuid, p_user_id uuid, p_role text, p_status text DEFAULT 'active'::text, p_effective_from timestamp with time zone DEFAULT now(), p_effective_to timestamp with time zone DEFAULT NULL::timestamp with time zone)
 RETURNS school_memberships
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO ''
AS $function$
declare
 actor uuid := auth.uid();
 global_admin boolean := false;
 school_admin boolean := false;
 old_row public.school_memberships;
 result_row public.school_memberships;
begin
 if actor is null then raise exception 'Authentication required' using errcode='28000'; end if;
 if p_role is null or p_role not in ('school_admin','director','staff','teacher','parent','student','finance') then
   raise exception 'Invalid school role' using errcode='22023';
 end if;
 if p_status is null or p_status not in ('active','suspended','revoked') then
   raise exception 'Invalid membership status' using errcode='22023';
 end if;
 if p_effective_from is null or (p_effective_to is not null and p_effective_to <= p_effective_from) then
   raise exception 'Invalid membership dates' using errcode='22023';
 end if;
 if not exists (select 1 from public.schools s where s.id=p_school_id and s.is_active is true) then
   raise exception 'School missing or inactive' using errcode='22023';
 end if;
 if not exists (select 1 from auth.users u where u.id=p_user_id) then
   raise exception 'User must exist in Supabase Auth' using errcode='22023';
 end if;
 select exists(select 1 from public.user_profiles up where up.user_id=actor and up.role='super_admin')
 into global_admin;
 select exists(select 1 from public.school_memberships m
   where m.user_id=actor and m.school_id=p_school_id and m.role='school_admin'
     and m.status='active' and m.effective_from <= now()
     and (m.effective_to is null or m.effective_to > now()))
 into school_admin;
 if not global_admin and not school_admin then
   raise exception 'School membership management denied' using errcode='42501';
 end if;
 if not global_admin and p_role in ('school_admin','director','finance') then
   raise exception 'Only platform admin can grant privileged roles' using errcode='42501';
 end if;
 select * into old_row from public.school_memberships
 where school_id=p_school_id and user_id=p_user_id for update;
 if found and not global_admin and old_row.role in ('school_admin','director','finance') then
   raise exception 'Cannot change privileged school membership' using errcode='42501';
 end if;
 insert into public.school_memberships
   (user_id,school_id,role,status,effective_from,effective_to)
 values (p_user_id,p_school_id,p_role,p_status,p_effective_from,p_effective_to)
 on conflict (user_id,school_id) do update set
  role=excluded.role,status=excluded.status,
  effective_from=excluded.effective_from,effective_to=excluded.effective_to
 returning * into result_row;
 insert into public.school_membership_audit
 (school_id,target_user_id,changed_by,old_role,old_status,new_role,new_status)
 values (p_school_id,p_user_id,actor,old_row.role,old_row.status,p_role,p_status);
 return result_row;
end;
$function$

```

#### Fonction sensible 56 — v1_platform_manage_school(p_action text, p_school_id uuid, p_name text, p_slug text, p_city text, p_email text, p_phone text, p_address text, p_is_active boolean)

- OID : 20781 ; propriétaire : postgres ; BYPASSRLS : true ; superuser : false.
- EXECUTE effectif : anon=false, authenticated=true, service_role=true.
- Configuration : `["search_path=\"\""]`.
- Contrôles repérés (indices textuels, pas preuve de dominance) : `declare v_actor uuid;v_before public.schools;v_after public.schools;v_slug text;` ; `v_actor:=auth.uid();` ; `if v_actor is null or not public.is_super_admin() then raise exception 'Accès Super Admin requis' using errcode='42501'; end if;` ; `if p_action not in ('create','update','set_status') then raise exception 'Action invalide';end if;` ; `if p_name is null or length(btrim(p_name))<3 or length(btrim(p_name))>150 then raise exception 'Nom invalide (3 à 150 caractères)';end if;` ; `if v_slug !~ '^[a-z0-9]+(-[a-z0-9]+)*$' or length(v_slug)>80 then raise exception 'Slug invalide';end if;` ; `if p_email is not null and p_email<>'' and p_email !~* '^[^@ ]+@[^@ ]+[.][^@ ]+$' then raise exception 'Email invalide';end if;` ; `if p_school_id is null then raise exception 'Identifiant école requis';end if;` ; `if not found then raise exception 'École introuvable';end if;` ; `if p_is_active is null then raise exception 'Statut requis';end if;` ; `if p_name is null or length(btrim(p_name))<3 or length(btrim(p_name))>150 then raise exception 'Nom invalide';end if;` ; `if v_slug !~ '^[a-z0-9]+(-[a-z0-9]+)*$' or length(v_slug)>80 then raise exception 'Slug invalide';end if;` ; `if p_email is not null and p_email<>'' and p_email !~* '^[^@ ]+@[^@ ]+[.][^@ ]+$' then raise exception 'Email invalide';end if;` ; `insert into public.v1_platform_school_audit(school_id,actor_id,action,before_data,after_data)` ; `values(v_after.id,v_actor,p_action,to_jsonb(v_before),to_jsonb(v_after));`.
- Mutation SQL repérée : oui.
- Évaluation : Vérifier identité dérivée du JWT, autorisation avant mutation, cohérence des identifiants tenant, atomicité et appels indirects. Propriétaire privilégié : RLS ne constitue pas une protection suffisante.  search_path local présent ; vérifier schémas modifiables et pg_temp.

```sql
CREATE OR REPLACE FUNCTION public.v1_platform_manage_school(p_action text, p_school_id uuid DEFAULT NULL::uuid, p_name text DEFAULT NULL::text, p_slug text DEFAULT NULL::text, p_city text DEFAULT NULL::text, p_email text DEFAULT NULL::text, p_phone text DEFAULT NULL::text, p_address text DEFAULT NULL::text, p_is_active boolean DEFAULT NULL::boolean)
 RETURNS schools
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO ''
AS $function$
declare v_actor uuid;v_before public.schools;v_after public.schools;v_slug text;
begin
 v_actor:=auth.uid();
 if v_actor is null or not public.is_super_admin() then raise exception 'Accès Super Admin requis' using errcode='42501'; end if;
 if p_action not in ('create','update','set_status') then raise exception 'Action invalide';end if;
 if p_action='create' then
  if p_name is null or length(btrim(p_name))<3 or length(btrim(p_name))>150 then raise exception 'Nom invalide (3 à 150 caractères)';end if;
  v_slug:=lower(btrim(coalesce(p_slug,'')));
  if v_slug !~ '^[a-z0-9]+(-[a-z0-9]+)*$' or length(v_slug)>80 then raise exception 'Slug invalide';end if;
  if p_email is not null and p_email<>'' and p_email !~* '^[^@ ]+@[^@ ]+[.][^@ ]+$' then raise exception 'Email invalide';end if;
  insert into public.schools(name,slug,city,email,phone,address,is_active)
  values(btrim(p_name),v_slug,nullif(btrim(p_city),''),nullif(btrim(p_email),''),nullif(btrim(p_phone),''),nullif(btrim(p_address),''),true)
  returning * into v_after;
 else
  if p_school_id is null then raise exception 'Identifiant école requis';end if;
  select * into v_before from public.schools where id=p_school_id for update;
  if not found then raise exception 'École introuvable';end if;
  if p_action='set_status' then
   if p_is_active is null then raise exception 'Statut requis';end if;
   update public.schools set is_active=p_is_active,updated_at=now() where id=p_school_id returning * into v_after;
  else
   if p_name is null or length(btrim(p_name))<3 or length(btrim(p_name))>150 then raise exception 'Nom invalide';end if;
   v_slug:=lower(btrim(coalesce(p_slug,'')));
   if v_slug !~ '^[a-z0-9]+(-[a-z0-9]+)*$' or length(v_slug)>80 then raise exception 'Slug invalide';end if;
   if p_email is not null and p_email<>'' and p_email !~* '^[^@ ]+@[^@ ]+[.][^@ ]+$' then raise exception 'Email invalide';end if;
   update public.schools set name=btrim(p_name),slug=v_slug,city=nullif(btrim(p_city),''),email=nullif(btrim(p_email),''),
   phone=nullif(btrim(p_phone),''),address=nullif(btrim(p_address),''),updated_at=now()
   where id=p_school_id returning * into v_after;
  end if;
 end if;
 insert into public.v1_platform_school_audit(school_id,actor_id,action,before_data,after_data)
 values(v_after.id,v_actor,p_action,to_jsonb(v_before),to_jsonb(v_after));
 return v_after;
end $function$

```

#### Fonction sensible 57 — v1_record_payment(p_school_id uuid, p_invoice_id uuid, p_amount numeric, p_method text, p_idempotency_key uuid, p_reference text, p_note text)

- OID : 20782 ; propriétaire : postgres ; BYPASSRLS : true ; superuser : false.
- EXECUTE effectif : anon=false, authenticated=true, service_role=true.
- Configuration : `["search_path=\"\""]`.
- Contrôles repérés (indices textuels, pas preuve de dominance) : `caller uuid := auth.uid();` ; `raise exception 'Authentication required' using errcode='28000';` ; `raise exception 'Missing payment identifiers' using errcode='22023';` ; `raise exception 'Invalid payment data' using errcode='22023';` ; `if not public.v4_has_role(p_school_id, array['finance','school_admin','director']) then` ; `raise exception 'Payment access denied' using errcode='42501';` ; `raise exception 'Idempotency key reused for a different payment' using errcode='23505';`.
- Mutation SQL repérée : oui.
- Évaluation : Vérifier identité dérivée du JWT, autorisation avant mutation, cohérence des identifiants tenant, atomicité et appels indirects. Propriétaire privilégié : RLS ne constitue pas une protection suffisante.  search_path local présent ; vérifier schémas modifiables et pg_temp.

```sql
CREATE OR REPLACE FUNCTION public.v1_record_payment(p_school_id uuid, p_invoice_id uuid, p_amount numeric, p_method text, p_idempotency_key uuid, p_reference text DEFAULT NULL::text, p_note text DEFAULT NULL::text)
 RETURNS payments
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO ''
AS $function$
declare
 caller uuid := auth.uid();
 existing public.payments;
 created public.payments;
begin
 if caller is null then
   raise exception 'Authentication required' using errcode='28000';
 end if;
 if p_school_id is null or p_invoice_id is null or p_idempotency_key is null then
   raise exception 'Missing payment identifiers' using errcode='22023';
 end if;
 if p_amount is null or p_amount <= 0 or p_method is null or btrim(p_method)='' then
   raise exception 'Invalid payment data' using errcode='22023';
 end if;
 if not public.v4_has_role(p_school_id, array['finance','school_admin','director']) then
   raise exception 'Payment access denied' using errcode='42501';
 end if;
 perform pg_catalog.pg_advisory_xact_lock(pg_catalog.hashtextextended(p_idempotency_key::text,0));
 select * into existing from public.payments
 where school_id=p_school_id and idempotency_key=p_idempotency_key;
 if found then
   if existing.invoice_id <> p_invoice_id or existing.amount_paid <> p_amount
      or existing.payment_method <> p_method then
       raise exception 'Idempotency key reused for a different payment' using errcode='23505';
   end if;
   return existing;
 end if;
 created := public.record_payment(p_school_id,p_invoice_id,p_amount,p_method,
                  current_date,p_reference,p_note,caller);
 update public.payments set idempotency_key=p_idempotency_key where id=created.id;
 select * into created from public.payments where id=created.id;
 return created;
end;
$function$

```

#### Fonction sensible 58 — v1_register_teacher(p_school_id uuid, p_user_id uuid, p_first_name text, p_last_name text, p_specialty text)

- OID : 20783 ; propriétaire : postgres ; BYPASSRLS : true ; superuser : false.
- EXECUTE effectif : anon=false, authenticated=true, service_role=true.
- Configuration : `["search_path=\"\""]`.
- Contrôles repérés (indices textuels, pas preuve de dominance) : `declare actor uuid:=auth.uid(); result public.teachers;` ; `if actor is null then raise exception 'Authentication required' using errcode='28000'; end if;` ; `if not public.v4_has_role(p_school_id, array['school_admin','director'])` ; `then raise exception 'Teacher registration denied' using errcode='42501'; end if;` ; `then raise exception 'Invalid teacher name' using errcode='22023'; end if;` ; `then raise exception 'Teacher requires active school membership' using errcode='22023'; end if;`.
- Mutation SQL repérée : oui.
- Évaluation : Vérifier identité dérivée du JWT, autorisation avant mutation, cohérence des identifiants tenant, atomicité et appels indirects. Propriétaire privilégié : RLS ne constitue pas une protection suffisante.  search_path local présent ; vérifier schémas modifiables et pg_temp.

```sql
CREATE OR REPLACE FUNCTION public.v1_register_teacher(p_school_id uuid, p_user_id uuid, p_first_name text, p_last_name text, p_specialty text DEFAULT NULL::text)
 RETURNS teachers
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO ''
AS $function$
declare actor uuid:=auth.uid(); result public.teachers;
begin
 if actor is null then raise exception 'Authentication required' using errcode='28000'; end if;
 if not public.v4_has_role(p_school_id, array['school_admin','director'])
 then raise exception 'Teacher registration denied' using errcode='42501'; end if;
 if p_first_name is null or btrim(p_first_name)='' or p_last_name is null or btrim(p_last_name)=''
 then raise exception 'Invalid teacher name' using errcode='22023'; end if;
 if not ('teacher' = any(public.v4_direct_roles(p_school_id, p_user_id)))
 then raise exception 'Teacher requires active school membership' using errcode='22023'; end if;
 insert into public.teachers(school_id,user_id,first_name,last_name,specialty)
 values (p_school_id,p_user_id,btrim(p_first_name),btrim(p_last_name),p_specialty)
 on conflict(school_id,user_id) where user_id is not null
 do update set first_name=excluded.first_name,last_name=excluded.last_name,specialty=excluded.specialty
 returning * into result;
 return result;
end
$function$

```

#### Fonction sensible 59 — v1_save_grade(p_school_id uuid, p_evaluation_id uuid, p_student_id uuid, p_score numeric, p_comment text)

- OID : 20784 ; propriétaire : postgres ; BYPASSRLS : true ; superuser : false.
- EXECUTE effectif : anon=false, authenticated=true, service_role=true.
- Configuration : `["search_path=\"\""]`.
- Contrôles repérés (indices textuels, pas preuve de dominance) : `declare actor uuid:=auth.uid(); ev public.evaluations; old_grade public.grades;` ; `if actor is null then raise exception 'Authentication required' using errcode='28000'; end if;` ; `raise exception 'Invalid evaluation' using errcode='22023'; end if;` ; `then raise exception 'Score outside evaluation bounds' using errcode='22023'; end if;` ; `public.v4_has_role(p_school_id, array['director','school_admin'])` ; `and t.school_id=p_school_id and t.user_id=actor` ; `and 'teacher' = any(public.v4_direct_roles(p_school_id, actor)))` ; `)) then raise exception 'Grade write not authorized' using errcode='42501'; end if;` ; `then raise exception 'Student not enrolled for evaluation' using errcode='22023'; end if;` ; `values(p_school_id,output.id,actor,old_grade.score,output.score,old_grade.comment,output.comment);`.
- Mutation SQL repérée : oui.
- Évaluation : Vérifier identité dérivée du JWT, autorisation avant mutation, cohérence des identifiants tenant, atomicité et appels indirects. Propriétaire privilégié : RLS ne constitue pas une protection suffisante.  search_path local présent ; vérifier schémas modifiables et pg_temp.

```sql
CREATE OR REPLACE FUNCTION public.v1_save_grade(p_school_id uuid, p_evaluation_id uuid, p_student_id uuid, p_score numeric, p_comment text DEFAULT NULL::text)
 RETURNS grades
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO ''
AS $function$
declare actor uuid:=auth.uid(); ev public.evaluations; old_grade public.grades;
 output public.grades;
begin
 if actor is null then raise exception 'Authentication required' using errcode='28000'; end if;
 select * into ev from public.evaluations
 where id=p_evaluation_id and school_id=p_school_id for share;
 if not found or ev.class_id is null or ev.subject_id is null then
  raise exception 'Invalid evaluation' using errcode='22023'; end if;
 if p_score is null or p_score<0 or ev.max_score is null or p_score>ev.max_score
 then raise exception 'Score outside evaluation bounds' using errcode='22023'; end if;
 if not exists(select 1 from public.class_subjects cs where cs.school_id=p_school_id
  and cs.class_id=ev.class_id and cs.subject_id=ev.subject_id and (
   public.v4_has_role(p_school_id, array['director','school_admin'])
   or exists(select 1 from public.teachers t where t.id=cs.teacher_id
     and t.school_id=p_school_id and t.user_id=actor
     and 'teacher' = any(public.v4_direct_roles(p_school_id, actor)))
  )) then raise exception 'Grade write not authorized' using errcode='42501'; end if;
 if not exists(select 1 from public.student_enrollments se
  where se.school_id=p_school_id and se.student_id=p_student_id
   and se.class_id=ev.class_id and se.status='active'
   and (ev.evaluation_date is null or
    exists(select 1 from public.academic_years y
    where y.id=se.academic_year_id and ev.evaluation_date between y.starts_on and y.ends_on)))
 then raise exception 'Student not enrolled for evaluation' using errcode='22023'; end if;
 select * into old_grade from public.grades where evaluation_id=p_evaluation_id
  and student_id=p_student_id for update;
 insert into public.grades(school_id,evaluation_id,student_id,score,comment)
 values(p_school_id,p_evaluation_id,p_student_id,p_score,p_comment)
 on conflict(evaluation_id,student_id) do update set
  score=excluded.score,comment=excluded.comment
 returning * into output;
 if old_grade.id is not null and
   (old_grade.score is distinct from output.score or old_grade.comment is distinct from output.comment) then
  insert into public.v1_grade_revisions(school_id,grade_id,changed_by,
   previous_score,updated_score,previous_comment,updated_comment)
  values(p_school_id,output.id,actor,old_grade.score,output.score,old_grade.comment,output.comment);
 end if;
 return output;
end
$function$

```

#### Fonction sensible 60 — v2_platform_execute(p_action text, p_payload jsonb)

- OID : 20786 ; propriétaire : postgres ; BYPASSRLS : true ; superuser : false.
- EXECUTE effectif : anon=false, authenticated=true, service_role=true.
- Configuration : `["search_path=\"\""]`.
- Contrôles repérés (indices textuels, pas preuve de dominance) : `v_actor uuid:=auth.uid(); v_id uuid;v_school uuid;v_module text;v_plan text;v_status text;` ; `if v_actor is null or not public.is_super_admin() then raise exception 'Super Admin required' using errcode='42501';end if;` ; `if p_payload is null or jsonb_typeof(p_payload)<>'object' then raise exception 'Invalid payload' using errcode='22023';end if;` ; `if not exists(select 1 from public.schools where id=v_school) then raise exception 'School not found';end if;` ; `if not exists(select 1 from public.modules where id=v_module) then raise exception 'Module not found';end if;` ; `if jsonb_typeof(p_payload->'enabled')<>'boolean' then raise exception 'Enabled must be boolean';end if;` ; `raise exception 'Core module cannot be disabled';` ; `if v_module !~ '^[a-z][a-z0-9_]{1,49}$' or length(v_name)<3 or length(v_name)>100 then raise exception 'Invalid module ID or name';end if;` ; `if v_before is not null and (v_before->>'is_core')::boolean <> coalesce((p_payload->>'is_core')::boolean,false) then raise exception 'Core classification cannot be changed';end if;` ; `if v_plan !~ '^[a-z][a-z0-9_-]{1,49}$' or length(v_name)<3 or length(v_name)>100 then raise exception 'Invalid plan ID or name';end if;` ; `if v_amount<0 or v_amount>10000000 or scale(v_amount)>2 then raise exception 'Invalid price';end if;` ; `if v_status not in ('trial','active','past_due','suspended','cancelled') then raise exception 'Invalid subscription status';end if;` ; `if not exists(select 1 from public.schools where id=v_school) then raise exception 'School not found';end if;` ; `if not exists(select 1 from public.platform_plans where id=v_plan) then raise exception 'Plan not found';end if;` ; `if v_before is null then raise exception 'Subscription not found for school';end if;` ; `if v_amount<0 or v_amount>10000000 or scale(v_amount)>2 then raise exception 'Invalid billing amount';end if;` ; `if length(v_name)<3 or length(v_name)>100 then raise exception 'Invalid reference';end if;` ; `if not exists(select 1 from public.platform_subscriptions where id=v_id and school_id=v_school) then raise exception 'Subscription does not belong to school';end if;` ; `raise exception 'Unsupported platform action' using errcode='22023';` ; `insert into public.v2_platform_audit(actor_id,action,target_type,target_id,details)` ; `values(v_actor,p_action,split_part(p_action,'_',1),v_target,jsonb_build_object('before',v_before,'after',v_result));`.
- Mutation SQL repérée : oui.
- Évaluation : Vérifier identité dérivée du JWT, autorisation avant mutation, cohérence des identifiants tenant, atomicité et appels indirects. Propriétaire privilégié : RLS ne constitue pas une protection suffisante.  search_path local présent ; vérifier schémas modifiables et pg_temp.

```sql
CREATE OR REPLACE FUNCTION public.v2_platform_execute(p_action text, p_payload jsonb)
 RETURNS jsonb
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO ''
AS $function$
declare
 v_actor uuid:=auth.uid(); v_id uuid;v_school uuid;v_module text;v_plan text;v_status text;
 v_result jsonb;v_target text;v_before jsonb;v_name text;v_amount numeric;v_user uuid;
begin
 if v_actor is null or not public.is_super_admin() then raise exception 'Super Admin required' using errcode='42501';end if;
 if p_payload is null or jsonb_typeof(p_payload)<>'object' then raise exception 'Invalid payload' using errcode='22023';end if;
 if p_action='module_set' then
   v_school:=(p_payload->>'school_id')::uuid;v_module:=p_payload->>'module_id';
   if not exists(select 1 from public.schools where id=v_school) then raise exception 'School not found';end if;
   if not exists(select 1 from public.modules where id=v_module) then raise exception 'Module not found';end if;
   if jsonb_typeof(p_payload->'enabled')<>'boolean' then raise exception 'Enabled must be boolean';end if;
   if (p_payload->>'enabled')::boolean=false and exists(select 1 from public.modules where id=v_module and is_core=true) then
     raise exception 'Core module cannot be disabled';
   end if;
   insert into public.school_modules(school_id,module_id,is_enabled,activated_at)
   values(v_school,v_module,(p_payload->>'enabled')::boolean,case when (p_payload->>'enabled')::boolean then now() else null end)
   on conflict(school_id,module_id) do update set is_enabled=excluded.is_enabled,
     activated_at=case when excluded.is_enabled then coalesce(public.school_modules.activated_at,now()) else null end
   returning to_jsonb(public.school_modules.*) into v_result;
   v_target:=v_school::text||':'||v_module;
 elsif p_action='module_save' then
   v_module:=lower(btrim(p_payload->>'id'));v_name:=btrim(p_payload->>'name');
   if v_module !~ '^[a-z][a-z0-9_]{1,49}$' or length(v_name)<3 or length(v_name)>100 then raise exception 'Invalid module ID or name';end if;
   select to_jsonb(x) into v_before from public.modules x where x.id=v_module;
   if v_before is not null and (v_before->>'is_core')::boolean <> coalesce((p_payload->>'is_core')::boolean,false) then raise exception 'Core classification cannot be changed';end if;
   insert into public.modules(id,name,description,is_core,pillar)
   values(v_module,v_name,nullif(btrim(p_payload->>'description'),''),coalesce((p_payload->>'is_core')::boolean,false),nullif(btrim(p_payload->>'pillar'),''))
   on conflict(id) do update set name=excluded.name,description=excluded.description,pillar=excluded.pillar
   returning to_jsonb(public.modules.*) into v_result;
   v_target:=v_module;
 elsif p_action='plan_save' then
   v_plan:=lower(btrim(p_payload->>'id'));v_name:=btrim(p_payload->>'display_name');
   if v_plan !~ '^[a-z][a-z0-9_-]{1,49}$' or length(v_name)<3 or length(v_name)>100 then raise exception 'Invalid plan ID or name';end if;
   v_amount:=(p_payload->>'monthly_price_mad')::numeric;
   if v_amount<0 or v_amount>10000000 or scale(v_amount)>2 then raise exception 'Invalid price';end if;
   select to_jsonb(x) into v_before from public.platform_plans x where x.id=v_plan;
   insert into public.platform_plans(id,display_name,monthly_price_mad,currency,is_active)
   values(v_plan,v_name,v_amount,'MAD',coalesce((p_payload->>'is_active')::boolean,true))
   on conflict(id) do update set display_name=excluded.display_name,monthly_price_mad=excluded.monthly_price_mad,is_active=excluded.is_active
   returning to_jsonb(public.platform_plans.*) into v_result;
   v_target:=v_plan;
 elsif p_action='subscription_save' then
   v_school:=(p_payload->>'school_id')::uuid;v_plan:=p_payload->>'plan_id';
   v_status:=p_payload->>'status';
   if v_status not in ('trial','active','past_due','suspended','cancelled') then raise exception 'Invalid subscription status';end if;
   if not exists(select 1 from public.schools where id=v_school) then raise exception 'School not found';end if;
   if not exists(select 1 from public.platform_plans where id=v_plan) then raise exception 'Plan not found';end if;
   if nullif(p_payload->>'id','') is not null then
     v_id:=(p_payload->>'id')::uuid;
     select to_jsonb(x) into v_before from public.platform_subscriptions x where x.id=v_id and x.school_id=v_school for update;
     if v_before is null then raise exception 'Subscription not found for school';end if;
     update public.platform_subscriptions set plan_id=v_plan,status=v_status,
       starts_at=coalesce((p_payload->>'starts_at')::timestamptz,starts_at),
       ends_at=(p_payload->>'ends_at')::timestamptz
     where id=v_id returning to_jsonb(public.platform_subscriptions.*) into v_result;
   else
     insert into public.platform_subscriptions(school_id,plan_id,status,starts_at,ends_at)
     values(v_school,v_plan,v_status,coalesce((p_payload->>'starts_at')::timestamptz,now()),(p_payload->>'ends_at')::timestamptz)
     returning to_jsonb(public.platform_subscriptions.*) into v_result;
   end if;
   v_target:=v_result->>'id';
 elsif p_action='membership_save' then
   v_school:=(p_payload->>'school_id')::uuid;v_user:=(p_payload->>'user_id')::uuid;
   v_result:=to_jsonb(public.v1_manage_school_membership(v_school,v_user,p_payload->>'role',coalesce(p_payload->>'status','active'),now(),null));
   v_target:=v_user::text||':'||v_school::text;
 elsif p_action='billing_create' then
   v_school:=(p_payload->>'school_id')::uuid;
   v_amount:=(p_payload->>'amount_due_mad')::numeric;
   if v_amount<0 or v_amount>10000000 or scale(v_amount)>2 then raise exception 'Invalid billing amount';end if;
   v_name:=btrim(p_payload->>'reference');
   if length(v_name)<3 or length(v_name)>100 then raise exception 'Invalid reference';end if;
   v_id:=(p_payload->>'subscription_id')::uuid;
   if not exists(select 1 from public.platform_subscriptions where id=v_id and school_id=v_school) then raise exception 'Subscription does not belong to school';end if;
   insert into public.platform_billing_documents(school_id,subscription_id,reference,amount_due_mad,status,issued_on)
   values(v_school,v_id,v_name,v_amount,'issued',coalesce((p_payload->>'issued_on')::date,current_date))
   returning to_jsonb(public.platform_billing_documents.*) into v_result;
   v_target:=v_result->>'id';
 else
   raise exception 'Unsupported platform action' using errcode='22023';
 end if;
 insert into public.v2_platform_audit(actor_id,action,target_type,target_id,details)
 values(v_actor,p_action,split_part(p_action,'_',1),v_target,jsonb_build_object('before',v_before,'after',v_result));
 return v_result;
end $function$

```

#### Fonction sensible 61 — v2_platform_snapshot()

- OID : 20788 ; propriétaire : postgres ; BYPASSRLS : true ; superuser : false.
- EXECUTE effectif : anon=false, authenticated=true, service_role=true.
- Configuration : `["search_path=\"\""]`.
- Contrôles repérés (indices textuels, pas preuve de dominance) : `if auth.uid() is null or not public.is_super_admin() then raise exception 'Super Admin required' using errcode='42501';end if;` ; `'school_audit',coalesce((select jsonb_agg(jsonb_build_object('school_id',a.school_id,'action',a.action,'actor_id',a.actor_id,'created_at',a.created_at) order by a.created_at desc) from (select * from public.v1_platform_school_audit order by created_at desc limit 100) a),'[]'::jsonb)`.
- Mutation SQL repérée : non (appels indirects possibles).
- Évaluation : Vérifier divulgation de données et portée des résultats. Propriétaire privilégié : RLS ne constitue pas une protection suffisante.  search_path local présent ; vérifier schémas modifiables et pg_temp.

```sql
CREATE OR REPLACE FUNCTION public.v2_platform_snapshot()
 RETURNS jsonb
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO ''
AS $function$
begin
 if auth.uid() is null or not public.is_super_admin() then raise exception 'Super Admin required' using errcode='42501';end if;
 return jsonb_build_object(
  'schools',coalesce((select jsonb_agg(to_jsonb(x) order by x.created_at desc) from public.schools x),'[]'::jsonb),
  'modules',coalesce((select jsonb_agg(to_jsonb(x) order by x.pillar,x.name) from public.modules x),'[]'::jsonb),
  'links',coalesce((select jsonb_agg(to_jsonb(x)) from public.school_modules x),'[]'::jsonb),
  'plans',coalesce((select jsonb_agg(to_jsonb(x) order by x.created_at desc) from public.platform_plans x),'[]'::jsonb),
  'subscriptions',coalesce((select jsonb_agg(to_jsonb(x) order by x.created_at desc) from public.platform_subscriptions x),'[]'::jsonb),
  'billing',coalesce((select jsonb_agg(to_jsonb(x) order by x.created_at desc) from public.platform_billing_documents x),'[]'::jsonb),
  'users',coalesce((select jsonb_agg(jsonb_build_object('user_id',u.id,'email',u.email,'created_at',u.created_at,'last_sign_in_at',u.last_sign_in_at,'full_name',p.full_name,'global_role',p.role) order by u.created_at desc)
    from auth.users u left join public.user_profiles p on p.user_id=u.id),'[]'::jsonb),
  'memberships',coalesce((select jsonb_agg(to_jsonb(x) order by x.created_at desc) from public.school_memberships x),'[]'::jsonb),
  'activity',coalesce((select jsonb_agg(to_jsonb(a) order by a.created_at desc) from (select * from public.v2_platform_audit order by created_at desc limit 150) a),'[]'::jsonb),
  'school_audit',coalesce((select jsonb_agg(jsonb_build_object('school_id',a.school_id,'action',a.action,'actor_id',a.actor_id,'created_at',a.created_at) order by a.created_at desc) from (select * from public.v1_platform_school_audit order by created_at desc limit 100) a),'[]'::jsonb)
 );
end $function$

```

#### Fonction sensible 62 — v3_branding_can_manage(p_school_id uuid)

- OID : 20789 ; propriétaire : postgres ; BYPASSRLS : true ; superuser : false.
- EXECUTE effectif : anon=false, authenticated=true, service_role=true.
- Configuration : `["search_path=\"\""]`.
- Contrôles repérés (indices textuels, pas preuve de dominance) : `select auth.uid() is not null and (` ; `public.is_super_admin()` ; `and public.v4_has_role(p_school_id, array['school_admin']))`.
- Mutation SQL repérée : non (appels indirects possibles).
- Évaluation : Vérifier divulgation de données et portée des résultats. Propriétaire privilégié : RLS ne constitue pas une protection suffisante.  search_path local présent ; vérifier schémas modifiables et pg_temp.

```sql
CREATE OR REPLACE FUNCTION public.v3_branding_can_manage(p_school_id uuid)
 RETURNS boolean
 LANGUAGE sql
 STABLE SECURITY DEFINER
 SET search_path TO ''
AS $function$
select auth.uid() is not null and (
 public.is_super_admin()
 or exists(select 1 from public.schools s where s.id = p_school_id and s.is_active
  and public.v4_has_role(p_school_id, array['school_admin']))
) $function$

```

#### Fonction sensible 63 — v3_branding_manage(p_school_id uuid, p_action text, p_brand jsonb)

- OID : 20790 ; propriétaire : postgres ; BYPASSRLS : true ; superuser : false.
- EXECUTE effectif : anon=false, authenticated=true, service_role=true.
- Configuration : `["search_path=\"\""]`.
- Contrôles repérés (indices textuels, pas preuve de dominance) : `if not public.v3_branding_can_manage(p_school_id) then raise exception 'Accès refusé' using errcode='42501';end if;` ; `if not exists(select 1 from public.schools where id=p_school_id) then raise exception 'École introuvable';end if;` ; `if jsonb_typeof(p_brand)<>'object' then raise exception 'Configuration invalide';end if;` ; `if (select count(*) from jsonb_object_keys(p_brand))<>3 or not (p_brand ?& array['primary_color','secondary_color','logo_path']) then raise exception 'Champs inattendus';end if;` ; `if v_primary !~ '^#[0-9A-Fa-f]{6}$' or v_secondary !~ '^#[0-9A-Fa-f]{6}$' then raise exception 'Couleurs invalides';end if;` ; `if v_logo is not null and v_logo<>'' and v_logo !~ ('^'||p_school_id::text||'/[a-f0-9-]{36}[.](png|jpg|jpeg|webp)$') then raise exception 'Logo non autorisé';end if;` ; `update public.school_branding set draft=v_brand,updated_at=now(),updated_by=auth.uid() where school_id=p_school_id returning * into v_row;` ; `if not (v_row.draft ?& array['primary_color','secondary_color','logo_path']) then raise exception 'Enregistrez le brouillon avant publication';end if;` ; `update public.school_branding set published=draft,version=version+1,published_at=now(),updated_at=now(),updated_by=auth.uid() where school_id=p_school_id returning * into v_row;` ; `insert into public.v2_platform_audit(actor_id,action,target_type,target_id,details)` ; `values(auth.uid(),'branding_publish','school',p_school_id::text,jsonb_build_object('previous',v_before,'published',v_row.published,'version',v_row.version));` ; `update public.school_branding set draft=published,updated_at=now(),updated_by=auth.uid() where school_id=p_school_id returning * into v_row;` ; `else raise exception 'Action inconnue';end if;`.
- Mutation SQL repérée : oui.
- Évaluation : Vérifier identité dérivée du JWT, autorisation avant mutation, cohérence des identifiants tenant, atomicité et appels indirects. Propriétaire privilégié : RLS ne constitue pas une protection suffisante.  search_path local présent ; vérifier schémas modifiables et pg_temp.

```sql
CREATE OR REPLACE FUNCTION public.v3_branding_manage(p_school_id uuid, p_action text, p_brand jsonb DEFAULT NULL::jsonb)
 RETURNS jsonb
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO ''
AS $function$
declare v_row public.school_branding;v_brand jsonb;v_logo text;v_primary text;v_secondary text;v_before jsonb;
begin
 if not public.v3_branding_can_manage(p_school_id) then raise exception 'Accès refusé' using errcode='42501';end if;
 if not exists(select 1 from public.schools where id=p_school_id) then raise exception 'École introuvable';end if;
 insert into public.school_branding(school_id) values(p_school_id) on conflict do nothing;
 select * into v_row from public.school_branding where school_id=p_school_id for update;
 if p_action='get' then
   return jsonb_build_object('school_id',p_school_id,'draft',v_row.draft,'published',v_row.published,'version',v_row.version,'published_at',v_row.published_at);
 elsif p_action='save_draft' then
   if jsonb_typeof(p_brand)<>'object' then raise exception 'Configuration invalide';end if;
   if (select count(*) from jsonb_object_keys(p_brand))<>3 or not (p_brand ?& array['primary_color','secondary_color','logo_path']) then raise exception 'Champs inattendus';end if;
   v_primary:=p_brand->>'primary_color';v_secondary:=p_brand->>'secondary_color';v_logo:=p_brand->>'logo_path';
   if v_primary !~ '^#[0-9A-Fa-f]{6}$' or v_secondary !~ '^#[0-9A-Fa-f]{6}$' then raise exception 'Couleurs invalides';end if;
   if v_logo is not null and v_logo<>'' and v_logo !~ ('^'||p_school_id::text||'/[a-f0-9-]{36}[.](png|jpg|jpeg|webp)$') then raise exception 'Logo non autorisé';end if;
   v_brand:=jsonb_build_object('primary_color',upper(v_primary),'secondary_color',upper(v_secondary),'logo_path',coalesce(v_logo,''));
   update public.school_branding set draft=v_brand,updated_at=now(),updated_by=auth.uid() where school_id=p_school_id returning * into v_row;
 elsif p_action='publish' then
   if not (v_row.draft ?& array['primary_color','secondary_color','logo_path']) then raise exception 'Enregistrez le brouillon avant publication';end if;
   v_before:=v_row.published;
   update public.school_branding set published=draft,version=version+1,published_at=now(),updated_at=now(),updated_by=auth.uid() where school_id=p_school_id returning * into v_row;
   update public.schools set primary_color=v_row.published->>'primary_color',secondary_color=v_row.published->>'secondary_color',
     logo_url=case when nullif(v_row.published->>'logo_path','') is null then null else 'https://jnqxiggbzpbrbuydvlwf.supabase.co/storage/v1/object/public/madrassaos-branding/'||(v_row.published->>'logo_path') end,updated_at=now()
   where id=p_school_id;
   insert into public.v2_platform_audit(actor_id,action,target_type,target_id,details)
   values(auth.uid(),'branding_publish','school',p_school_id::text,jsonb_build_object('previous',v_before,'published',v_row.published,'version',v_row.version));
 elsif p_action='reset_draft' then
   update public.school_branding set draft=published,updated_at=now(),updated_by=auth.uid() where school_id=p_school_id returning * into v_row;
 else raise exception 'Action inconnue';end if;
 return jsonb_build_object('school_id',p_school_id,'draft',v_row.draft,'published',v_row.published,'version',v_row.version,'published_at',v_row.published_at);
end $function$

```

#### Fonction sensible 64 — v3_branding_public(p_school_slug text)

- OID : 20791 ; propriétaire : postgres ; BYPASSRLS : true ; superuser : false.
- EXECUTE effectif : anon=true, authenticated=true, service_role=true.
- Configuration : `["search_path=\"\""]`.
- Contrôles repérés (indices textuels, pas preuve de dominance) : aucun motif reconnu ; vérifier appels indirects et contexte trigger.
- Mutation SQL repérée : non (appels indirects possibles).
- Évaluation : P0/P1 candidat : EXECUTE anon, vérifier nécessité publique et refus des mutations non autorisées. Vérifier divulgation de données et portée des résultats. Propriétaire privilégié : RLS ne constitue pas une protection suffisante.  search_path local présent ; vérifier schémas modifiables et pg_temp.

```sql
CREATE OR REPLACE FUNCTION public.v3_branding_public(p_school_slug text)
 RETURNS jsonb
 LANGUAGE plpgsql
 STABLE SECURITY DEFINER
 SET search_path TO ''
AS $function$
declare v_school public.schools;v_brand jsonb;v_version integer;
begin
 if p_school_slug is null or length(p_school_slug)>80 then return null;end if;
 select * into v_school from public.schools where slug=p_school_slug and is_active=true;
 if not found then return null;end if;
 select published,version into v_brand,v_version from public.school_branding where school_id=v_school.id;
 return jsonb_build_object('school_id',v_school.id,'school_name',v_school.name,'slug',v_school.slug,
   'primary_color',coalesce(v_brand->>'primary_color',v_school.primary_color,'#4165E8'),
   'secondary_color',coalesce(v_brand->>'secondary_color',v_school.secondary_color,'#17A98B'),
   'logo_url',case when nullif(v_brand->>'logo_path','') is not null then 'https://jnqxiggbzpbrbuydvlwf.supabase.co/storage/v1/object/public/madrassaos-branding/'||(v_brand->>'logo_path') else v_school.logo_url end,
   'version',coalesce(v_version,0));
end $function$

```

#### Fonction sensible 65 — v3_branding_validate_logo()

- OID : 20792 ; propriétaire : postgres ; BYPASSRLS : true ; superuser : false.
- EXECUTE effectif : anon=false, authenticated=false, service_role=true.
- Configuration : `["search_path=\"\""]`.
- Contrôles repérés (indices textuels, pas preuve de dominance) : `if v_path !~ ('^'||new.school_id::text||'/[a-f0-9-]{36}[.](png|jpg|jpeg|webp)$') then raise exception 'Chemin de logo invalide';end if;` ; `if not exists(select 1 from storage.objects o where o.bucket_id='madrassaos-branding' and o.name=v_path) then raise exception 'Le fichier du logo est introuvable';end if;`.
- Mutation SQL repérée : non (appels indirects possibles).
- Évaluation : Vérifier divulgation de données et portée des résultats. Propriétaire privilégié : RLS ne constitue pas une protection suffisante.  search_path local présent ; vérifier schémas modifiables et pg_temp.

```sql
CREATE OR REPLACE FUNCTION public.v3_branding_validate_logo()
 RETURNS trigger
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO ''
AS $function$
declare v_path text;
begin
 v_path:=new.draft->>'logo_path';
 if v_path is not null and v_path<>'' then
  if v_path !~ ('^'||new.school_id::text||'/[a-f0-9-]{36}[.](png|jpg|jpeg|webp)$') then raise exception 'Chemin de logo invalide';end if;
  if not exists(select 1 from storage.objects o where o.bucket_id='madrassaos-branding' and o.name=v_path) then raise exception 'Le fichier du logo est introuvable';end if;
 end if;
 return new;
end $function$

```

#### Fonction sensible 66 — v3_submit_saas_prospect(p_school_name text, p_contact_name text, p_contact_email text, p_contact_phone text, p_city text, p_notes text)

- OID : 20793 ; propriétaire : postgres ; BYPASSRLS : true ; superuser : false.
- EXECUTE effectif : anon=true, authenticated=true, service_role=true.
- Configuration : `["search_path=public"]`.
- Contrôles repérés (indices textuels, pas preuve de dominance) : `RAISE EXCEPTION 'Invalid prospect payload';`.
- Mutation SQL repérée : oui.
- Évaluation : P0/P1 candidat : EXECUTE anon, vérifier nécessité publique et refus des mutations non autorisées. Vérifier identité dérivée du JWT, autorisation avant mutation, cohérence des identifiants tenant, atomicité et appels indirects. Propriétaire privilégié : RLS ne constitue pas une protection suffisante.  search_path local présent ; vérifier schémas modifiables et pg_temp.

```sql
CREATE OR REPLACE FUNCTION public.v3_submit_saas_prospect(p_school_name text, p_contact_name text, p_contact_email text, p_contact_phone text DEFAULT NULL::text, p_city text DEFAULT NULL::text, p_notes text DEFAULT NULL::text)
 RETURNS uuid
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
DECLARE v_id UUID;
BEGIN
  IF length(trim(coalesce(p_school_name, ''))) < 2 OR length(trim(coalesce(p_contact_email, ''))) < 5 THEN
    RAISE EXCEPTION 'Invalid prospect payload';
  END IF;
  INSERT INTO public.saas_prospects (school_name, contact_name, contact_email, contact_phone, city, notes, stage)
  VALUES (trim(p_school_name), trim(p_contact_name), trim(p_contact_email), nullif(trim(p_contact_phone), ''), nullif(trim(p_city), ''), nullif(trim(p_notes), ''), 'lead')
  RETURNING id INTO v_id;
  RETURN v_id;
END;
$function$

```

#### Fonction sensible 67 — v4_direct_roles(p_school uuid, p_user uuid)

- OID : 22673 ; propriétaire : postgres ; BYPASSRLS : true ; superuser : false.
- EXECUTE effectif : anon=false, authenticated=false, service_role=true.
- Configuration : `["search_path=\"\""]`.
- Contrôles repérés (indices textuels, pas preuve de dominance) : aucun motif reconnu ; vérifier appels indirects et contexte trigger.
- Mutation SQL repérée : non (appels indirects possibles).
- Évaluation : Vérifier divulgation de données et portée des résultats. Propriétaire privilégié : RLS ne constitue pas une protection suffisante.  search_path local présent ; vérifier schémas modifiables et pg_temp.

```sql
CREATE OR REPLACE FUNCTION public.v4_direct_roles(p_school uuid, p_user uuid)
 RETURNS text[]
 LANGUAGE sql
 STABLE SECURITY DEFINER
 SET search_path TO ''
AS $function$
  SELECT COALESCE(array_agg(DISTINCT r) FILTER (WHERE r IS NOT NULL), '{}'::text[]) FROM (
    SELECT 'owner'::text AS r FROM public.schools s
     WHERE s.id = p_school AND s.owner_user_id = p_user
    UNION ALL
    SELECT sr.code FROM public.memberships m
      JOIN public.school_roles sr ON sr.id = m.role_id
     WHERE m.school_id = p_school AND m.user_id = p_user AND m.status = 'active'
    UNION ALL
    SELECT sm.role FROM public.school_memberships sm
     WHERE sm.school_id = p_school AND sm.user_id = p_user AND sm.status = 'active'
       AND sm.effective_from <= now() AND (sm.effective_to IS NULL OR sm.effective_to > now())
  ) x;
$function$

```

#### Fonction sensible 68 — v4_has_responsibility(p_school uuid, p_code text)

- OID : 22700 ; propriétaire : postgres ; BYPASSRLS : true ; superuser : false.
- EXECUTE effectif : anon=false, authenticated=true, service_role=true.
- Configuration : `["search_path=\"\""]`.
- Contrôles repérés (indices textuels, pas preuve de dominance) : `THEN public.v4_has_role(p_school, ARRAY(` ; `OR public.v4_has_role(p_school, ARRAY['owner'])` ; `ELSE public.v4_has_role(p_school, ARRAY['owner','director','pedagogic_director','school_admin','secretary'])`.
- Mutation SQL repérée : non (appels indirects possibles).
- Évaluation : Vérifier divulgation de données et portée des résultats. Propriétaire privilégié : RLS ne constitue pas une protection suffisante.  search_path local présent ; vérifier schémas modifiables et pg_temp.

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

#### Fonction sensible 69 — v4_has_role(p_school uuid, p_roles text[])

- OID : 22675 ; propriétaire : postgres ; BYPASSRLS : true ; superuser : false.
- EXECUTE effectif : anon=false, authenticated=true, service_role=true.
- Configuration : `["search_path=\"\""]`.
- Contrôles repérés (indices textuels, pas preuve de dominance) : `CREATE OR REPLACE FUNCTION public.v4_has_role(p_school uuid, p_roles text[])`.
- Mutation SQL repérée : non (appels indirects possibles).
- Évaluation : Vérifier divulgation de données et portée des résultats. Propriétaire privilégié : RLS ne constitue pas une protection suffisante.  search_path local présent ; vérifier schémas modifiables et pg_temp.

```sql
CREATE OR REPLACE FUNCTION public.v4_has_role(p_school uuid, p_roles text[])
 RETURNS boolean
 LANGUAGE sql
 STABLE SECURITY DEFINER
 SET search_path TO ''
AS $function$ SELECT public.v4_user_roles(p_school) && p_roles; $function$

```

#### Fonction sensible 70 — v4_is_management(p_school uuid)

- OID : 22677 ; propriétaire : postgres ; BYPASSRLS : true ; superuser : false.
- EXECUTE effectif : anon=false, authenticated=true, service_role=true.
- Configuration : `["search_path=\"\""]`.
- Contrôles repérés (indices textuels, pas preuve de dominance) : `AS $function$ SELECT public.v4_has_role(p_school, ARRAY['owner','director','pedagogic_director','school_admin']); $function$`.
- Mutation SQL repérée : non (appels indirects possibles).
- Évaluation : Vérifier divulgation de données et portée des résultats. Propriétaire privilégié : RLS ne constitue pas une protection suffisante.  search_path local présent ; vérifier schémas modifiables et pg_temp.

```sql
CREATE OR REPLACE FUNCTION public.v4_is_management(p_school uuid)
 RETURNS boolean
 LANGUAGE sql
 STABLE SECURITY DEFINER
 SET search_path TO ''
AS $function$ SELECT public.v4_has_role(p_school, ARRAY['owner','director','pedagogic_director','school_admin']); $function$

```

#### Fonction sensible 71 — v4_is_member(p_school uuid)

- OID : 22676 ; propriétaire : postgres ; BYPASSRLS : true ; superuser : false.
- EXECUTE effectif : anon=false, authenticated=true, service_role=true.
- Configuration : `["search_path=\"\""]`.
- Contrôles repérés (indices textuels, pas preuve de dominance) : `CREATE OR REPLACE FUNCTION public.v4_is_member(p_school uuid)`.
- Mutation SQL repérée : non (appels indirects possibles).
- Évaluation : Vérifier divulgation de données et portée des résultats. Propriétaire privilégié : RLS ne constitue pas une protection suffisante.  search_path local présent ; vérifier schémas modifiables et pg_temp.

```sql
CREATE OR REPLACE FUNCTION public.v4_is_member(p_school uuid)
 RETURNS boolean
 LANGUAGE sql
 STABLE SECURITY DEFINER
 SET search_path TO ''
AS $function$ SELECT cardinality(public.v4_user_roles(p_school)) > 0; $function$

```

#### Fonction sensible 72 — v4_is_office_staff(p_school uuid)

- OID : 22678 ; propriétaire : postgres ; BYPASSRLS : true ; superuser : false.
- EXECUTE effectif : anon=false, authenticated=true, service_role=true.
- Configuration : `["search_path=\"\""]`.
- Contrôles repérés (indices textuels, pas preuve de dominance) : `AS $function$ SELECT public.v4_has_role(p_school, ARRAY['owner','director','pedagogic_director','school_admin','secretary','admissions','finance','services','staff']); $function$`.
- Mutation SQL repérée : non (appels indirects possibles).
- Évaluation : Vérifier divulgation de données et portée des résultats. Propriétaire privilégié : RLS ne constitue pas une protection suffisante.  search_path local présent ; vérifier schémas modifiables et pg_temp.

```sql
CREATE OR REPLACE FUNCTION public.v4_is_office_staff(p_school uuid)
 RETURNS boolean
 LANGUAGE sql
 STABLE SECURITY DEFINER
 SET search_path TO ''
AS $function$ SELECT public.v4_has_role(p_school, ARRAY['owner','director','pedagogic_director','school_admin','secretary','admissions','finance','services','staff']); $function$

```

#### Fonction sensible 73 — v4_module_enabled(p_school uuid, p_code text)

- OID : 22681 ; propriétaire : postgres ; BYPASSRLS : true ; superuser : false.
- EXECUTE effectif : anon=false, authenticated=true, service_role=true.
- Configuration : `["search_path=\"\""]`.
- Contrôles repérés (indices textuels, pas preuve de dominance) : aucun motif reconnu ; vérifier appels indirects et contexte trigger.
- Mutation SQL repérée : non (appels indirects possibles).
- Évaluation : Vérifier divulgation de données et portée des résultats. Propriétaire privilégié : RLS ne constitue pas une protection suffisante.  search_path local présent ; vérifier schémas modifiables et pg_temp.

```sql
CREATE OR REPLACE FUNCTION public.v4_module_enabled(p_school uuid, p_code text)
 RETURNS boolean
 LANGUAGE sql
 STABLE SECURITY DEFINER
 SET search_path TO ''
AS $function$
  SELECT EXISTS (
    SELECT 1 FROM public.schools s
     WHERE s.id = p_school
       AND p_code = ANY (s.enabled_modules)
       AND s.status IN ('active', 'trial')
  );
$function$

```

#### Fonction sensible 74 — v4_roles_for_policy(p_school uuid, p_user uuid)

- OID : 23346 ; propriétaire : postgres ; BYPASSRLS : true ; superuser : false.
- EXECUTE effectif : anon=false, authenticated=true, service_role=true.
- Configuration : `["search_path=\"\""]`.
- Contrôles repérés (indices textuels, pas preuve de dominance) : aucun motif reconnu ; vérifier appels indirects et contexte trigger.
- Mutation SQL repérée : non (appels indirects possibles).
- Évaluation : Vérifier divulgation de données et portée des résultats. Propriétaire privilégié : RLS ne constitue pas une protection suffisante.  search_path local présent ; vérifier schémas modifiables et pg_temp.

```sql
CREATE OR REPLACE FUNCTION public.v4_roles_for_policy(p_school uuid, p_user uuid)
 RETURNS text[]
 LANGUAGE sql
 STABLE SECURITY DEFINER
 SET search_path TO ''
AS $function$
  SELECT public.v4_direct_roles(p_school, p_user);
$function$

```

#### Fonction sensible 75 — v4_teacher_can(p_school uuid, p_class uuid, p_subject uuid)

- OID : 22679 ; propriétaire : postgres ; BYPASSRLS : true ; superuser : false.
- EXECUTE effectif : anon=false, authenticated=true, service_role=true.
- Configuration : `["search_path=\"\""]`.
- Contrôles repérés (indices textuels, pas preuve de dominance) : `SELECT public.is_platform_admin()` ; `public.v4_has_role(p_school, ARRAY['teacher']) AND p_class IS NOT NULL AND (` ; `WHERE m.school_id = p_school AND m.user_id = auth.uid() AND m.status = 'active'` ; `WHERE c.school_id = p_school AND c.class_id = p_class AND c.teacher_user_id = auth.uid()` ; `WHERE t.school_id = p_school AND t.class_id = p_class AND t.teacher_user_id = auth.uid()` ; `SELECT 1 FROM public.classes k WHERE k.id = p_class AND k.homeroom_teacher_id = auth.uid()`.
- Mutation SQL repérée : non (appels indirects possibles).
- Évaluation : Vérifier divulgation de données et portée des résultats. Propriétaire privilégié : RLS ne constitue pas une protection suffisante.  search_path local présent ; vérifier schémas modifiables et pg_temp.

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

#### Fonction sensible 76 — v4_teacher_sees_student(p_school uuid, p_student uuid)

- OID : 22680 ; propriétaire : postgres ; BYPASSRLS : true ; superuser : false.
- EXECUTE effectif : anon=false, authenticated=true, service_role=true.
- Configuration : `["search_path=\"\""]`.
- Contrôles repérés (indices textuels, pas preuve de dominance) : `SELECT public.v4_has_role(p_school, ARRAY['teacher']) AND (`.
- Mutation SQL repérée : non (appels indirects possibles).
- Évaluation : Vérifier divulgation de données et portée des résultats. Propriétaire privilégié : RLS ne constitue pas une protection suffisante.  search_path local présent ; vérifier schémas modifiables et pg_temp.

```sql
CREATE OR REPLACE FUNCTION public.v4_teacher_sees_student(p_school uuid, p_student uuid)
 RETURNS boolean
 LANGUAGE sql
 STABLE SECURITY DEFINER
 SET search_path TO ''
AS $function$
  SELECT public.v4_has_role(p_school, ARRAY['teacher']) AND (
    EXISTS (SELECT 1 FROM public.enrollments e
             WHERE e.student_id = p_student AND e.school_id = p_school
               AND public.v4_teacher_can(p_school, e.class_id, NULL))
    OR EXISTS (SELECT 1 FROM public.students s
             WHERE s.id = p_student AND s.class_id IS NOT NULL
               AND public.v4_teacher_can(p_school, s.class_id, NULL))
  );
$function$

```

#### Fonction sensible 77 — v4_user_roles(p_school uuid)

- OID : 22674 ; propriétaire : postgres ; BYPASSRLS : true ; superuser : false.
- EXECUTE effectif : anon=false, authenticated=true, service_role=true.
- Configuration : `["search_path=\"\""]`.
- Contrôles repérés (indices textuels, pas preuve de dominance) : `SELECT unnest(public.v4_direct_roles(p_school, auth.uid())) AS r` ; `CROSS JOIN LATERAL unnest(d.granted_permissions) AS g` ; `AND d.delegate_user_id = auth.uid()` ; `AND cardinality(public.v4_direct_roles(p_school, auth.uid())) > 0`.
- Mutation SQL repérée : non (appels indirects possibles).
- Évaluation : Vérifier divulgation de données et portée des résultats. Propriétaire privilégié : RLS ne constitue pas une protection suffisante.  search_path local présent ; vérifier schémas modifiables et pg_temp.

```sql
CREATE OR REPLACE FUNCTION public.v4_user_roles(p_school uuid)
 RETURNS text[]
 LANGUAGE sql
 STABLE SECURITY DEFINER
 SET search_path TO ''
AS $function$
  SELECT COALESCE(array_agg(DISTINCT r) FILTER (WHERE r IS NOT NULL), '{}'::text[]) FROM (
    SELECT unnest(public.v4_direct_roles(p_school, auth.uid())) AS r
    UNION ALL
    -- Delegated roles: only ACTIVE, started, NOT expired delegations, and only
    -- roles that the delegator still holds directly (no transitive delegation).
    SELECT regexp_replace(g, '^role:', '')
      FROM public.delegations d
      CROSS JOIN LATERAL unnest(d.granted_permissions) AS g
     WHERE d.school_id = p_school
       AND d.delegate_user_id = auth.uid()
       AND cardinality(public.v4_direct_roles(p_school, auth.uid())) > 0
       AND lower(btrim(regexp_replace(g, '^role:', ''))) NOT IN ('owner','super_admin')
       AND d.status = 'active'
       AND d.starts_at <= now()
       AND d.ends_at > now()
       AND regexp_replace(g, '^role:', '') = ANY (public.v4_direct_roles(p_school, d.delegator_user_id))
  ) x;
$function$

```

### Synthèse D

EXECUTE anon : sms_create_school_invoice, v3_branding_public, v3_submit_saas_prospect. Priorité P0 : vérifier sms_create_school_invoice et toute mutation financière accessible sans identité ; P1 : vérifier limitation et abus de v3_submit_saas_prospect ; P2 : vérifier minimisation de v3_branding_public si publication intentionnelle. Ne révoquer aucun grant sans cartographie des dépendances et tests. Les helpers RLS et triggers nécessitent une analyse distincte des RPC métier. Recommandation : autorité canonique, contrôle explicite du tenant, paramètres non fiables, search_path durci, EXECUTE minimal par signature, tests JWT négatifs. Analyse de flux exhaustive et tests non réalisés.

## 5. REF-004-E — Grants, PostgREST, Storage et Auth

### 5.1 Privilèges effectifs PostgreSQL

315 couples relation/rôle ; inclut privilèges hérités. Ne prouve pas exposition HTTP ni accès aux lignes. Les grants de colonnes, séquences et ACL par défaut restent à vérifier.

| Schéma | Relation | Type | RLS | FORCE | Rôle | Privilèges | Options |
|---|---|---|---|---|---|---|---|
| public | academic_years | r | true | false | anon | [] | null |
| public | academic_years | r | true | false | service_role | ["SELECT","INSERT","UPDATE","DELETE","TRUNCATE","REFERENCES","TRIGGER"] | null |
| public | academic_years | r | true | false | authenticated | ["SELECT"] | null |
| public | admissions | r | true | false | anon | [] | null |
| public | admissions | r | true | false | service_role | ["SELECT","INSERT","UPDATE","DELETE","TRUNCATE","REFERENCES","TRIGGER"] | null |
| public | admissions | r | true | false | authenticated | ["SELECT","INSERT","UPDATE","DELETE","REFERENCES","TRIGGER"] | null |
| public | announcement_targets | r | true | false | anon | [] | null |
| public | announcement_targets | r | true | false | service_role | ["SELECT","INSERT","UPDATE","DELETE","TRUNCATE","REFERENCES","TRIGGER"] | null |
| public | announcement_targets | r | true | false | authenticated | ["SELECT","INSERT","UPDATE","DELETE","REFERENCES","TRIGGER"] | null |
| public | announcements | r | true | false | anon | [] | null |
| public | announcements | r | true | false | service_role | ["SELECT","INSERT","UPDATE","DELETE","TRUNCATE","REFERENCES","TRIGGER"] | null |
| public | announcements | r | true | false | authenticated | ["SELECT","INSERT","UPDATE","DELETE","REFERENCES","TRIGGER"] | null |
| public | approval_requests | r | true | false | service_role | ["SELECT","INSERT","UPDATE","DELETE","TRUNCATE","REFERENCES","TRIGGER"] | null |
| public | approval_requests | r | true | false | authenticated | ["SELECT","INSERT","UPDATE","DELETE","REFERENCES","TRIGGER"] | null |
| public | approval_requests | r | true | false | anon | [] | null |
| public | attendance | r | true | false | authenticated | ["SELECT","INSERT","UPDATE","DELETE","REFERENCES","TRIGGER"] | null |
| public | attendance | r | true | false | service_role | ["SELECT","INSERT","UPDATE","DELETE","TRUNCATE","REFERENCES","TRIGGER"] | null |
| public | attendance | r | true | false | anon | [] | null |
| public | attendance_justifications | r | true | false | authenticated | ["SELECT","INSERT","UPDATE","DELETE","REFERENCES","TRIGGER"] | null |
| public | attendance_justifications | r | true | false | service_role | ["SELECT","INSERT","UPDATE","DELETE","TRUNCATE","REFERENCES","TRIGGER"] | null |
| public | attendance_justifications | r | true | false | anon | [] | null |
| public | attendance_records | r | true | false | authenticated | ["SELECT","INSERT","UPDATE","DELETE","REFERENCES","TRIGGER"] | null |
| public | attendance_records | r | true | false | anon | [] | null |
| public | attendance_records | r | true | false | service_role | ["SELECT","INSERT","UPDATE","DELETE","TRUNCATE","REFERENCES","TRIGGER"] | null |
| public | audit_logs | r | true | false | authenticated | ["SELECT","INSERT","UPDATE","DELETE","REFERENCES","TRIGGER"] | null |
| public | audit_logs | r | true | false | anon | [] | null |
| public | audit_logs | r | true | false | service_role | ["SELECT","INSERT","UPDATE","DELETE","TRUNCATE","REFERENCES","TRIGGER"] | null |
| public | bus_assignments | r | true | false | anon | [] | null |
| public | bus_assignments | r | true | false | authenticated | ["SELECT","INSERT","UPDATE","DELETE","REFERENCES","TRIGGER"] | null |
| public | bus_assignments | r | true | false | service_role | ["SELECT","INSERT","UPDATE","DELETE","TRUNCATE","REFERENCES","TRIGGER"] | null |
| public | bus_lines | r | true | false | anon | [] | null |
| public | bus_lines | r | true | false | authenticated | ["SELECT","INSERT","UPDATE","DELETE","REFERENCES","TRIGGER"] | null |
| public | bus_lines | r | true | false | service_role | ["SELECT","INSERT","UPDATE","DELETE","TRUNCATE","REFERENCES","TRIGGER"] | null |
| public | bus_stops | r | true | false | anon | [] | null |
| public | bus_stops | r | true | false | authenticated | ["SELECT","INSERT","UPDATE","DELETE","REFERENCES","TRIGGER"] | null |
| public | bus_stops | r | true | false | service_role | ["SELECT","INSERT","UPDATE","DELETE","TRUNCATE","REFERENCES","TRIGGER"] | null |
| public | canteen_attendance | r | true | false | authenticated | ["SELECT","INSERT","UPDATE","DELETE","REFERENCES","TRIGGER"] | null |
| public | canteen_attendance | r | true | false | anon | [] | null |
| public | canteen_attendance | r | true | false | service_role | ["SELECT","INSERT","UPDATE","DELETE","TRUNCATE","REFERENCES","TRIGGER"] | null |
| public | canteen_menus | r | true | false | anon | [] | null |
| public | canteen_menus | r | true | false | service_role | ["SELECT","INSERT","UPDATE","DELETE","TRUNCATE","REFERENCES","TRIGGER"] | null |
| public | canteen_menus | r | true | false | authenticated | ["SELECT","INSERT","UPDATE","DELETE","REFERENCES","TRIGGER"] | null |
| public | canteen_plans | r | true | false | anon | [] | null |
| public | canteen_plans | r | true | false | authenticated | ["SELECT","INSERT","UPDATE","DELETE","REFERENCES","TRIGGER"] | null |
| public | canteen_plans | r | true | false | service_role | ["SELECT","INSERT","UPDATE","DELETE","TRUNCATE","REFERENCES","TRIGGER"] | null |
| public | canteen_reservations | r | true | false | anon | [] | null |
| public | canteen_reservations | r | true | false | authenticated | ["SELECT","INSERT","UPDATE","DELETE","REFERENCES","TRIGGER"] | null |
| public | canteen_reservations | r | true | false | service_role | ["SELECT","INSERT","UPDATE","DELETE","TRUNCATE","REFERENCES","TRIGGER"] | null |
| public | class_subject_coefficients | r | true | false | anon | [] | null |
| public | class_subject_coefficients | r | true | false | authenticated | ["SELECT","INSERT","UPDATE","DELETE","REFERENCES","TRIGGER"] | null |
| public | class_subject_coefficients | r | true | false | service_role | ["SELECT","INSERT","UPDATE","DELETE","TRUNCATE","REFERENCES","TRIGGER"] | null |
| public | class_subjects | r | true | false | anon | [] | null |
| public | class_subjects | r | true | false | authenticated | ["SELECT","REFERENCES","TRIGGER"] | null |
| public | class_subjects | r | true | false | service_role | ["SELECT","INSERT","UPDATE","DELETE","TRUNCATE","REFERENCES","TRIGGER"] | null |
| public | classes | r | true | false | anon | [] | null |
| public | classes | r | true | false | authenticated | ["SELECT","INSERT","UPDATE","DELETE","REFERENCES","TRIGGER"] | null |
| public | classes | r | true | false | service_role | ["SELECT","INSERT","UPDATE","DELETE","TRUNCATE","REFERENCES","TRIGGER"] | null |
| public | competency_assessments | r | true | false | anon | [] | null |
| public | competency_assessments | r | true | false | authenticated | ["SELECT","INSERT","UPDATE","DELETE","REFERENCES","TRIGGER"] | null |
| public | competency_assessments | r | true | false | service_role | ["SELECT","INSERT","UPDATE","DELETE","TRUNCATE","REFERENCES","TRIGGER"] | null |
| public | delegations | r | true | false | anon | [] | null |
| public | delegations | r | true | false | authenticated | ["SELECT","INSERT","UPDATE","DELETE","REFERENCES","TRIGGER"] | null |
| public | delegations | r | true | false | service_role | ["SELECT","INSERT","UPDATE","DELETE","TRUNCATE","REFERENCES","TRIGGER"] | null |
| public | discipline_events | r | true | false | anon | [] | null |
| public | discipline_events | r | true | false | authenticated | ["SELECT","INSERT","UPDATE","DELETE","REFERENCES","TRIGGER"] | null |
| public | discipline_events | r | true | false | service_role | ["SELECT","INSERT","UPDATE","DELETE","TRUNCATE","REFERENCES","TRIGGER"] | null |
| public | enrollments | r | true | false | anon | [] | null |
| public | enrollments | r | true | false | authenticated | ["SELECT","INSERT","UPDATE","DELETE","REFERENCES","TRIGGER"] | null |
| public | enrollments | r | true | false | service_role | ["SELECT","INSERT","UPDATE","DELETE","TRUNCATE","REFERENCES","TRIGGER"] | null |
| public | evaluations | r | true | false | anon | [] | null |
| public | evaluations | r | true | false | authenticated | ["SELECT","REFERENCES","TRIGGER"] | null |
| public | evaluations | r | true | false | service_role | ["SELECT","INSERT","UPDATE","DELETE","TRUNCATE","REFERENCES","TRIGGER"] | null |
| public | fee_class_prices | r | true | false | anon | [] | null |
| public | fee_class_prices | r | true | false | authenticated | ["SELECT","INSERT","UPDATE","DELETE","REFERENCES","TRIGGER"] | null |
| public | fee_class_prices | r | true | false | service_role | ["SELECT","INSERT","UPDATE","DELETE","TRUNCATE","REFERENCES","TRIGGER"] | null |
| public | fee_types | r | true | false | anon | [] | null |
| public | fee_types | r | true | false | authenticated | ["SELECT","REFERENCES","TRIGGER"] | null |
| public | fee_types | r | true | false | service_role | ["SELECT","INSERT","UPDATE","DELETE","TRUNCATE","REFERENCES","TRIGGER"] | null |
| public | grade_entries | r | true | false | authenticated | ["SELECT","INSERT","UPDATE","DELETE","REFERENCES","TRIGGER"] | null |
| public | grade_entries | r | true | false | anon | [] | null |
| public | grade_entries | r | true | false | service_role | ["SELECT","INSERT","UPDATE","DELETE","TRUNCATE","REFERENCES","TRIGGER"] | null |
| public | grades | r | true | false | anon | [] | null |
| public | grades | r | true | false | authenticated | ["SELECT","REFERENCES","TRIGGER"] | null |
| public | grades | r | true | false | service_role | ["SELECT","INSERT","UPDATE","DELETE","TRUNCATE","REFERENCES","TRIGGER"] | null |
| public | guardian_relationships | r | true | false | service_role | ["SELECT","INSERT","UPDATE","DELETE","TRUNCATE","REFERENCES","TRIGGER"] | null |
| public | guardian_relationships | r | true | false | anon | [] | null |
| public | guardian_relationships | r | true | false | authenticated | ["SELECT"] | null |
| public | guardians | r | true | false | authenticated | ["SELECT","INSERT","UPDATE","DELETE","REFERENCES","TRIGGER"] | null |
| public | guardians | r | true | false | anon | [] | null |
| public | guardians | r | true | false | service_role | ["SELECT","INSERT","UPDATE","DELETE","TRUNCATE","REFERENCES","TRIGGER"] | null |
| public | homework_assignments | r | true | false | authenticated | ["SELECT","INSERT","UPDATE","DELETE","REFERENCES","TRIGGER"] | null |
| public | homework_assignments | r | true | false | anon | [] | null |
| public | homework_assignments | r | true | false | service_role | ["SELECT","INSERT","UPDATE","DELETE","TRUNCATE","REFERENCES","TRIGGER"] | null |
| public | homework_submissions | r | true | false | service_role | ["SELECT","INSERT","UPDATE","DELETE","TRUNCATE","REFERENCES","TRIGGER"] | null |
| public | homework_submissions | r | true | false | authenticated | ["SELECT","INSERT","UPDATE","DELETE","REFERENCES","TRIGGER"] | null |
| public | homework_submissions | r | true | false | anon | [] | null |
| public | hr_employees | r | true | false | service_role | ["SELECT","INSERT","UPDATE","DELETE","TRUNCATE","REFERENCES","TRIGGER"] | null |
| public | hr_employees | r | true | false | authenticated | ["SELECT","INSERT","UPDATE","DELETE","REFERENCES","TRIGGER"] | null |
| public | hr_employees | r | true | false | anon | [] | null |
| public | hr_leaves | r | true | false | service_role | ["SELECT","INSERT","UPDATE","DELETE","TRUNCATE","REFERENCES","TRIGGER"] | null |
| public | hr_leaves | r | true | false | authenticated | ["SELECT","INSERT","UPDATE","DELETE","REFERENCES","TRIGGER"] | null |
| public | hr_leaves | r | true | false | anon | [] | null |
| public | invoices | r | true | false | anon | [] | null |
| public | invoices | r | true | false | service_role | ["SELECT","INSERT","UPDATE","DELETE","TRUNCATE","REFERENCES","TRIGGER"] | null |
| public | invoices | r | true | false | authenticated | ["SELECT","REFERENCES","TRIGGER"] | null |
| public | legal_articles | r | true | false | service_role | ["SELECT","INSERT","UPDATE","DELETE","TRUNCATE","REFERENCES","TRIGGER"] | null |
| public | legal_articles | r | true | false | authenticated | ["SELECT","INSERT","UPDATE","DELETE","REFERENCES","TRIGGER"] | null |
| public | legal_articles | r | true | false | anon | [] | null |
| public | library_books | r | true | false | anon | [] | null |
| public | library_books | r | true | false | service_role | ["SELECT","INSERT","UPDATE","DELETE","TRUNCATE","REFERENCES","TRIGGER"] | null |
| public | library_books | r | true | false | authenticated | ["SELECT","INSERT","UPDATE","DELETE","REFERENCES","TRIGGER"] | null |
| public | library_loans | r | true | false | anon | [] | null |
| public | library_loans | r | true | false | authenticated | ["SELECT","INSERT","UPDATE","DELETE","REFERENCES","TRIGGER"] | null |
| public | library_loans | r | true | false | service_role | ["SELECT","INSERT","UPDATE","DELETE","TRUNCATE","REFERENCES","TRIGGER"] | null |
| public | massar_import_batches | r | true | false | anon | [] | null |
| public | massar_import_batches | r | true | false | authenticated | ["SELECT","INSERT","UPDATE","DELETE","REFERENCES","TRIGGER"] | null |
| public | massar_import_batches | r | true | false | service_role | ["SELECT","INSERT","UPDATE","DELETE","TRUNCATE","REFERENCES","TRIGGER"] | null |
| public | memberships | r | true | false | service_role | ["SELECT","INSERT","UPDATE","DELETE","TRUNCATE","REFERENCES","TRIGGER"] | null |
| public | memberships | r | true | false | anon | [] | null |
| public | memberships | r | true | false | authenticated | ["SELECT","INSERT","UPDATE","DELETE","REFERENCES","TRIGGER"] | null |
| public | messages | r | true | false | authenticated | ["SELECT","INSERT","UPDATE","DELETE","REFERENCES","TRIGGER"] | null |
| public | messages | r | true | false | anon | [] | null |
| public | messages | r | true | false | service_role | ["SELECT","INSERT","UPDATE","DELETE","TRUNCATE","REFERENCES","TRIGGER"] | null |
| public | modules | r | true | false | authenticated | ["SELECT","REFERENCES","TRIGGER"] | null |
| public | modules | r | true | false | anon | [] | null |
| public | modules | r | true | false | service_role | ["SELECT","INSERT","UPDATE","DELETE","TRUNCATE","REFERENCES","TRIGGER"] | null |
| public | notifications_log | r | true | false | authenticated | ["SELECT","INSERT","UPDATE","DELETE","REFERENCES","TRIGGER"] | null |
| public | notifications_log | r | true | false | anon | [] | null |
| public | notifications_log | r | true | false | service_role | ["SELECT","INSERT","UPDATE","DELETE","TRUNCATE","REFERENCES","TRIGGER"] | null |
| public | payments | r | true | false | authenticated | ["SELECT","REFERENCES","TRIGGER"] | null |
| public | payments | r | true | false | service_role | ["SELECT","INSERT","UPDATE","DELETE","TRUNCATE","REFERENCES","TRIGGER"] | null |
| public | payments | r | true | false | anon | [] | null |
| public | platform_admins | r | true | false | service_role | ["SELECT","INSERT","UPDATE","DELETE","TRUNCATE","REFERENCES","TRIGGER"] | null |
| public | platform_admins | r | true | false | anon | [] | null |
| public | platform_admins | r | true | false | authenticated | ["SELECT","REFERENCES","TRIGGER"] | null |
| public | platform_billing_documents | r | true | false | authenticated | [] | null |
| public | platform_billing_documents | r | true | false | service_role | ["SELECT","INSERT","UPDATE","DELETE","TRUNCATE","REFERENCES","TRIGGER"] | null |
| public | platform_billing_documents | r | true | false | anon | [] | null |
| public | platform_plans | r | true | false | anon | [] | null |
| public | platform_plans | r | true | false | authenticated | ["SELECT"] | null |
| public | platform_plans | r | true | false | service_role | ["SELECT","INSERT","UPDATE","DELETE","TRUNCATE","REFERENCES","TRIGGER"] | null |
| public | platform_subscriptions | r | true | false | anon | [] | null |
| public | platform_subscriptions | r | true | false | authenticated | ["SELECT"] | null |
| public | platform_subscriptions | r | true | false | service_role | ["SELECT","INSERT","UPDATE","DELETE","TRUNCATE","REFERENCES","TRIGGER"] | null |
| public | profiles | r | true | false | service_role | ["SELECT","INSERT","UPDATE","DELETE","TRUNCATE","REFERENCES","TRIGGER"] | null |
| public | profiles | r | true | false | authenticated | ["SELECT","REFERENCES","TRIGGER"] | null |
| public | profiles | r | true | false | anon | [] | null |
| public | report_card_snapshots | r | true | false | anon | [] | null |
| public | report_card_snapshots | r | true | false | authenticated | ["SELECT","INSERT","UPDATE","DELETE","REFERENCES","TRIGGER"] | null |
| public | report_card_snapshots | r | true | false | service_role | ["SELECT","INSERT","UPDATE","DELETE","TRUNCATE","REFERENCES","TRIGGER"] | null |
| public | role_permissions | r | true | false | anon | [] | null |
| public | role_permissions | r | true | false | authenticated | ["SELECT","INSERT","UPDATE","DELETE","REFERENCES","TRIGGER"] | null |
| public | role_permissions | r | true | false | service_role | ["SELECT","INSERT","UPDATE","DELETE","TRUNCATE","REFERENCES","TRIGGER"] | null |
| public | rooms | r | true | false | service_role | ["SELECT","INSERT","UPDATE","DELETE","TRUNCATE","REFERENCES","TRIGGER"] | null |
| public | rooms | r | true | false | anon | [] | null |
| public | rooms | r | true | false | authenticated | ["SELECT","INSERT","UPDATE","DELETE","REFERENCES","TRIGGER"] | null |
| public | saas_commercial_agreements | r | true | false | service_role | ["SELECT","INSERT","UPDATE","DELETE","TRUNCATE","REFERENCES","TRIGGER"] | null |
| public | saas_commercial_agreements | r | true | false | anon | ["SELECT","INSERT","UPDATE","DELETE","TRUNCATE","REFERENCES","TRIGGER"] | null |
| public | saas_commercial_agreements | r | true | false | authenticated | ["SELECT","INSERT","UPDATE","DELETE","REFERENCES","TRIGGER"] | null |
| public | saas_invitation_send_reservations | r | true | false | service_role | ["SELECT","INSERT","UPDATE","DELETE","TRUNCATE","REFERENCES","TRIGGER"] | null |
| public | saas_invitation_send_reservations | r | true | false | authenticated | ["SELECT"] | null |
| public | saas_invitation_send_reservations | r | true | false | anon | [] | null |
| public | saas_invoices | r | true | false | authenticated | ["SELECT","REFERENCES","TRIGGER"] | null |
| public | saas_invoices | r | true | false | service_role | ["SELECT","INSERT","UPDATE","DELETE","TRUNCATE","REFERENCES","TRIGGER"] | null |
| public | saas_invoices | r | true | false | anon | [] | null |
| public | saas_owner_invitations | r | true | false | authenticated | ["SELECT","REFERENCES","TRIGGER"] | null |
| public | saas_owner_invitations | r | true | false | service_role | ["SELECT","INSERT","UPDATE","DELETE","TRUNCATE","REFERENCES","TRIGGER"] | null |
| public | saas_owner_invitations | r | true | false | anon | [] | null |
| public | saas_payments | r | true | false | service_role | ["SELECT","INSERT","UPDATE","DELETE","TRUNCATE","REFERENCES","TRIGGER"] | null |
| public | saas_payments | r | true | false | anon | [] | null |
| public | saas_payments | r | true | false | authenticated | ["SELECT","REFERENCES","TRIGGER"] | null |
| public | saas_plans | r | true | false | anon | ["SELECT"] | null |
| public | saas_plans | r | true | false | authenticated | ["SELECT","INSERT","UPDATE","DELETE","REFERENCES","TRIGGER"] | null |
| public | saas_plans | r | true | false | service_role | ["SELECT","INSERT","UPDATE","DELETE","TRUNCATE","REFERENCES","TRIGGER"] | null |
| public | saas_prospect_events | r | true | false | authenticated | ["SELECT","INSERT","UPDATE","DELETE","REFERENCES","TRIGGER"] | null |
| public | saas_prospect_events | r | true | false | anon | ["SELECT","INSERT","UPDATE","DELETE","TRUNCATE","REFERENCES","TRIGGER"] | null |
| public | saas_prospect_events | r | true | false | service_role | ["SELECT","INSERT","UPDATE","DELETE","TRUNCATE","REFERENCES","TRIGGER"] | null |
| public | saas_prospects | r | true | false | authenticated | ["SELECT","INSERT","UPDATE","DELETE","REFERENCES","TRIGGER"] | null |
| public | saas_prospects | r | true | false | anon | [] | null |
| public | saas_prospects | r | true | false | service_role | ["SELECT","INSERT","UPDATE","DELETE","TRUNCATE","REFERENCES","TRIGGER"] | null |
| public | saas_subscriptions | r | true | false | authenticated | ["SELECT","REFERENCES","TRIGGER"] | null |
| public | saas_subscriptions | r | true | false | service_role | ["SELECT","INSERT","UPDATE","DELETE","TRUNCATE","REFERENCES","TRIGGER"] | null |
| public | saas_subscriptions | r | true | false | anon | [] | null |
| public | saas_support_tickets | r | true | false | authenticated | ["SELECT","INSERT","UPDATE","DELETE","REFERENCES","TRIGGER"] | null |
| public | saas_support_tickets | r | true | false | service_role | ["SELECT","INSERT","UPDATE","DELETE","TRUNCATE","REFERENCES","TRIGGER"] | null |
| public | saas_support_tickets | r | true | false | anon | [] | null |
| public | school_branding | r | true | false | authenticated | [] | null |
| public | school_branding | r | true | false | service_role | ["SELECT","INSERT","UPDATE","DELETE","TRUNCATE","REFERENCES","TRIGGER"] | null |
| public | school_branding | r | true | false | anon | [] | null |
| public | school_cash_registers | r | true | false | service_role | ["SELECT","INSERT","UPDATE","DELETE","TRUNCATE","REFERENCES","TRIGGER"] | null |
| public | school_cash_registers | r | true | false | anon | [] | null |
| public | school_cash_registers | r | true | false | authenticated | ["SELECT","REFERENCES","TRIGGER"] | null |
| public | school_credit_counters | r | true | false | authenticated | ["SELECT","TRUNCATE","REFERENCES","TRIGGER"] | null |
| public | school_credit_counters | r | true | false | service_role | ["SELECT","INSERT","UPDATE","DELETE","TRUNCATE","REFERENCES","TRIGGER"] | null |
| public | school_credit_counters | r | true | false | anon | ["SELECT","TRUNCATE","REFERENCES","TRIGGER"] | null |
| public | school_document_grants | r | true | false | service_role | ["SELECT","INSERT","UPDATE","DELETE","TRUNCATE","REFERENCES","TRIGGER"] | null |
| public | school_document_grants | r | true | false | anon | ["SELECT","INSERT","UPDATE","DELETE","TRUNCATE","REFERENCES","TRIGGER"] | null |
| public | school_document_grants | r | true | false | authenticated | ["SELECT","INSERT","UPDATE","DELETE","TRUNCATE","REFERENCES","TRIGGER"] | null |
| public | school_documents | r | true | false | service_role | ["SELECT","INSERT","UPDATE","DELETE","TRUNCATE","REFERENCES","TRIGGER"] | null |
| public | school_documents | r | true | false | anon | [] | null |
| public | school_documents | r | true | false | authenticated | ["SELECT","INSERT","UPDATE","DELETE","REFERENCES","TRIGGER"] | null |
| public | school_expenses | r | true | false | service_role | ["SELECT","INSERT","UPDATE","DELETE","TRUNCATE","REFERENCES","TRIGGER"] | null |
| public | school_expenses | r | true | false | anon | [] | null |
| public | school_expenses | r | true | false | authenticated | ["SELECT","INSERT","UPDATE","DELETE","REFERENCES","TRIGGER"] | null |
| public | school_fee_schedules | r | true | false | service_role | ["SELECT","INSERT","UPDATE","DELETE","TRUNCATE","REFERENCES","TRIGGER"] | null |
| public | school_fee_schedules | r | true | false | anon | [] | null |
| public | school_fee_schedules | r | true | false | authenticated | ["SELECT","INSERT","UPDATE","DELETE","REFERENCES","TRIGGER"] | null |
| public | school_groups | r | true | false | authenticated | ["SELECT","INSERT","UPDATE","DELETE","REFERENCES","TRIGGER"] | null |
| public | school_groups | r | true | false | anon | [] | null |
| public | school_groups | r | true | false | service_role | ["SELECT","INSERT","UPDATE","DELETE","TRUNCATE","REFERENCES","TRIGGER"] | null |
| public | school_invoice_counters | r | true | false | anon | [] | null |
| public | school_invoice_counters | r | true | false | service_role | ["SELECT","INSERT","UPDATE","DELETE","TRUNCATE","REFERENCES","TRIGGER"] | null |
| public | school_invoice_counters | r | true | false | authenticated | [] | null |
| public | school_invoices | r | true | false | service_role | ["SELECT","INSERT","UPDATE","DELETE","TRUNCATE","REFERENCES","TRIGGER"] | null |
| public | school_invoices | r | true | false | anon | [] | null |
| public | school_invoices | r | true | false | authenticated | ["SELECT","REFERENCES","TRIGGER"] | null |
| public | school_membership_audit | r | true | false | service_role | ["SELECT","INSERT","UPDATE","DELETE","TRUNCATE","REFERENCES","TRIGGER"] | null |
| public | school_membership_audit | r | true | false | anon | [] | null |
| public | school_membership_audit | r | true | false | authenticated | [] | null |
| public | school_memberships | r | true | false | anon | [] | null |
| public | school_memberships | r | true | false | authenticated | ["SELECT"] | null |
| public | school_memberships | r | true | false | service_role | ["SELECT","INSERT","UPDATE","DELETE","TRUNCATE","REFERENCES","TRIGGER"] | null |
| public | school_modules | r | true | false | service_role | ["SELECT","INSERT","UPDATE","DELETE","TRUNCATE","REFERENCES","TRIGGER"] | null |
| public | school_modules | r | true | false | authenticated | ["SELECT","REFERENCES","TRIGGER"] | null |
| public | school_modules | r | true | false | anon | [] | null |
| public | school_payments | r | true | false | anon | [] | null |
| public | school_payments | r | true | false | authenticated | ["SELECT","REFERENCES","TRIGGER"] | null |
| public | school_payments | r | true | false | service_role | ["SELECT","INSERT","UPDATE","DELETE","TRUNCATE","REFERENCES","TRIGGER"] | null |
| public | school_roles | r | true | false | service_role | ["SELECT","INSERT","UPDATE","DELETE","TRUNCATE","REFERENCES","TRIGGER"] | null |
| public | school_roles | r | true | false | anon | [] | null |
| public | school_roles | r | true | false | authenticated | ["SELECT","INSERT","UPDATE","DELETE","REFERENCES","TRIGGER"] | null |
| public | school_scholarships | r | true | false | anon | [] | null |
| public | school_scholarships | r | true | false | authenticated | ["SELECT","INSERT","UPDATE","DELETE","REFERENCES","TRIGGER"] | null |
| public | school_scholarships | r | true | false | service_role | ["SELECT","INSERT","UPDATE","DELETE","TRUNCATE","REFERENCES","TRIGGER"] | null |
| public | school_tasks | r | true | false | anon | [] | null |
| public | school_tasks | r | true | false | authenticated | ["SELECT","INSERT","UPDATE","DELETE","REFERENCES","TRIGGER"] | null |
| public | school_tasks | r | true | false | service_role | ["SELECT","INSERT","UPDATE","DELETE","TRUNCATE","REFERENCES","TRIGGER"] | null |
| public | schools | r | true | false | anon | [] | null |
| public | schools | r | true | false | service_role | ["SELECT","INSERT","UPDATE","DELETE","TRUNCATE","REFERENCES","TRIGGER"] | null |
| public | schools | r | true | false | authenticated | ["SELECT","REFERENCES","TRIGGER"] | null |
| public | student_canteen_subscriptions | r | true | false | service_role | ["SELECT","INSERT","UPDATE","DELETE","TRUNCATE","REFERENCES","TRIGGER"] | null |
| public | student_canteen_subscriptions | r | true | false | anon | [] | null |
| public | student_canteen_subscriptions | r | true | false | authenticated | ["SELECT","INSERT","UPDATE","DELETE","REFERENCES","TRIGGER"] | null |
| public | student_enrollments | r | true | false | anon | [] | null |
| public | student_enrollments | r | true | false | service_role | ["SELECT","INSERT","UPDATE","DELETE","TRUNCATE","REFERENCES","TRIGGER"] | null |
| public | student_enrollments | r | true | false | authenticated | ["SELECT"] | null |
| public | student_guardians | r | true | false | anon | [] | null |
| public | student_guardians | r | true | false | service_role | ["SELECT","INSERT","UPDATE","DELETE","TRUNCATE","REFERENCES","TRIGGER"] | null |
| public | student_guardians | r | true | false | authenticated | ["SELECT","INSERT","UPDATE","DELETE","REFERENCES","TRIGGER"] | null |
| public | students | r | true | false | anon | [] | null |
| public | students | r | true | false | service_role | ["SELECT","INSERT","UPDATE","DELETE","TRUNCATE","REFERENCES","TRIGGER"] | null |
| public | students | r | true | false | authenticated | ["SELECT","INSERT","UPDATE","DELETE","REFERENCES","TRIGGER"] | null |
| public | subjects | r | true | false | anon | [] | null |
| public | subjects | r | true | false | service_role | ["SELECT","INSERT","UPDATE","DELETE","TRUNCATE","REFERENCES","TRIGGER"] | null |
| public | subjects | r | true | false | authenticated | ["SELECT","REFERENCES","TRIGGER"] | null |
| public | teachers | r | true | false | service_role | ["SELECT","INSERT","UPDATE","DELETE","TRUNCATE","REFERENCES","TRIGGER"] | null |
| public | teachers | r | true | false | authenticated | ["SELECT","REFERENCES","TRIGGER"] | null |
| public | teachers | r | true | false | anon | [] | null |
| public | timetable_slots | r | true | false | anon | [] | null |
| public | timetable_slots | r | true | false | service_role | ["SELECT","INSERT","UPDATE","DELETE","TRUNCATE","REFERENCES","TRIGGER"] | null |
| public | timetable_slots | r | true | false | authenticated | ["SELECT","INSERT","UPDATE","DELETE","REFERENCES","TRIGGER"] | null |
| public | transport_enrollments | r | true | false | authenticated | ["SELECT","INSERT","UPDATE","DELETE","REFERENCES","TRIGGER"] | null |
| public | transport_enrollments | r | true | false | service_role | ["SELECT","INSERT","UPDATE","DELETE","TRUNCATE","REFERENCES","TRIGGER"] | null |
| public | transport_enrollments | r | true | false | anon | [] | null |
| public | transport_routes | r | true | false | authenticated | ["SELECT","INSERT","UPDATE","DELETE","REFERENCES","TRIGGER"] | null |
| public | transport_routes | r | true | false | service_role | ["SELECT","INSERT","UPDATE","DELETE","TRUNCATE","REFERENCES","TRIGGER"] | null |
| public | transport_routes | r | true | false | anon | [] | null |
| public | user_modules | r | true | false | authenticated | ["SELECT","INSERT","UPDATE","DELETE","REFERENCES","TRIGGER"] | null |
| public | user_modules | r | true | false | service_role | ["SELECT","INSERT","UPDATE","DELETE","TRUNCATE","REFERENCES","TRIGGER"] | null |
| public | user_modules | r | true | false | anon | [] | null |
| public | user_profiles | r | true | false | service_role | ["SELECT","INSERT","UPDATE","DELETE","TRUNCATE","REFERENCES","TRIGGER"] | null |
| public | user_profiles | r | true | false | anon | [] | null |
| public | user_profiles | r | true | false | authenticated | ["SELECT","REFERENCES","TRIGGER"] | null |
| public | v1_grade_revisions | r | true | false | service_role | ["SELECT","INSERT","UPDATE","DELETE","TRUNCATE","REFERENCES","TRIGGER"] | null |
| public | v1_grade_revisions | r | true | false | anon | [] | null |
| public | v1_grade_revisions | r | true | false | authenticated | ["SELECT"] | null |
| public | v1_platform_school_audit | r | true | false | service_role | ["SELECT","INSERT","UPDATE","DELETE","TRUNCATE","REFERENCES","TRIGGER"] | null |
| public | v1_platform_school_audit | r | true | false | authenticated | [] | null |
| public | v1_platform_school_audit | r | true | false | anon | [] | null |
| public | v2_platform_audit | r | true | false | authenticated | [] | null |
| public | v2_platform_audit | r | true | false | service_role | ["SELECT","INSERT","UPDATE","DELETE","TRUNCATE","REFERENCES","TRIGGER"] | null |
| public | v2_platform_audit | r | true | false | anon | [] | null |
| public | v4_school_responsibilities | r | true | false | anon | ["SELECT","INSERT","UPDATE","DELETE","TRUNCATE","REFERENCES","TRIGGER"] | null |
| public | v4_school_responsibilities | r | true | false | authenticated | ["SELECT","INSERT","UPDATE","DELETE","REFERENCES","TRIGGER"] | null |
| public | v4_school_responsibilities | r | true | false | service_role | ["SELECT","INSERT","UPDATE","DELETE","TRUNCATE","REFERENCES","TRIGGER"] | null |
| storage | bucket_lifecycle_states | r | true | false | service_role | ["SELECT","INSERT","UPDATE","DELETE","TRUNCATE","REFERENCES","TRIGGER"] | null |
| storage | bucket_lifecycle_states | r | true | false | anon | [] | null |
| storage | bucket_lifecycle_states | r | true | false | authenticated | [] | null |
| storage | buckets | r | true | false | anon | ["SELECT","INSERT","UPDATE","DELETE"] | null |
| storage | buckets | r | true | false | service_role | ["SELECT","INSERT","UPDATE","DELETE","TRUNCATE","REFERENCES","TRIGGER"] | null |
| storage | buckets | r | true | false | authenticated | ["SELECT","INSERT","UPDATE","DELETE"] | null |
| storage | buckets_analytics | r | true | false | anon | ["SELECT","INSERT","UPDATE","DELETE"] | null |
| storage | buckets_analytics | r | true | false | authenticated | ["SELECT","INSERT","UPDATE","DELETE"] | null |
| storage | buckets_analytics | r | true | false | service_role | ["SELECT","INSERT","UPDATE","DELETE","TRUNCATE","REFERENCES","TRIGGER"] | null |
| storage | buckets_vectors | r | true | false | anon | ["SELECT"] | null |
| storage | buckets_vectors | r | true | false | service_role | ["SELECT"] | null |
| storage | buckets_vectors | r | true | false | authenticated | ["SELECT"] | null |
| storage | lifecycle_abandoned_artifacts | r | true | false | authenticated | [] | null |
| storage | lifecycle_abandoned_artifacts | r | true | false | anon | [] | null |
| storage | lifecycle_abandoned_artifacts | r | true | false | service_role | ["SELECT","INSERT","UPDATE","DELETE","TRUNCATE","REFERENCES","TRIGGER"] | null |
| storage | migrations | r | true | false | service_role | [] | null |
| storage | migrations | r | true | false | anon | [] | null |
| storage | migrations | r | true | false | authenticated | [] | null |
| storage | objects | r | true | false | authenticated | ["SELECT","INSERT","UPDATE","DELETE"] | null |
| storage | objects | r | true | false | service_role | ["SELECT","INSERT","UPDATE","DELETE","TRUNCATE","REFERENCES","TRIGGER"] | null |
| storage | objects | r | true | false | anon | ["SELECT","INSERT","UPDATE","DELETE"] | null |
| storage | s3_multipart_uploads | r | true | false | service_role | ["SELECT","INSERT","UPDATE","DELETE","TRUNCATE","REFERENCES","TRIGGER"] | null |
| storage | s3_multipart_uploads | r | true | false | authenticated | ["SELECT"] | null |
| storage | s3_multipart_uploads | r | true | false | anon | ["SELECT"] | null |
| storage | s3_multipart_uploads_parts | r | true | false | service_role | ["SELECT","INSERT","UPDATE","DELETE","TRUNCATE","REFERENCES","TRIGGER"] | null |
| storage | s3_multipart_uploads_parts | r | true | false | authenticated | ["SELECT"] | null |
| storage | s3_multipart_uploads_parts | r | true | false | anon | ["SELECT"] | null |
| storage | vector_indexes | r | true | false | anon | ["SELECT"] | null |
| storage | vector_indexes | r | true | false | service_role | ["SELECT"] | null |
| storage | vector_indexes | r | true | false | authenticated | ["SELECT"] | null |

### 5.2 Schémas et accès PostgREST

```json
[{"schema":"auth","role":"anon","usage":true,"create_priv":false},{"schema":"auth","role":"authenticated","usage":true,"create_priv":false},{"schema":"auth","role":"service_role","usage":true,"create_priv":false},{"schema":"public","role":"anon","usage":true,"create_priv":false},{"schema":"public","role":"authenticated","usage":true,"create_priv":false},{"schema":"public","role":"service_role","usage":true,"create_priv":false},{"schema":"storage","role":"anon","usage":true,"create_priv":false},{"schema":"storage","role":"authenticated","usage":true,"create_priv":false},{"schema":"storage","role":"service_role","usage":true,"create_priv":false}]
```

Paramètres SQL visibles : `[{"name":"idle_in_transaction_session_timeout","setting":"0"},{"name":"password_encryption","setting":"scram-sha-256"},{"name":"row_security","setting":"on"},{"name":"statement_timeout","setting":"120000"},{"name":"pgrst.db_schemas","setting":"non visible"}]`. Un grant ne prouve pas exposition Data API. Aucun appel HTTP authentifié ou mutation effectué ; configuration effective des schémas exposés à confirmer dans Dashboard. P0 : vérifier écritures directes financières, rôles, adhésions et délégations ; révoquer seulement après tests de dépendances. P1 : contrôler vues sans security_invoker, droits de colonnes et privilèges par défaut. service_role strictement serveur.

### 5.3 Storage

Buckets observés : 5.

```json
[
  {
    "id": "logos",
    "public": true,
    "file_size_limit": 2097152,
    "allowed_mime_types": [
      "image/png",
      "image/jpeg",
      "image/webp"
    ]
  },
  {
    "id": "madrassaos-branding",
    "public": true,
    "file_size_limit": 2097152,
    "allowed_mime_types": [
      "image/png",
      "image/jpeg",
      "image/webp"
    ]
  },
  {
    "id": "massar-imports",
    "public": false,
    "file_size_limit": 10485760,
    "allowed_mime_types": [
      "text/csv",
      "application/vnd.ms-excel",
      "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"
    ]
  },
  {
    "id": "school-assets",
    "public": true,
    "file_size_limit": 5242880,
    "allowed_mime_types": [
      "image/png",
      "image/jpeg",
      "image/webp"
    ]
  },
  {
    "id": "school-documents",
    "public": false,
    "file_size_limit": 20971520,
    "allowed_mime_types": [
      "application/pdf",
      "image/png",
      "image/jpeg",
      "image/webp",
      "application/vnd.openxmlformats-officedocument.wordprocessingml.document"
    ]
  }
]
```

Politiques Storage observées : 9.

#### Storage 1 — objects / Auth Upload school-assets

- INSERT ; PERMISSIVE ; {authenticated}
- USING : `absent`
- WITH CHECK : `(bucket_id = ANY (ARRAY['school-assets'::text, 'logos'::text]))`
- Évaluation : vérifier bucket_id, préfixe tenant, identité et relation métier, droits de lecture/écriture/suppression et URLs signées ; 

#### Storage 2 — objects / Public Read school-assets

- SELECT ; PERMISSIVE ; {public}
- USING : `(bucket_id = ANY (ARRAY['school-assets'::text, 'logos'::text]))`
- WITH CHECK : `absent`
- Évaluation : vérifier bucket_id, préfixe tenant, identité et relation métier, droits de lecture/écriture/suppression et URLs signées ; PUBLIC inclut anon.

#### Storage 3 — objects / v3_branding_upload

- INSERT ; PERMISSIVE ; {authenticated}
- USING : `absent`
- WITH CHECK : `((bucket_id = 'madrassaos-branding'::text) AND (name ~ '^[a-f0-9-]{36}/[a-f0-9-]{36}[.](png|jpg|jpeg|webp)
::text) AND v3_branding_can_manage(((storage.foldername(name))[1])::uuid))`
- Évaluation : vérifier bucket_id, préfixe tenant, identité et relation métier, droits de lecture/écriture/suppression et URLs signées ; 

#### Storage 4 — objects / v3_legacy_assets_insert_guard

- INSERT ; RESTRICTIVE ; {authenticated}
- USING : `absent`
- WITH CHECK : `((bucket_id <> ALL (ARRAY['school-assets'::text, 'logos'::text])) OR is_platform_admin() OR is_school_owner(((storage.foldername(name))[1])::uuid))`
- Évaluation : vérifier bucket_id, préfixe tenant, identité et relation métier, droits de lecture/écriture/suppression et URLs signées ; 

#### Storage 5 — objects / v3_legacy_assets_update_guard

- UPDATE ; RESTRICTIVE ; {authenticated}
- USING : `((bucket_id <> ALL (ARRAY['school-assets'::text, 'logos'::text])) OR is_platform_admin() OR is_school_owner(((storage.foldername(name))[1])::uuid))`
- WITH CHECK : `((bucket_id <> ALL (ARRAY['school-assets'::text, 'logos'::text])) OR is_platform_admin() OR is_school_owner(((storage.foldername(name))[1])::uuid))`
- Évaluation : vérifier bucket_id, préfixe tenant, identité et relation métier, droits de lecture/écriture/suppression et URLs signées ; 

#### Storage 6 — objects / v3_massar_imports_access

- ALL ; PERMISSIVE ; {authenticated}
- USING : `((bucket_id = 'massar-imports'::text) AND (is_platform_admin() OR has_school_role(((storage.foldername(name))[1])::uuid, ARRAY['owner'::text, 'director'::text, 'pedagogic_director'::text, 'school_admin'::text])))`
- WITH CHECK : `((bucket_id = 'massar-imports'::text) AND (is_platform_admin() OR has_school_role(((storage.foldername(name))[1])::uuid, ARRAY['owner'::text, 'director'::text, 'pedagogic_director'::text, 'school_admin'::text])))`
- Évaluation : vérifier bucket_id, préfixe tenant, identité et relation métier, droits de lecture/écriture/suppression et URLs signées ; 

#### Storage 7 — objects / v3_school_docs_write

- INSERT ; PERMISSIVE ; {authenticated}
- USING : `absent`
- WITH CHECK : `((bucket_id = 'school-documents'::text) AND (is_platform_admin() OR has_school_role(((storage.foldername(name))[1])::uuid, ARRAY['owner'::text, 'director'::text, 'pedagogic_director'::text, 'school_admin'::text, 'staff'::text, 'teacher'::text])))`
- Évaluation : vérifier bucket_id, préfixe tenant, identité et relation métier, droits de lecture/écriture/suppression et URLs signées ; 

#### Storage 8 — objects / v4_school_docs_delete

- DELETE ; PERMISSIVE ; {authenticated}
- USING : `((bucket_id = 'school-documents'::text) AND (is_platform_admin() OR has_school_role(((storage.foldername(name))[1])::uuid, ARRAY['owner'::text, 'director'::text, 'school_admin'::text])))`
- WITH CHECK : `absent`
- Évaluation : vérifier bucket_id, préfixe tenant, identité et relation métier, droits de lecture/écriture/suppression et URLs signées ; 

#### Storage 9 — objects / v4_school_docs_read

- SELECT ; PERMISSIVE ; {authenticated}
- USING : `((bucket_id = 'school-documents'::text) AND (is_platform_admin() OR has_school_role(((storage.foldername(name))[1])::uuid, ARRAY['owner'::text, 'director'::text, 'pedagogic_director'::text, 'school_admin'::text, 'staff'::text, 'teacher'::text]) OR (EXISTS ( SELECT 1
   FROM school_documents d
  WHERE ((d.storage_bucket = 'school-documents'::text) AND (d.storage_path = objects.name) AND (d.owner_entity_type = 'student'::text) AND (is_parent_of_student(d.owner_entity_id) OR is_student_self(d.owner_entity_id))))) OR (EXISTS ( SELECT 1
   FROM attendance_justifications aj
  WHERE ((aj.attachment_path = objects.name) AND ((aj.submitted_by = auth.uid()) OR v4_has_responsibility(aj.school_id, 'attendance.justification.review'::text))))) OR (EXISTS ( SELECT 1
   FROM school_document_grants g
  WHERE ((g.storage_bucket = 'school-documents'::text) AND (g.storage_path = objects.name) AND (g.user_id = auth.uid()) AND ((g.expires_at IS NULL) OR (g.expires_at > now())))))))`
- WITH CHECK : `absent`
- Évaluation : vérifier bucket_id, préfixe tenant, identité et relation métier, droits de lecture/écriture/suppression et URLs signées ; 

Cible : justificatifs et pièces jointes privés, contrôle école + dossier + acteur, limites MIME/taille, liens signés courts, révocation et audit ; avatars publics uniquement sur décision explicite et sans donnée sensible. Aucun objet ni contenu personnel lu. Aucun upload/test de téléchargement.

### 5.4 Auth et sessions

Paramètres Auth de gestion (durée JWT, rotation refresh, MFA, protection mots de passe compromis, confirmations, limites, sessions) non accessibles via les requêtes SQL de métadonnées ; ne pas confondre password_encryption PostgreSQL et Supabase Auth. Vérification Dashboard requise. Cible : MFA pour rôles sensibles, rotation et révocation, validation serveur des invitations, aucun user_metadata comme autorité, sessions courtes pour actions sensibles, cookies SSR et SecureStore mobile à vérifier. Aucun token ni identité personnelle extrait.

### 5.5 Security Advisor

```json
{
  "result": {
    "lints": [
      {
        "name": "rls_enabled_no_policy",
        "title": "RLS Enabled No Policy",
        "level": "INFO",
        "facing": "EXTERNAL",
        "categories": [
          "SECURITY"
        ],
        "description": "Detects cases where row level security (RLS) has been enabled on a table but no RLS policies have been created.",
        "remediation": "https://supabase.com/docs/guides/database/database-linter?lint=0008_rls_enabled_no_policy",
        "count": 2,
        "findings": [
          {
            "detail": "Table \\`public.school_credit_counters\\` has RLS enabled, but no policies exist",
            "metadata": {
              "name": "school_credit_counters",
              "type": "table",
              "schema": "public"
            },
            "observed_at": "2026-12-06T10:17:45.660Z"
          },
          {
            "detail": "Table \\`public.school_invoice_counters\\` has RLS enabled, but no policies exist",
            "metadata": {
              "name": "school_invoice_counters",
              "type": "table",
              "schema": "public"
            },
            "observed_at": "2026-12-06T10:17:45.660Z"
          }
        ]
      },
      {
        "name": "extension_in_public",
        "title": "Extension in Public",
        "level": "WARN",
        "facing": "EXTERNAL",
        "categories": [
          "SECURITY"
        ],
        "description": "Detects extensions installed in the \\`public\\` schema.",
        "remediation": "https://supabase.com/docs/guides/database/database-linter?lint=0014_extension_in_public",
        "count": 1,
        "findings": [
          {
            "detail": "Extension \\`vector\\` is installed in the public schema. Move it to another schema.",
            "metadata": {
              "name": "vector",
              "type": "extension",
              "schema": "public"
            },
            "observed_at": "2026-12-06T10:17:45.660Z"
          }
        ]
      },
      {
        "name": "anon_security_definer_function_executable",
        "title": "Public Can Execute SECURITY DEFINER Function",
        "level": "WARN",
        "facing": "EXTERNAL",
        "categories": [
          "SECURITY"
        ],
        "description": "Detects `SECURITY DEFINER` functions that are callable without signing in. Revoke `EXECUTE`, switch the function to `SECURITY INVOKER`, or move it out of your exposed API schema if it is not meant to be public.",
        "remediation": "https://supabase.com/docs/guides/database/database-linter?lint=0028_anon_security_definer_function_executable",
        "count": 3,
        "findings": [
          {
            "detail": "Function `public.sms_create_school_invoice(p_school_id uuid, p_student_id uuid, p_academic_year_id uuid, p_amount_cents integer, p_due_date date, p_label text)` can be executed by the `anon` role as a `SECURITY DEFINER` function via `/rest/v1/rpc/sms_create_school_invoice`. Revoke `EXECUTE` or switch it to `SECURITY INVOKER` if that is not intentional.",
            "metadata": {
              "name": "sms_create_school_invoice",
              "schema": "public",
              "language": "plpgsql",
              "arguments": "p_school_id uuid, p_student_id uuid, p_academic_year_id uuid, p_amount_cents integer, p_due_date date, p_label text",
              "security_definer": true
            },
            "observed_at": "2026-12-06T10:17:45.660Z"
          },
          {
            "detail": "Function `public.v3_branding_public(p_school_slug text)` can be executed by the `anon` role as a `SECURITY DEFINER` function via `/rest/v1/rpc/v3_branding_public`. Revoke `EXECUTE` or switch it to `SECURITY INVOKER` if that is not intentional.",
            "metadata": {
              "name": "v3_branding_public",
              "schema": "public",
              "language": "plpgsql",
              "arguments": "p_school_slug text",
              "security_definer": true
            },
            "observed_at": "2026-12-06T10:17:45.660Z"
          },
          {
            "detail": "Function `public.v3_submit_saas_prospect(p_school_name text, p_contact_name text, p_contact_email text, p_contact_phone text, p_city text, p_notes text)` can be executed by the `anon` role as a `SECURITY DEFINER` function via `/rest/v1/rpc/v3_submit_saas_prospect`. Revoke `EXECUTE` or switch it to `SECURITY INVOKER` if that is not intentional.",
            "metadata": {
              "name": "v3_submit_saas_prospect",
              "schema": "public",
              "language": "plpgsql",
              "arguments": "p_school_name text, p_contact_name text, p_contact_email text, p_contact_phone text, p_city text, p_notes text",
              "security_definer": true
            },
            "observed_at": "2026-12-06T10:17:45.660Z"
          }
        ]
      },
      {
        "name": "authenticated_security_definer_function_executable",
        "title": "Signed-In Users Can Execute SECURITY DEFINER Function",
        "level": "WARN",
        "facing": "EXTERNAL",
        "categories": [
          "SECURITY"
        ],
        "description": "Detects `SECURITY DEFINER` functions that are callable by signed-in users. Revoke `EXECUTE`, switch the function to `SECURITY INVOKER`, or move it out of your exposed API schema if signed-in users should not call it.",
        "remediation": "https://supabase.com/docs/guides/database/database-linter?lint=0029_authenticated_security_definer_function_executable",
        "count": 70,
        "findings": [
          {
            "detail": "Function `public._saas_actor_profile_id()` can be executed by the `authenticated` role as a `SECURITY DEFINER` function via `/rest/v1/rpc/_saas_actor_profile_id`. Revoke `EXECUTE` or switch it to `SECURITY INVOKER` if that is not intentional.",
            "metadata": {
              "name": "_saas_actor_profile_id",
              "schema": "public",
              "language": "sql",
              "arguments": "",
              "security_definer": true
            },
            "observed_at": "2026-12-06T10:17:45.660Z"
          },
          {
            "detail": "Function `public.get_user_school_id()` can be executed by the `authenticated` role as a `SECURITY DEFINER` function via `/rest/v1/rpc/get_user_school_id`. Revoke `EXECUTE` or switch it to `SECURITY INVOKER` if that is not intentional.",
            "metadata": {
              "name": "get_user_school_id",
              "schema": "public",
              "language": "sql",
              "arguments": "",
              "security_definer": true
            },
            "observed_at": "2026-12-06T10:17:45.660Z"
          },
          {
            "detail": "Function `public.has_school_membership(p_school_id uuid)` can be executed by the `authenticated` role as a `SECURITY DEFINER` function via `/rest/v1/rpc/has_school_membership`. Revoke `EXECUTE` or switch it to `SECURITY INVOKER` if that is not intentional.",
            "metadata": {
              "name": "has_school_membership",
              "schema": "public",
              "language": "sql",
              "arguments": "p_school_id uuid",
              "security_definer": true
            },
            "observed_at": "2026-12-06T10:17:45.660Z"
          },
          {
            "detail": "Function `public.has_school_role(p_school_id uuid, p_roles text[])` can be executed by the `authenticated` role as a `SECURITY DEFINER` function via `/rest/v1/rpc/has_school_role`. Revoke `EXECUTE` or switch it to `SECURITY INVOKER` if that is not intentional.",
            "metadata": {
              "name": "has_school_role",
              "schema": "public",
              "language": "sql",
              "arguments": "p_school_id uuid, p_roles text[]",
              "security_definer": true
            },
            "observed_at": "2026-12-06T10:17:45.660Z"
          },
          {
            "detail": "Function `public.is_aal2_verified()` can be executed by the `authenticated` role as a `SECURITY DEFINER` function via `/rest/v1/rpc/is_aal2_verified`. Revoke `EXECUTE` or switch it to `SECURITY INVOKER` if that is not intentional.",
            "metadata": {
              "name": "is_aal2_verified",
              "schema": "public",
              "language": "sql",
              "arguments": "",
              "security_definer": true
            },
            "observed_at": "2026-12-06T10:17:45.660Z"
          },
          {
            "detail": "Function `public.is_parent_of_student(p_student_id uuid)` can be executed by the `authenticated` role as a `SECURITY DEFINER` function via `/rest/v1/rpc/is_parent_of_student`. Revoke `EXECUTE` or switch it to `SECURITY INVOKER` if that is not intentional.",
            "metadata": {
              "name": "is_parent_of_student",
              "schema": "public",
              "language": "sql",
              "arguments": "p_student_id uuid",
              "security_definer": true
            },
            "observed_at": "2026-12-06T10:17:45.660Z"
          },
          {
            "detail": "Function `public.is_platform_admin()` can be executed by the `authenticated` role as a `SECURITY DEFINER` function via `/rest/v1/rpc/is_platform_admin`. Revoke `EXECUTE` or switch it to `SECURITY INVOKER` if that is not intentional.",
            "metadata": {
              "name": "is_platform_admin",
              "schema": "public",
              "language": "sql",
              "arguments": "",
              "security_definer": true
            },
            "observed_at": "2026-12-06T10:17:45.660Z"
          },
          {
            "detail": "Function `public.is_school_admin(target_school_id uuid)` can be executed by the `authenticated` role as a `SECURITY DEFINER` function via `/rest/v1/rpc/is_school_admin`. Revoke `EXECUTE` or switch it to `SECURITY INVOKER` if that is not intentional.",
            "metadata": {
              "name": "is_school_admin",
              "schema": "public",
              "language": "sql",
              "arguments": "target_school_id uuid",
              "security_definer": true
            },
            "observed_at": "2026-12-06T10:17:45.660Z"
          },
          {
            "detail": "Function `public.is_school_manager(target_school_id uuid)` can be executed by the `authenticated` role as a `SECURITY DEFINER` function via `/rest/v1/rpc/is_school_manager`. Revoke `EXECUTE` or switch it to `SECURITY INVOKER` if that is not intentional.",
            "metadata": {
              "name": "is_school_manager",
              "schema": "public",
              "language": "sql",
              "arguments": "target_school_id uuid",
              "security_definer": true
            },
            "observed_at": "2026-12-06T10:17:45.660Z"
          },
          {
            "detail": "Function `public.is_school_member(target_school_id uuid)` can be executed by the `authenticated` role as a `SECURITY DEFINER` function via `/rest/v1/rpc/is_school_member`. Revoke `EXECUTE` or switch it to `SECURITY INVOKER` if that is not intentional.",
            "metadata": {
              "name": "is_school_member",
              "schema": "public",
              "language": "sql",
              "arguments": "target_school_id uuid",
              "security_definer": true
            },
            "observed_at": "2026-12-06T10:17:45.660Z"
          },
          {
            "detail": "Function `public.is_school_owner(p_school_id uuid)` can be executed by the `authenticated` role as a `SECURITY DEFINER` function via `/rest/v1/rpc/is_school_owner`. Revoke `EXECUTE` or switch it to `SECURITY INVOKER` if that is not intentional.",
            "metadata": {
              "name": "is_school_owner",
              "schema": "public",
              "language": "sql",
              "arguments": "p_school_id uuid",
              "security_definer": true
            },
            "observed_at": "2026-12-06T10:17:45.660Z"
          },
          {
            "detail": "Function `public.is_school_staff(target_school_id uuid)` can be executed by the `authenticated` role as a `SECURITY DEFINER` function via `/rest/v1/rpc/is_school_staff`. Revoke `EXECUTE` or switch it to `SECURITY INVOKER` if that is not intentional.",
            "metadata": {
              "name": "is_school_staff",
              "schema": "public",
              "language": "sql",
              "arguments": "target_school_id uuid",
              "security_definer": true
            },
            "observed_at": "2026-12-06T10:17:45.660Z"
          },
          {
            "detail": "Function `public.is_staff_member()` can be executed by the `authenticated` role as a `SECURITY DEFINER` function via `/rest/v1/rpc/is_staff_member`. Revoke `EXECUTE` or switch it to `SECURITY INVOKER` if that is not intentional.",
            "metadata": {
              "name": "is_staff_member",
              "schema": "public",
              "language": "sql",
              "arguments": "",
              "security_definer": true
            },
            "observed_at": "2026-12-06T10:17:45.660Z"
          },
          {
            "detail": "Function `public.is_staff_or_admin()` can be executed by the `authenticated` role as a `SECURITY DEFINER` function via `/rest/v1/rpc/is_staff_or_admin`. Revoke `EXECUTE` or switch it to `SECURITY INVOKER` if that is not intentional.",
            "metadata": {
              "name": "is_staff_or_admin",
              "schema": "public",
              "language": "sql",
              "arguments": "",
              "security_definer": true
            },
            "observed_at": "2026-12-06T10:17:45.660Z"
          },
          {
            "detail": "Function `public.is_strict_school_owner(p_school uuid)` can be executed by the `authenticated` role as a `SECURITY DEFINER` function via `/rest/v1/rpc/is_strict_school_owner`. Revoke `EXECUTE` or switch it to `SECURITY INVOKER` if that is not intentional.",
            "metadata": {
              "name": "is_strict_school_owner",
              "schema": "public",
              "language": "sql",
              "arguments": "p_school uuid",
              "security_definer": true
            },
            "observed_at": "2026-12-06T10:17:45.660Z"
          },
          {
            "detail": "Function `public.is_student_self(p_student_id uuid)` can be executed by the `authenticated` role as a `SECURITY DEFINER` function via `/rest/v1/rpc/is_student_self`. Revoke `EXECUTE` or switch it to `SECURITY INVOKER` if that is not intentional.",
            "metadata": {
              "name": "is_student_self",
              "schema": "public",
              "language": "sql",
              "arguments": "p_student_id uuid",
              "security_definer": true
            },
            "observed_at": "2026-12-06T10:17:45.660Z"
          },
          {
            "detail": "Function `public.is_super_admin()` can be executed by the `authenticated` role as a `SECURITY DEFINER` function via `/rest/v1/rpc/is_super_admin`. Revoke `EXECUTE` or switch it to `SECURITY INVOKER` if that is not intentional.",
            "metadata": {
              "name": "is_super_admin",
              "schema": "public",
              "language": "sql",
              "arguments": "",
              "security_definer": true
            },
            "observed_at": "2026-12-06T10:17:45.660Z"
          },
          {
            "detail": "Function `public.saas_complete_invitation_send(p_send_key uuid, p_is_resend boolean)` can be executed by the `authenticated` role as a `SECURITY DEFINER` function via `/rest/v1/rpc/saas_complete_invitation_send`. Revoke `EXECUTE` or switch it to `SECURITY INVOKER` if that is not intentional.",
            "metadata": {
              "name": "saas_complete_invitation_send",
              "schema": "public",
              "language": "plpgsql",
              "arguments": "p_send_key uuid, p_is_resend boolean",
              "security_definer": true
            },
            "observed_at": "2026-12-06T10:17:45.660Z"
          },
          {
            "detail": "Function `public.saas_convert_prospect_to_school(p_prospect_id uuid, p_school_name text, p_school_code text, p_city text, p_agreement_id uuid)` can be executed by the `authenticated` role as a `SECURITY DEFINER` function via `/rest/v1/rpc/saas_convert_prospect_to_school`. Revoke `EXECUTE` or switch it to `SECURITY INVOKER` if that is not intentional.",
            "metadata": {
              "name": "saas_convert_prospect_to_school",
              "schema": "public",
              "language": "plpgsql",
              "arguments": "p_prospect_id uuid, p_school_name text, p_school_code text, p_city text, p_agreement_id uuid",
              "security_definer": true
            },
            "observed_at": "2026-12-06T10:17:45.660Z"
          },
          {
            "detail": "Function `public.saas_create_subscription_with_invoice(p_school_id uuid, p_plan_id uuid, p_starts_on date, p_ends_on date, p_agreement_id uuid, p_currency_code character)` can be executed by the `authenticated` role as a `SECURITY DEFINER` function via `/rest/v1/rpc/saas_create_subscription_with_invoice`. Revoke `EXECUTE` or switch it to `SECURITY INVOKER` if that is not intentional.",
            "metadata": {
              "name": "saas_create_subscription_with_invoice",
              "schema": "public",
              "language": "plpgsql",
              "arguments": "p_school_id uuid, p_plan_id uuid, p_starts_on date, p_ends_on date, p_agreement_id uuid, p_currency_code character",
              "security_definer": true
            },
            "observed_at": "2026-12-06T10:17:45.660Z"
          },
          {
            "detail": "Function `public.saas_manage_owner_invitation(p_action text, p_school_id uuid, p_email text, p_first_name text, p_last_name text, p_accepted_user_id uuid)` can be executed by the `authenticated` role as a `SECURITY DEFINER` function via `/rest/v1/rpc/saas_manage_owner_invitation`. Revoke `EXECUTE` or switch it to `SECURITY INVOKER` if that is not intentional.",
            "metadata": {
              "name": "saas_manage_owner_invitation",
              "schema": "public",
              "language": "plpgsql",
              "arguments": "p_action text, p_school_id uuid, p_email text, p_first_name text, p_last_name text, p_accepted_user_id uuid",
              "security_definer": true
            },
            "observed_at": "2026-12-06T10:17:45.660Z"
          },
          {
            "detail": "Function `public.saas_record_payment(p_invoice_id uuid, p_amount_cents integer, p_currency_code character, p_method public.payment_method, p_reference text, p_idempotency_key text)` can be executed by the `authenticated` role as a `SECURITY DEFINER` function via `/rest/v1/rpc/saas_record_payment`. Revoke `EXECUTE` or switch it to `SECURITY INVOKER` if that is not intentional.",
            "metadata": {
              "name": "saas_record_payment",
              "schema": "public",
              "language": "plpgsql",
              "arguments": "p_invoice_id uuid, p_amount_cents integer, p_currency_code character, p_method public.payment_method, p_reference text, p_idempotency_key text",
              "security_definer": true
            },
            "observed_at": "2026-12-06T10:17:45.660Z"
          },
          {
            "detail": "Function `public.saas_release_invitation_send(p_send_key uuid, p_error text)` can be executed by the `authenticated` role as a `SECURITY DEFINER` function via `/rest/v1/rpc/saas_release_invitation_send`. Revoke `EXECUTE` or switch it to `SECURITY INVOKER` if that is not intentional.",
            "metadata": {
              "name": "saas_release_invitation_send",
              "schema": "public",
              "language": "plpgsql",
              "arguments": "p_send_key uuid, p_error text",
              "security_definer": true
            },
            "observed_at": "2026-12-06T10:17:45.660Z"
          },
          {
            "detail": "Function `public.saas_reserve_invitation_send(p_school_id uuid, p_email text, p_is_resend boolean)` can be executed by the `authenticated` role as a `SECURITY DEFINER` function via `/rest/v1/rpc/saas_reserve_invitation_send`. Revoke `EXECUTE` or switch it to `SECURITY INVOKER` if that is not intentional.",
            "metadata": {
              "name": "saas_reserve_invitation_send",
              "schema": "public",
              "language": "plpgsql",
              "arguments": "p_school_id uuid, p_email text, p_is_resend boolean",
              "security_definer": true
            },
            "observed_at": "2026-12-06T10:17:45.660Z"
          },
          {
            "detail": "Function `public.saas_transition_school_status(p_school_id uuid, p_next_status public.school_status, p_reason text)` can be executed by the `authenticated` role as a `SECURITY DEFINER` function via `/rest/v1/rpc/saas_transition_school_status`. Revoke `EXECUTE` or switch it to `SECURITY INVOKER` if that is not intentional.",
            "metadata": {
              "name": "saas_transition_school_status",
              "schema": "public",
              "language": "plpgsql",
              "arguments": "p_school_id uuid, p_next_status public.school_status, p_reason text",
              "security_definer": true
            },
            "observed_at": "2026-12-06T10:17:45.660Z"
          },
          {
            "detail": "Function `public.saas_update_school_modules(p_school_id uuid, p_modules text[])` can be executed by the `authenticated` role as a `SECURITY DEFINER` function via `/rest/v1/rpc/saas_update_school_modules`. Revoke `EXECUTE` or switch it to `SECURITY INVOKER` if that is not intentional.",
            "metadata": {
              "name": "saas_update_school_modules",
              "schema": "public",
              "language": "plpgsql",
              "arguments": "p_school_id uuid, p_modules text[]",
              "security_definer": true
            },
            "observed_at": "2026-12-06T10:17:45.660Z"
          },
          {
            "detail": "Function `public.sms_cancel_school_invoice(p_school_id uuid, p_year_id uuid, p_invoice_id uuid, p_reason text)` can be executed by the `authenticated` role as a `SECURITY DEFINER` function via `/rest/v1/rpc/sms_cancel_school_invoice`. Revoke `EXECUTE` or switch it to `SECURITY INVOKER` if that is not intentional.",
            "metadata": {
              "name": "sms_cancel_school_invoice",
              "schema": "public",
              "language": "plpgsql",
              "arguments": "p_school_id uuid, p_year_id uuid, p_invoice_id uuid, p_reason text",
              "security_definer": true
            },
            "observed_at": "2026-12-06T10:17:45.660Z"
          },
          {
            "detail": "Function `public.sms_close_school_cash_register(p_school_id uuid, p_register_id uuid, p_closing_balance_cents integer)` can be executed by the `authenticated` role as a `SECURITY DEFINER` function via `/rest/v1/rpc/sms_close_school_cash_register`. Revoke `EXECUTE` or switch it to `SECURITY INVOKER` if that is not intentional.",
            "metadata": {
              "name": "sms_close_school_cash_register",
              "schema": "public",
              "language": "plpgsql",
              "arguments": "p_school_id uuid, p_register_id uuid, p_closing_balance_cents integer",
              "security_definer": true
            },
            "observed_at": "2026-12-06T10:17:45.660Z"
          },
          {
            "detail": "Function `public.sms_convert_admission(p_school uuid, p_year uuid, p_admission uuid, p_class uuid, p_student uuid)` can be executed by the `authenticated` role as a `SECURITY DEFINER` function via `/rest/v1/rpc/sms_convert_admission`. Revoke `EXECUTE` or switch it to `SECURITY INVOKER` if that is not intentional.",
            "metadata": {
              "name": "sms_convert_admission",
              "schema": "public",
              "language": "plpgsql",
              "arguments": "p_school uuid, p_year uuid, p_admission uuid, p_class uuid, p_student uuid",
              "security_definer": true
            },
            "observed_at": "2026-12-06T10:17:45.660Z"
          },
          {
            "detail": "Function `public.sms_create_school_credit_note(p_school_id uuid, p_year_id uuid, p_origin_invoice_id uuid, p_amount_cents integer, p_reason text)` can be executed by the `authenticated` role as a `SECURITY DEFINER` function via `/rest/v1/rpc/sms_create_school_credit_note`. Revoke `EXECUTE` or switch it to `SECURITY INVOKER` if that is not intentional.",
            "metadata": {
              "name": "sms_create_school_credit_note",
              "schema": "public",
              "language": "plpgsql",
              "arguments": "p_school_id uuid, p_year_id uuid, p_origin_invoice_id uuid, p_amount_cents integer, p_reason text",
              "security_definer": true
            },
            "observed_at": "2026-12-06T10:17:45.660Z"
          },
          {
            "detail": "Function `public.sms_create_school_invoice(p_school_id uuid, p_student_id uuid, p_academic_year_id uuid, p_amount_cents integer, p_due_date date)` can be executed by the `authenticated` role as a `SECURITY DEFINER` function via `/rest/v1/rpc/sms_create_school_invoice`. Revoke `EXECUTE` or switch it to `SECURITY INVOKER` if that is not intentional.",
            "metadata": {
              "name": "sms_create_school_invoice",
              "schema": "public",
              "language": "plpgsql",
              "arguments": "p_school_id uuid, p_student_id uuid, p_academic_year_id uuid, p_amount_cents integer, p_due_date date",
              "security_definer": true
            },
            "observed_at": "2026-12-06T10:17:45.660Z"
          },
          {
            "detail": "Function `public.sms_create_school_invoice(p_school_id uuid, p_student_id uuid, p_academic_year_id uuid, p_amount_cents integer, p_due_date date, p_label text)` can be executed by the `authenticated` role as a `SECURITY DEFINER` function via `/rest/v1/rpc/sms_create_school_invoice`. Revoke `EXECUTE` or switch it to `SECURITY INVOKER` if that is not intentional.",
            "metadata": {
              "name": "sms_create_school_invoice",
              "schema": "public",
              "language": "plpgsql",
              "arguments": "p_school_id uuid, p_student_id uuid, p_academic_year_id uuid, p_amount_cents integer, p_due_date date, p_label text",
              "security_definer": true
            },
            "observed_at": "2026-12-06T10:17:45.660Z"
          },
          {
            "detail": "Function `public.sms_generate_schedule_invoices(p_school_id uuid, p_year_id uuid, p_student_id uuid, p_first_due_date date, p_interval_days integer)` can be executed by the `authenticated` role as a `SECURITY DEFINER` function via `/rest/v1/rpc/sms_generate_schedule_invoices`. Revoke `EXECUTE` or switch it to `SECURITY INVOKER` if that is not intentional.",
            "metadata": {
              "name": "sms_generate_schedule_invoices",
              "schema": "public",
              "language": "plpgsql",
              "arguments": "p_school_id uuid, p_year_id uuid, p_student_id uuid, p_first_due_date date, p_interval_days integer",
              "security_definer": true
            },
            "observed_at": "2026-12-06T10:17:45.660Z"
          },
          {
            "detail": "Function `public.sms_mark_overdue_school_invoices(p_school_id uuid, p_year_id uuid)` can be executed by the `authenticated` role as a `SECURITY DEFINER` function via `/rest/v1/rpc/sms_mark_overdue_school_invoices`. Revoke `EXECUTE` or switch it to `SECURITY INVOKER` if that is not intentional.",
            "metadata": {
              "name": "sms_mark_overdue_school_invoices",
              "schema": "public",
              "language": "plpgsql",
              "arguments": "p_school_id uuid, p_year_id uuid",
              "security_definer": true
            },
            "observed_at": "2026-12-06T10:17:45.660Z"
          },
          {
            "detail": "Function `public.sms_open_school_cash_register(p_school_id uuid, p_opening_balance_cents integer)` can be executed by the `authenticated` role as a `SECURITY DEFINER` function via `/rest/v1/rpc/sms_open_school_cash_register`. Revoke `EXECUTE` or switch it to `SECURITY INVOKER` if that is not intentional.",
            "metadata": {
              "name": "sms_open_school_cash_register",
              "schema": "public",
              "language": "plpgsql",
              "arguments": "p_school_id uuid, p_opening_balance_cents integer",
              "security_definer": true
            },
            "observed_at": "2026-12-06T10:17:45.660Z"
          },
          {
            "detail": "Function `public.sms_record_school_payment(p_school_id uuid, p_year_id uuid, p_invoice_id uuid, p_amount integer, p_method public.payment_method, p_reference text, p_key text)` can be executed by the `authenticated` role as a `SECURITY DEFINER` function via `/rest/v1/rpc/sms_record_school_payment`. Revoke `EXECUTE` or switch it to `SECURITY INVOKER` if that is not intentional.",
            "metadata": {
              "name": "sms_record_school_payment",
              "schema": "public",
              "language": "plpgsql",
              "arguments": "p_school_id uuid, p_year_id uuid, p_invoice_id uuid, p_amount integer, p_method public.payment_method, p_reference text, p_key text",
              "security_definer": true
            },
            "observed_at": "2026-12-06T10:17:45.660Z"
          },
          {
            "detail": "Function `public.sms_reverse_school_payment(p_school_id uuid, p_year_id uuid, p_payment_id uuid, p_reason text)` can be executed by the `authenticated` role as a `SECURITY DEFINER` function via `/rest/v1/rpc/sms_reverse_school_payment`. Revoke `EXECUTE` or switch it to `SECURITY INVOKER` if that is not intentional.",
            "metadata": {
              "name": "sms_reverse_school_payment",
              "schema": "public",
              "language": "plpgsql",
              "arguments": "p_school_id uuid, p_year_id uuid, p_payment_id uuid, p_reason text",
              "security_definer": true
            },
            "observed_at": "2026-12-06T10:17:45.660Z"
          },
          {
            "detail": "Function `public.sms_review_attendance_justification(p_school uuid, p_year uuid, p_id uuid, p_status text)` can be executed by the `authenticated` role as a `SECURITY DEFINER` function via `/rest/v1/rpc/sms_review_attendance_justification`. Revoke `EXECUTE` or switch it to `SECURITY INVOKER` if that is not intentional.",
            "metadata": {
              "name": "sms_review_attendance_justification",
              "schema": "public",
              "language": "plpgsql",
              "arguments": "p_school uuid, p_year uuid, p_id uuid, p_status text",
              "security_definer": true
            },
            "observed_at": "2026-12-06T10:17:45.660Z"
          },
          {
            "detail": "Function `public.tg_guard_school_activation()` can be executed by the `authenticated` role as a `SECURITY DEFINER` function via `/rest/v1/rpc/tg_guard_school_activation`. Revoke `EXECUTE` or switch it to `SECURITY INVOKER` if that is not intentional.",
            "metadata": {
              "name": "tg_guard_school_activation",
              "schema": "public",
              "language": "plpgsql",
              "arguments": "",
              "security_definer": true
            },
            "observed_at": "2026-12-06T10:17:45.660Z"
          },
          {
            "detail": "Function `public.tg_seed_default_school_roles()` can be executed by the `authenticated` role as a `SECURITY DEFINER` function via `/rest/v1/rpc/tg_seed_default_school_roles`. Revoke `EXECUTE` or switch it to `SECURITY INVOKER` if that is not intentional.",
            "metadata": {
              "name": "tg_seed_default_school_roles",
              "schema": "public",
              "language": "plpgsql",
              "arguments": "",
              "security_definer": true
            },
            "observed_at": "2026-12-06T10:17:45.660Z"
          },
          {
            "detail": "Function `public.v1_assign_teacher(p_school_id uuid, p_class_id uuid, p_subject_id uuid, p_teacher_id uuid, p_coefficient numeric)` can be executed by the `authenticated` role as a `SECURITY DEFINER` function via `/rest/v1/rpc/v1_assign_teacher`. Revoke `EXECUTE` or switch it to `SECURITY INVOKER` if that is not intentional.",
            "metadata": {
              "name": "v1_assign_teacher",
              "schema": "public",
              "language": "plpgsql",
              "arguments": "p_school_id uuid, p_class_id uuid, p_subject_id uuid, p_teacher_id uuid, p_coefficient numeric",
              "security_definer": true
            },
            "observed_at": "2026-12-06T10:17:45.660Z"
          },
          {
            "detail": "Function `public.v1_create_class(p_school_id uuid, p_name text, p_level text, p_year_id uuid, p_capacity integer)` can be executed by the `authenticated` role as a `SECURITY DEFINER` function via `/rest/v1/rpc/v1_create_class`. Revoke `EXECUTE` or switch it to `SECURITY INVOKER` if that is not intentional.",
            "metadata": {
              "name": "v1_create_class",
              "schema": "public",
              "language": "plpgsql",
              "arguments": "p_school_id uuid, p_name text, p_level text, p_year_id uuid, p_capacity integer",
              "security_definer": true
            },
            "observed_at": "2026-12-06T10:17:45.660Z"
          },
          {
            "detail": "Function `public.v1_create_evaluation(p_school_id uuid, p_class_id uuid, p_subject_id uuid, p_title text, p_max_score numeric, p_type text, p_date date, p_coefficient numeric)` can be executed by the `authenticated` role as a `SECURITY DEFINER` function via `/rest/v1/rpc/v1_create_evaluation`. Revoke `EXECUTE` or switch it to `SECURITY INVOKER` if that is not intentional.",
            "metadata": {
              "name": "v1_create_evaluation",
              "schema": "public",
              "language": "plpgsql",
              "arguments": "p_school_id uuid, p_class_id uuid, p_subject_id uuid, p_title text, p_max_score numeric, p_type text, p_date date, p_coefficient numeric",
              "security_definer": true
            },
            "observed_at": "2026-12-06T10:17:45.660Z"
          },
          {
            "detail": "Function `public.v1_create_invoice(p_school_id uuid, p_student_id uuid, p_title text, p_amount_due numeric, p_reference text, p_due_date date, p_fee_type_id uuid, p_note text)` can be executed by the `authenticated` role as a `SECURITY DEFINER` function via `/rest/v1/rpc/v1_create_invoice`. Revoke `EXECUTE` or switch it to `SECURITY INVOKER` if that is not intentional.",
            "metadata": {
              "name": "v1_create_invoice",
              "schema": "public",
              "language": "plpgsql",
              "arguments": "p_school_id uuid, p_student_id uuid, p_title text, p_amount_due numeric, p_reference text, p_due_date date, p_fee_type_id uuid, p_note text",
              "security_definer": true
            },
            "observed_at": "2026-12-06T10:17:45.660Z"
          },
          {
            "detail": "Function `public.v1_create_student(p_school_id uuid, p_matricule text, p_first_name text, p_last_name text, p_birth_date date, p_gender text)` can be executed by the `authenticated` role as a `SECURITY DEFINER` function via `/rest/v1/rpc/v1_create_student`. Revoke `EXECUTE` or switch it to `SECURITY INVOKER` if that is not intentional.",
            "metadata": {
              "name": "v1_create_student",
              "schema": "public",
              "language": "plpgsql",
              "arguments": "p_school_id uuid, p_matricule text, p_first_name text, p_last_name text, p_birth_date date, p_gender text",
              "security_definer": true
            },
            "observed_at": "2026-12-06T10:17:45.660Z"
          },
          {
            "detail": "Function `public.v1_create_subject(p_school_id uuid, p_name text, p_code text, p_coefficient numeric)` can be executed by the `authenticated` role as a `SECURITY DEFINER` function via `/rest/v1/rpc/v1_create_subject`. Revoke `EXECUTE` or switch it to `SECURITY INVOKER` if that is not intentional.",
            "metadata": {
              "name": "v1_create_subject",
              "schema": "public",
              "language": "plpgsql",
              "arguments": "p_school_id uuid, p_name text, p_code text, p_coefficient numeric",
              "security_definer": true
            },
            "observed_at": "2026-12-06T10:17:45.660Z"
          },
          {
            "detail": "Function `public.v1_enroll_student(p_school_id uuid, p_student_id uuid, p_year_id uuid, p_class_id uuid, p_enrolled_on date)` can be executed by the `authenticated` role as a `SECURITY DEFINER` function via `/rest/v1/rpc/v1_enroll_student`. Revoke `EXECUTE` or switch it to `SECURITY INVOKER` if that is not intentional.",
            "metadata": {
              "name": "v1_enroll_student",
              "schema": "public",
              "language": "plpgsql",
              "arguments": "p_school_id uuid, p_student_id uuid, p_year_id uuid, p_class_id uuid, p_enrolled_on date",
              "security_definer": true
            },
            "observed_at": "2026-12-06T10:17:45.660Z"
          },
          {
            "detail": "Function `public.v1_link_guardian(p_school_id uuid, p_student_id uuid, p_guardian_user_id uuid, p_relationship text, p_is_primary boolean)` can be executed by the `authenticated` role as a `SECURITY DEFINER` function via `/rest/v1/rpc/v1_link_guardian`. Revoke `EXECUTE` or switch it to `SECURITY INVOKER` if that is not intentional.",
            "metadata": {
              "name": "v1_link_guardian",
              "schema": "public",
              "language": "plpgsql",
              "arguments": "p_school_id uuid, p_student_id uuid, p_guardian_user_id uuid, p_relationship text, p_is_primary boolean",
              "security_definer": true
            },
            "observed_at": "2026-12-06T10:17:45.660Z"
          },
          {
            "detail": "Function `public.v1_manage_academic_year(p_school_id uuid, p_name text, p_starts_on date, p_ends_on date, p_status text)` can be executed by the `authenticated` role as a `SECURITY DEFINER` function via `/rest/v1/rpc/v1_manage_academic_year`. Revoke `EXECUTE` or switch it to `SECURITY INVOKER` if that is not intentional.",
            "metadata": {
              "name": "v1_manage_academic_year",
              "schema": "public",
              "language": "plpgsql",
              "arguments": "p_school_id uuid, p_name text, p_starts_on date, p_ends_on date, p_status text",
              "security_definer": true
            },
            "observed_at": "2026-12-06T10:17:45.660Z"
          },
          {
            "detail": "Function `public.v1_manage_school_membership(p_school_id uuid, p_user_id uuid, p_role text, p_status text, p_effective_from timestamp with time zone, p_effective_to timestamp with time zone)` can be executed by the `authenticated` role as a `SECURITY DEFINER` function via `/rest/v1/rpc/v1_manage_school_membership`. Revoke `EXECUTE` or switch it to `SECURITY INVOKER` if that is not intentional.",
            "metadata": {
              "name": "v1_manage_school_membership",
              "schema": "public",
              "language": "plpgsql",
              "arguments": "p_school_id uuid, p_user_id uuid, p_role text, p_status text, p_effective_from timestamp with time zone, p_effective_to timestamp with time zone",
              "security_definer": true
            },
            "observed_at": "2026-12-06T10:17:45.660Z"
          },
          {
            "detail": "Function `public.v1_platform_manage_school(p_action text, p_school_id uuid, p_name text, p_slug text, p_city text, p_email text, p_phone text, p_address text, p_is_active boolean)` can be executed by the `authenticated` role as a `SECURITY DEFINER` function via `/rest/v1/rpc/v1_platform_manage_school`. Revoke `EXECUTE` or switch it to `SECURITY INVOKER` if that is not intentional.",
            "metadata": {
              "name": "v1_platform_manage_school",
              "schema": "public",
              "language": "plpgsql",
              "arguments": "p_action text, p_school_id uuid, p_name text, p_slug text, p_city text, p_email text, p_phone text, p_address text, p_is_active boolean",
              "security_definer": true
            },
            "observed_at": "2026-12-06T10:17:45.660Z"
          },
          {
            "detail": "Function `public.v1_record_payment(p_school_id uuid, p_invoice_id uuid, p_amount numeric, p_method text, p_idempotency_key uuid, p_reference text, p_note text)` can be executed by the `authenticated` role as a `SECURITY DEFINER` function via `/rest/v1/rpc/v1_record_payment`. Revoke `EXECUTE` or switch it to `SECURITY INVOKER` if that is not intentional.",
            "metadata": {
              "name": "v1_record_payment",
              "schema": "public",
              "language": "plpgsql",
              "arguments": "p_school_id uuid, p_invoice_id uuid, p_amount numeric, p_method text, p_idempotency_key uuid, p_reference text, p_note text",
              "security_definer": true
            },
            "observed_at": "2026-12-06T10:17:45.660Z"
          },
          {
            "detail": "Function `public.v1_register_teacher(p_school_id uuid, p_user_id uuid, p_first_name text, p_last_name text, p_specialty text)` can be executed by the `authenticated` role as a `SECURITY DEFINER` function via `/rest/v1/rpc/v1_register_teacher`. Revoke `EXECUTE` or switch it to `SECURITY INVOKER` if that is not intentional.",
            "metadata": {
              "name": "v1_register_teacher",
              "schema": "public",
              "language": "plpgsql",
              "arguments": "p_school_id uuid, p_user_id uuid, p_first_name text, p_last_name text, p_specialty text",
              "security_definer": true
            },
            "observed_at": "2026-12-06T10:17:45.660Z"
          },
          {
            "detail": "Function `public.v1_save_grade(p_school_id uuid, p_evaluation_id uuid, p_student_id uuid, p_score numeric, p_comment text)` can be executed by the `authenticated` role as a `SECURITY DEFINER` function via `/rest/v1/rpc/v1_save_grade`. Revoke `EXECUTE` or switch it to `SECURITY INVOKER` if that is not intentional.",
            "metadata": {
              "name": "v1_save_grade",
              "schema": "public",
              "language": "plpgsql",
              "arguments": "p_school_id uuid, p_evaluation_id uuid, p_student_id uuid, p_score numeric, p_comment text",
              "security_definer": true
            },
            "observed_at": "2026-12-06T10:17:45.660Z"
          },
          {
            "detail": "Function `public.v2_platform_execute(p_action text, p_payload jsonb)` can be executed by the `authenticated` role as a `SECURITY DEFINER` function via `/rest/v1/rpc/v2_platform_execute`. Revoke `EXECUTE` or switch it to `SECURITY INVOKER` if that is not intentional.",
            "metadata": {
              "name": "v2_platform_execute",
              "schema": "public",
              "language": "plpgsql",
              "arguments": "p_action text, p_payload jsonb",
              "security_definer": true
            },
            "observed_at": "2026-12-06T10:17:45.660Z"
          },
          {
            "detail": "Function `public.v2_platform_snapshot()` can be executed by the `authenticated` role as a `SECURITY DEFINER` function via `/rest/v1/rpc/v2_platform_snapshot`. Revoke `EXECUTE` or switch it to `SECURITY INVOKER` if that is not intentional.",
            "metadata": {
              "name": "v2_platform_snapshot",
              "schema": "public",
              "language": "plpgsql",
              "arguments": "",
              "security_definer": true
            },
            "observed_at": "2026-12-06T10:17:45.660Z"
          },
          {
            "detail": "Function `public.v3_branding_can_manage(p_school_id uuid)` can be executed by the `authenticated` role as a `SECURITY DEFINER` function via `/rest/v1/rpc/v3_branding_can_manage`. Revoke `EXECUTE` or switch it to `SECURITY INVOKER` if that is not intentional.",
            "metadata": {
              "name": "v3_branding_can_manage",
              "schema": "public",
              "language": "sql",
              "arguments": "p_school_id uuid",
              "security_definer": true
            },
            "observed_at": "2026-12-06T10:17:45.660Z"
          },
          {
            "detail": "Function `public.v3_branding_manage(p_school_id uuid, p_action text, p_brand jsonb)` can be executed by the `authenticated` role as a `SECURITY DEFINER` function via `/rest/v1/rpc/v3_branding_manage`. Revoke `EXECUTE` or switch it to `SECURITY INVOKER` if that is not intentional.",
            "metadata": {
              "name": "v3_branding_manage",
              "schema": "public",
              "language": "plpgsql",
              "arguments": "p_school_id uuid, p_action text, p_brand jsonb",
              "security_definer": true
            },
            "observed_at": "2026-12-06T10:17:45.660Z"
          },
          {
            "detail": "Function `public.v3_branding_public(p_school_slug text)` can be executed by the `authenticated` role as a `SECURITY DEFINER` function via `/rest/v1/rpc/v3_branding_public`. Revoke `EXECUTE` or switch it to `SECURITY INVOKER` if that is not intentional.",
            "metadata": {
              "name": "v3_branding_public",
              "schema": "public",
              "language": "plpgsql",
              "arguments": "p_school_slug text",
              "security_definer": true
            },
            "observed_at": "2026-12-06T10:17:45.660Z"
          },
          {
            "detail": "Function `public.v3_submit_saas_prospect(p_school_name text, p_contact_name text, p_contact_email text, p_contact_phone text, p_city text, p_notes text)` can be executed by the `authenticated` role as a `SECURITY DEFINER` function via `/rest/v1/rpc/v3_submit_saas_prospect`. Revoke `EXECUTE` or switch it to `SECURITY INVOKER` if that is not intentional.",
            "metadata": {
              "name": "v3_submit_saas_prospect",
              "schema": "public",
              "language": "plpgsql",
              "arguments": "p_school_name text, p_contact_name text, p_contact_email text, p_contact_phone text, p_city text, p_notes text",
              "security_definer": true
            },
            "observed_at": "2026-12-06T10:17:45.660Z"
          },
          {
            "detail": "Function `public.v4_has_responsibility(p_school uuid, p_code text)` can be executed by the `authenticated` role as a `SECURITY DEFINER` function via `/rest/v1/rpc/v4_has_responsibility`. Revoke `EXECUTE` or switch it to `SECURITY INVOKER` if that is not intentional.",
            "metadata": {
              "name": "v4_has_responsibility",
              "schema": "public",
              "language": "sql",
              "arguments": "p_school uuid, p_code text",
              "security_definer": true
            },
            "observed_at": "2026-12-06T10:17:45.660Z"
          },
          {
            "detail": "Function `public.v4_has_role(p_school uuid, p_roles text[])` can be executed by the `authenticated` role as a `SECURITY DEFINER` function via `/rest/v1/rpc/v4_has_role`. Revoke `EXECUTE` or switch it to `SECURITY INVOKER` if that is not intentional.",
            "metadata": {
              "name": "v4_has_role",
              "schema": "public",
              "language": "sql",
              "arguments": "p_school uuid, p_roles text[]",
              "security_definer": true
            },
            "observed_at": "2026-12-06T10:17:45.660Z"
          },
          {
            "detail": "Function `public.v4_is_management(p_school uuid)` can be executed by the `authenticated` role as a `SECURITY DEFINER` function via `/rest/v1/rpc/v4_is_management`. Revoke `EXECUTE` or switch it to `SECURITY INVOKER` if that is not intentional.",
            "metadata": {
              "name": "v4_is_management",
              "schema": "public",
              "language": "sql",
              "arguments": "p_school uuid",
              "security_definer": true
            },
            "observed_at": "2026-12-06T10:17:45.660Z"
          },
          {
            "detail": "Function `public.v4_is_member(p_school uuid)` can be executed by the `authenticated` role as a `SECURITY DEFINER` function via `/rest/v1/rpc/v4_is_member`. Revoke `EXECUTE` or switch it to `SECURITY INVOKER` if that is not intentional.",
            "metadata": {
              "name": "v4_is_member",
              "schema": "public",
              "language": "sql",
              "arguments": "p_school uuid",
              "security_definer": true
            },
            "observed_at": "2026-12-06T10:17:45.660Z"
          },
          {
            "detail": "Function `public.v4_is_office_staff(p_school uuid)` can be executed by the `authenticated` role as a `SECURITY DEFINER` function via `/rest/v1/rpc/v4_is_office_staff`. Revoke `EXECUTE` or switch it to `SECURITY INVOKER` if that is not intentional.",
            "metadata": {
              "name": "v4_is_office_staff",
              "schema": "public",
              "language": "sql",
              "arguments": "p_school uuid",
              "security_definer": true
            },
            "observed_at": "2026-12-06T10:17:45.660Z"
          },
          {
            "detail": "Function `public.v4_module_enabled(p_school uuid, p_code text)` can be executed by the `authenticated` role as a `SECURITY DEFINER` function via `/rest/v1/rpc/v4_module_enabled`. Revoke `EXECUTE` or switch it to `SECURITY INVOKER` if that is not intentional.",
            "metadata": {
              "name": "v4_module_enabled",
              "schema": "public",
              "language": "sql",
              "arguments": "p_school uuid, p_code text",
              "security_definer": true
            },
            "observed_at": "2026-12-06T10:17:45.660Z"
          },
          {
            "detail": "Function `public.v4_roles_for_policy(p_school uuid, p_user uuid)` can be executed by the `authenticated` role as a `SECURITY DEFINER` function via `/rest/v1/rpc/v4_roles_for_policy`. Revoke `EXECUTE` or switch it to `SECURITY INVOKER` if that is not intentional.",
            "metadata": {
              "name": "v4_roles_for_policy",
              "schema": "public",
              "language": "sql",
              "arguments": "p_school uuid, p_user uuid",
              "security_definer": true
            },
            "observed_at": "2026-12-06T10:17:45.660Z"
          },
          {
            "detail": "Function `public.v4_teacher_can(p_school uuid, p_class uuid, p_subject uuid)` can be executed by the `authenticated` role as a `SECURITY DEFINER` function via `/rest/v1/rpc/v4_teacher_can`. Revoke `EXECUTE` or switch it to `SECURITY INVOKER` if that is not intentional.",
            "metadata": {
              "name": "v4_teacher_can",
              "schema": "public",
              "language": "sql",
              "arguments": "p_school uuid, p_class uuid, p_subject uuid",
              "security_definer": true
            },
            "observed_at": "2026-12-06T10:17:45.660Z"
          },
          {
            "detail": "Function `public.v4_teacher_sees_student(p_school uuid, p_student uuid)` can be executed by the `authenticated` role as a `SECURITY DEFINER` function via `/rest/v1/rpc/v4_teacher_sees_student`. Revoke `EXECUTE` or switch it to `SECURITY INVOKER` if that is not intentional.",
            "metadata": {
              "name": "v4_teacher_sees_student",
              "schema": "public",
              "language": "sql",
              "arguments": "p_school uuid, p_student uuid",
              "security_definer": true
            },
            "observed_at": "2026-12-06T10:17:45.660Z"
          },
          {
            "detail": "Function `public.v4_user_roles(p_school uuid)` can be executed by the `authenticated` role as a `SECURITY DEFINER` function via `/rest/v1/rpc/v4_user_roles`. Revoke `EXECUTE` or switch it to `SECURITY INVOKER` if that is not intentional.",
            "metadata": {
              "name": "v4_user_roles",
              "schema": "public",
              "language": "sql",
              "arguments": "p_school uuid",
              "security_definer": true
            },
            "observed_at": "2026-12-06T10:17:45.660Z"
          }
        ]
      },
      {
        "name": "auth_leaked_password_protection",
        "title": "Leaked Password Protection Disabled",
        "level": "WARN",
        "facing": "EXTERNAL",
        "categories": [
          "SECURITY"
        ],
        "description": "Leaked password protection is currently disabled.",
        "remediation": "https://supabase.com/docs/guides/auth/password-security#password-strength-and-leaked-password-protection",
        "count": 1,
        "findings": [
          {
            "detail": "Supabase Auth prevents the use of compromised passwords by checking against HaveIBeenPwned.org. Enable this feature to enhance security.",
            "metadata": {
              "type": "auth",
              "entity": "Auth"
            }
          }
        ]
      }
    ]
  }
}
```

Les alertes advisor sont des indices, pas une preuve de vulnérabilité exploitable. REF-004-E : inventaire SQL publié ; configuration Auth/Data API et tests HTTP/Storage restent non vérifiés.

## 6. REF-004-F — Isolation des quatre espaces

Règles cibles (non certification). Le contexte sélectionné, une route et un abonnement ne confèrent aucun droit. Chaque requête doit combiner identité vérifiée, autorité active, tenant, opération, périmètre dossier, module et mandat éventuel. Refus par défaut ; exceptions plateforme explicites, auditables et minimales.

| Espace | Autorité et périmètre | Interdictions / critères |
|---|---|---|
| Plateforme | Gouvernance SaaS, offres, abonnements, création/suspension groupe et école | Pas d'accès individuel systématique sans finalité autorisée ; aucune confusion entre paiement SaaS et scolaire |
| Groupe | Un groupe par école à un instant donné ; création/suspension par plateforme ou validation ; rattachement école existante avec consentement explicite, sauf création par groupe | Agrégats par défaut ; accès individuel seulement sur mandat explicite ; rôles groupe distincts des rôles école ; conflits arbitrés dans cadre plateforme |
| Établissement | Owner autorité locale complète, y compris facturation scolaire ; directeur et finance selon délégation ; autres rôles selon permission | Aucun accès école B via rôle école A ; aucune auto-attribution ; module actif ne suffit pas |
| Famille/Élève | Parent uniquement enfants liés actifs ; élève uniquement dossier propre ; enseignant dans espace école selon affectations | Pas de listes globales, dossiers tiers, données RH ou financières d'autrui |

### 6.1 Finances
SaaS : platform_* et saas_* relèvent de plateforme et consultation abonnement propre ; finance scolaire : invoices/payments et school_invoices/school_payments/caisse relèvent de l'école. Owner conserve autorité scolaire ; finance/directeur opèrent selon mandat. Aucun héritage de rôle entre domaines. RPC atomiques, contrôle tenant des FK, montant et état, audit, idempotence et rapprochement ; grants directs minimaux. Les cinq tables vérifiées en E n'ont pas de grants table INSERT/UPDATE/DELETE pour authenticated ; colonnes et HTTP restent à vérifier. DELETE n'utilise pas WITH CHECK.

### 6.2 Délégations et responsabilités
Mandant autorisé, bénéficiaire identifié, école/groupe et opération explicites, début/fin ou durée permanente explicitement approuvée, révocation immédiate côté serveur, audit avant/après, pas de cascade ni droits supérieurs au mandant. Tester v3_delegations_access et v4_resp_write, role_permissions et memberships. Les tables de délégation et responsabilités étaient vides lors de C : aucun scénario effectif démontré.

### 6.3 Enseignants et familles
v4_teacher_can combine management/plateforme et rôle teacher avec affectations memberships, coefficients, timetable ou homeroom. Liste matières vide permet toute matière dans la branche membership ; homeroom ne filtre pas explicitement school_id dans le helper : vérifier intégrité FK et arbitrage métier. Vérifier dates, révocation et cohérence classe/matière/école. is_parent_of_student combine trois sources OR (student_guardians, guardian_relationships active, students.parent_user_id) : révocation doit neutraliser toutes les sources pertinentes. is_student_self utilise students.user_id. Aucun test JWT exécuté.

### 6.4 Multi-établissements
Sélection explicite et validation serveur à chaque mutation ; pas de fallback silencieux sur première école. Session et contexte doivent partager source canonique, rôle par école, année scolaire de même tenant, invalidation des caches au changement, absence de mélange entre onglets et mobile. Tester sélection invalide, changement de rôle, révocation, module désactivé et accès direct. Groupe non opérationnel selon C.

### 6.5 Matrice de recette cible (à exécuter ultérieurement)
| Acteur | Cas positif | Cas négatif |
|---|---|---|
| anon | Branding/prospect intentionnels | Facture, dossier, upload privé |
| plateforme | Administration SaaS autorisée | Mutation scolaire hors mandat explicite |
| groupe | Agrégats écoles rattachées | Dossier individuel sans mandat, école non rattachée |
| owner A | Administration et finance A | Mutation B, gestion commerciale plateforme |
| directeur/finance A | Opération déléguée A | Auto-attribution, mandat expiré, SaaS |
| enseignant A | Classe/matière assignée | Classe non assignée, école B |
| parent A | Enfant lié | Enfant tiers, lien révoqué |
| élève A | Dossier propre | Dossier autre élève |
| utilisateur multi-écoles | Droits propres au contexte choisi | Contexte invalide, fuite cache, mutation croisée |
| rôle révoqué | Accès public légitime | Accès privé après révocation |
| module désactivé | Modules autorisés | Action du module désactivé |

Pour chaque cas : SELECT/INSERT/UPDATE/DELETE, RPC, route/action serveur, Storage et mobile si applicable ; vérifier statut, lignes et absence d'effet non autorisé. Fixtures isolées, aucune donnée réelle. Ces tests ne sont pas exécutés dans REF004.

## 7. REF-004-G — Registre consolidé des écarts

Priorités proposées : P0 bloqueur sécurité/intégrité à investiguer avant production ; P1 important ; P2 durcissement/arbitrage ; P3 documentation. Une alerte statique n'est pas une vulnérabilité confirmée. Les identifiants SEC-REF sont nouveaux et regroupent les causes, sans effacer les preuves A–E.

| ID | Priorité | Statut | Écart | Objets concernés | Correction et critère d'acceptation | LOTS | Politiques B |
|---|---|---|---|---|---|---|---|
| SEC-REF-01 | P0 | Risque | Autorité hybride et adhésions vides | memberships, school_memberships, school_roles, role_permissions; v4_user_roles, has_school_membership | Cartographier les consommateurs, choisir référentiel canonique, migrer sans perte des droits/dates; tester révocation et absence de membership | 02,03,06,16 | A/C/D/E/F |
| SEC-REF-02 | P0 | Risque | Élévation de privilèges et délégations | delegations, memberships, role_permissions, school_roles, v4_school_responsibilities; v4_has_role | Interdire auto-attribution, droits supérieurs, cascade; contrôler mandant, mandat, expiration, révocation et audit | 02,03,06,16 | 95, 176, 208, 276, 359 |
| SEC-REF-03 | P0 | Risque | Autorité plateforme et profil | platform_admins, profiles, user_profiles; is_platform_admin, is_super_admin; school-context.ts, session-view.ts | Aligner les sources d'autorité, protéger champs privilégiés, vérifier MFA et audit; tester profil modifié et admin révoqué | 02,03,04,16 | A/C/D/E/F |
| SEC-REF-04 | P0 | Risque | Contexte école ambigu | school-context.ts, session-view.ts; schools | Exiger school_id explicite pour mutation, refuser sélection invalide, revalider droits côté serveur; tester A/B et onglets concurrents | 03,06,09,10,15,16 | A/C/D/E/F |
| SEC-REF-05 | P0 | Risque partiellement mitigé | Écritures financières directes | fee_class_prices, fee_types, invoices, payments, school_fee_schedules; school_invoices, school_payments, school_cash_registers | Grants table INSERT/UPDATE/DELETE absents sur cinq tables vérifiées; vérifier grants colonne et autres tables, imposer RPC atomiques et tests HTTP négatifs | 02,08,16 | 112, 113, 114, 116, 119, 120, 122, 123, 155, 156, 158, 159, 191, 192, 194, 195, 257 |
| SEC-REF-06 | P0 | Confirmé (grant) | RPC facture anon et surcharge | sms_create_school_invoice OID 23697 vs 23135 | Révoquer EXECUTE anon/PUBLIC sur signature six paramètres après cartographie; conserver contrôle auth.uid, M05, tenant; arbitrer school_admin et surcharge; tester refus | 02,08,16 | A/C/D/E/F |
| SEC-REF-07 | P0 | Risque | Finance SaaS vs scolaire | platform_billing_documents, platform_plans/subscriptions, saas_invoices/payments/subscriptions; v4_saas_subscriptions_scope | Choisir modèle SaaS canonique, séparer écritures et droits; tester DELETE owner et absence de droit finance scolaire sur SaaS | 02,04,08,16 | 199 |
| SEC-REF-08 | P0 | Risque | Mutations académiques et approbations | academic_years, approval_requests | Restreindre DELETE et transitions, protéger année active et séparation demandeur/approbateur; tester membre simple | 02,06,07,16 | 2, 16 |
| SEC-REF-09 | P0 | Risque | Fonctions privilégiées | 77 SECURITY DEFINER, 70 EXECUTE authenticated, propriétaires privilégiés | Revue de flux par signature, dépendances, contrôle identité/tenant avant effet, grants minimaux, tests négatifs; distinguer triggers/helpers/RPC | 02,03,08,16 | A/C/D/E/F |
| SEC-REF-10 | P0 | Risque | Confidentialité documents | storage.objects v4_school_docs_read, v3_school_docs_write; school_documents, school_document_grants, attendance_justifications | Vérifier lecture staff/teacher à l'échelle école, imposer relation dossier et catégorie, cohérence chemin/tenant, expiration des grants; tester documents RH/élèves étrangers | 02,03,09,10,13,16 | A/C/D/E/F |
| SEC-REF-11 | P1 | Manquant | Groupe scolaire | school_groups, /group/page.tsx | Construire adhésions groupe indépendantes, rattachement consenti, agrégats, délégation explicite; tester groupe sans mandat | 03,05,16 | A/C/D/E/F |
| SEC-REF-12 | P1 | Confirmé (état DEV) | Matrice granulaire non peuplée | role_permissions, memberships, school_memberships, delegations, v4_school_responsibilities | Définir scopes et seed contrôlé après validation; ne pas assimiler tables vides à absence de droits | 01,03,06,16 | A/C/D/E/F |
| SEC-REF-13 | P1 | Risque | Module souscrit vs permission | module-guard.ts; M01/M14; v4_module_enabled | Contrôler abonnement et permission séparément sur chaque action; tester module désactivé et accès direct | 03,06,07,09,10,16 | A/C/D/E/F |
| SEC-REF-14 | P1 | Risque | Invitations et métadonnées | auth/continue/page.tsx, saas_invitation_send_reservations; saas_manage_owner_invitation | Ne jamais autoriser via user_metadata; valider identité, cible, expiration, usage unique et transitions serveur | 02,03,04,16 | 223, 225 |
| SEC-REF-15 | P1 | Risque | Affectations enseignants et mutations pédagogiques | v4_teacher_can, class_subject_coefficients, homework_assignments, timetable_slots, classes, memberships | Valider école/classe/matière et dates; arbitrer liste matières vide, homeroom et affectations historiques; restreindre DELETE | 02,07,10,16 | 74, 142 |
| SEC-REF-16 | P1 | Risque | Relations famille et élève | is_parent_of_student, is_student_self, student_guardians, guardian_relationships, students | Unifier liens actifs, vérifier révocation sur les trois branches OR et cohérence tenant; tester parent A/B et élève | 02,03,09,10,16 | A/C/D/E/F |
| SEC-REF-17 | P1 | Risque | Messages | messages, v3_messages_access | Limiter lecture/effacement aux participants et droits de modération; tester tiers école | 02,11,16 | 177 |
| SEC-REF-18 | P1 | Risque | Prospects publics | v3_submit_saas_prospect | Valider champs, taille, anti-abus, limitation débit et journalisation sans données sensibles | 02,04,16 | A/C/D/E/F |
| SEC-REF-19 | P1 | Confirmé | Mots de passe compromis | Supabase Auth advisor | Activer protection selon offre, vérifier configuration et tests; MFA pour rôles sensibles | 02,16 | A/C/D/E/F |
| SEC-REF-20 | P1 | Non vérifié | Auth, sessions et Data API | Dashboard Auth/Data API; SSR cookies, SecureStore | Vérifier JWT, refresh, MFA, révocation, confirmations, rate limits, schémas exposés; tests HTTP sans mutation réelle | 02,03,15,16 | A/C/D/E/F |
| SEC-REF-21 | P1 | Risque | search_path et privilèges complémentaires | 25 SECDEF search_path public (REF003), vues, grants colonnes/séquences/default ACL | Durcir chemins, qualifier objets, vérifier pg_temp, security_invoker et droits hérités | 02,16 | A/C/D/E/F |
| SEC-REF-22 | P1 | Risque | Storage public et chemins | logos, school-assets, madrassaos-branding; legacy guards, v3_branding_upload | Limiter public aux assets autorisés, vérifier UUID chemin, permissions cumulées, MIME réel, taille, upsert et suppression | 02,13,14,16 | A/C/D/E/F |
| SEC-REF-23 | P2 | À arbitrer | Catalogues globaux | legal_articles, modules, platform_plans | Valider publication intentionnelle et absence de données privées; conserver lecture globale si légitime | 01,04,13,16 | 162, 180, 200 |
| SEC-REF-24 | P2 | À arbitrer | Branding public | v3_branding_public | Minimiser données, vérifier école active et publication intentionnelle; conserver anon si justifié | 04,13,14,16 | A/C/D/E/F |
| SEC-REF-25 | P2 | À vérifier | Compteurs RLS sans politique | school_credit_counters, school_invoice_counters | Conserver deny-by-default si RPC seules; vérifier grants et accès effectif | 02,08,16 | A/C/D/E/F |
| SEC-REF-26 | P2 | Confirmé | Extension vector dans public | extension vector | Évaluer déplacement vers schéma dédié et dépendances avant migration | 02,16 | A/C/D/E/F |
| SEC-REF-27 | P2 | Risque UX | Routes et refus d'accès | session-view.ts, auth/continue/page.tsx, module-guard.ts | Harmoniser routes et messages, éviter fuite de contexte, tester navigation multi-rôle | 03,14,15,16 | A/C/D/E/F |
| SEC-REF-28 | P1 | Manquant / non vérifié | Couverture pièces jointes | school-documents, massar-imports; justificatifs, devoirs, messages, avatars, RH | Inventorier usages et droits par catégorie; pas de bucket dédié obligatoire; liens signés courts et tests de révocation | 09,10,11,12,13,15,16 | A/C/D/E/F |
| SEC-REF-29 | P3 | Dette documentaire | Traçabilité et critères d'analyse | REF004 A–E, rapports, 359 politiques | Uniformiser identifiants, distinguer preuves et hypothèses, conserver snapshot et tests de non-régression | 01,16 | A/C/D/E/F |
| SEC-REF-30 | P1 | Non vérifié | Recette de sécurité | RLS/RPC/Storage/Auth/PostgREST, toutes routes et Server Actions | Exécuter matrice JWT avec fixtures isolées, preuves de refus et absence d'effets; revue complète des chemins SECDEF | 02,03,16 | A/C/D/E/F |

### 7.1 Traçabilité exhaustive des alertes explicites B
- Politique 2 — academic_years / v3_academic_years_manage → SEC-REF-08
- Politique 16 — approval_requests / v3_approval_requests_access → SEC-REF-08
- Politique 74 — class_subject_coefficients / v3_csc_tenant → SEC-REF-15
- Politique 95 — delegations / v3_delegations_access → SEC-REF-02
- Politique 112 — fee_class_prices / P0 managers delete fee_class_prices → SEC-REF-05
- Politique 113 — fee_class_prices / P0 managers insert fee_class_prices → SEC-REF-05
- Politique 114 — fee_class_prices / P0 managers update fee_class_prices → SEC-REF-05
- Politique 116 — fee_class_prices / v1_finance_role_boundary → SEC-REF-05
- Politique 119 — fee_types / School members can delete fee_types → SEC-REF-05
- Politique 120 — fee_types / School members can insert fee_types → SEC-REF-05
- Politique 122 — fee_types / School members can update fee_types → SEC-REF-05
- Politique 123 — fee_types / v1_finance_role_boundary → SEC-REF-05
- Politique 142 — homework_assignments / v3_homework_assignments_access → SEC-REF-15
- Politique 155 — invoices / School members can delete invoices → SEC-REF-05
- Politique 156 — invoices / School members can insert invoices → SEC-REF-05
- Politique 158 — invoices / School members can update invoices → SEC-REF-05
- Politique 159 — invoices / v1_finance_role_boundary → SEC-REF-05
- Politique 162 — legal_articles / v3_legal_articles_auth_read → SEC-REF-23
- Politique 176 — memberships / v3_memberships_write → SEC-REF-02
- Politique 177 — messages / v3_messages_access → SEC-REF-17
- Politique 180 — modules / Lecture modules pour tous → SEC-REF-23
- Politique 191 — payments / School members can delete payments → SEC-REF-05
- Politique 192 — payments / School members can insert payments → SEC-REF-05
- Politique 194 — payments / School members can update payments → SEC-REF-05
- Politique 195 — payments / v1_finance_role_boundary → SEC-REF-05
- Politique 199 — platform_billing_documents / v3_platform_billing_docs_admin → SEC-REF-07
- Politique 200 — platform_plans / v1_plans_authenticated_read → SEC-REF-23
- Politique 208 — role_permissions / v3_role_permissions_manage → SEC-REF-02
- Politique 223 — saas_invitation_send_reservations / saas_invitation_send_reservations_insert → SEC-REF-14
- Politique 225 — saas_invitation_send_reservations / saas_invitation_send_reservations_update → SEC-REF-14
- Politique 257 — school_fee_schedules / v3_fee_schedules_access → SEC-REF-05
- Politique 276 — school_roles / v3_school_roles_write → SEC-REF-02
- Politique 359 — v4_school_responsibilities / v4_resp_write → SEC-REF-02

### 7.2 Correspondance des 16 LOTS
| LOT | Domaine | Registre associé |
|---|---|---|
| 01 | Référentiel produit | SEC-REF-12, SEC-REF-23, SEC-REF-29 |
| 02 | Supabase sécurité | SEC-REF-01, SEC-REF-02, SEC-REF-03, SEC-REF-05, SEC-REF-06, SEC-REF-07, SEC-REF-08, SEC-REF-09, SEC-REF-10, SEC-REF-14, SEC-REF-15, SEC-REF-16, SEC-REF-17, SEC-REF-18, SEC-REF-19, SEC-REF-20, SEC-REF-21, SEC-REF-22, SEC-REF-25, SEC-REF-26, SEC-REF-30 |
| 03 | Rôles permissions | SEC-REF-01, SEC-REF-02, SEC-REF-03, SEC-REF-04, SEC-REF-09, SEC-REF-10, SEC-REF-11, SEC-REF-12, SEC-REF-13, SEC-REF-14, SEC-REF-16, SEC-REF-20, SEC-REF-27, SEC-REF-30 |
| 04 | Plateforme SaaS | SEC-REF-03, SEC-REF-07, SEC-REF-14, SEC-REF-18, SEC-REF-23, SEC-REF-24 |
| 05 | Groupe | SEC-REF-11 |
| 06 | Administration scolaire | SEC-REF-01, SEC-REF-02, SEC-REF-04, SEC-REF-08, SEC-REF-12, SEC-REF-13 |
| 07 | Pédagogie | SEC-REF-08, SEC-REF-13, SEC-REF-15 |
| 08 | Finance | SEC-REF-05, SEC-REF-06, SEC-REF-07, SEC-REF-09, SEC-REF-25 |
| 09 | Parent | SEC-REF-04, SEC-REF-10, SEC-REF-13, SEC-REF-16, SEC-REF-28 |
| 10 | Enseignant/élève | SEC-REF-04, SEC-REF-10, SEC-REF-13, SEC-REF-15, SEC-REF-16, SEC-REF-28 |
| 11 | Communication | SEC-REF-17, SEC-REF-28 |
| 12 | RH/logistique | SEC-REF-28 |
| 13 | Documents/intégrations | SEC-REF-10, SEC-REF-22, SEC-REF-23, SEC-REF-24, SEC-REF-28 |
| 14 | Design UX | SEC-REF-22, SEC-REF-24, SEC-REF-27 |
| 15 | Mobile | SEC-REF-04, SEC-REF-20, SEC-REF-27, SEC-REF-28 |
| 16 | Recette production | SEC-REF-01, SEC-REF-02, SEC-REF-03, SEC-REF-04, SEC-REF-05, SEC-REF-06, SEC-REF-07, SEC-REF-08, SEC-REF-09, SEC-REF-10, SEC-REF-11, SEC-REF-12, SEC-REF-13, SEC-REF-14, SEC-REF-15, SEC-REF-16, SEC-REF-17, SEC-REF-18, SEC-REF-19, SEC-REF-20, SEC-REF-21, SEC-REF-22, SEC-REF-23, SEC-REF-24, SEC-REF-25, SEC-REF-26, SEC-REF-27, SEC-REF-28, SEC-REF-29, SEC-REF-30 |

Ordre proposé : autorité canonique et isolation (02/03), grants/RPC finance (02/08), SaaS/groupe (04/05), parcours métier et fichiers (06–15), recette transversale (16). LOT01 arbitre les règles avant changements. Ne pas appliquer de migration ni révoquer de privilège sans validation et tests de dépendance.

## 8. REF-004-H — Consolidation et clôture documentaire

- A : architecture et helpers ; B1–B6 : 359 politiques publiques ; C : rôles et permissions, cinq fichiers sources ; D : 77 signatures et corps SQL, analyse statique ; E : 315 couples relation/rôle, 5 buckets, 9 politiques Storage et advisor ; F : règles et matrice de recette ; G : 30 causes consolidées, 33 politiques explicitement signalées reliées au registre.
- Couverture documentaire : 13/13 micro-missions traitées, E partielle pour paramètres Auth/Data API ; clôture du livrable, non validation intégrale de la sécurité.
- Réserves : pas de nouveau snapshot DEV dans F/G/H, pas de test JWT/HTTP/Storage, pas de revue exhaustive des Server Actions ni de preuve de dominance des contrôles SECDEF. Les alertes advisor et les grants reflètent les extractions précédentes.
- Erratum documentaire : dans E, l'expression Storage 3 v3_branding_upload présente une rupture de chaîne avant ::text (échappement du caractère dollar lors de génération). Ne pas utiliser cette transcription comme SQL exécutable ; vérifier la définition live avant correction. Les 77 corps SECDEF ont été comparés au live lors de D/E.
- Aucun changement applicatif ou Supabase. Publication documentaire uniquement. NO GO production maintenu.
- Suite : REF-005, catalogue des 244 sous-modules, traçabilité code/base/parcours/tests, distinction réel/partiel/maquette/absent.

