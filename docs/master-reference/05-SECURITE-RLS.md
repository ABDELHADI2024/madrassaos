# MADRASSAOS — Sécurité et RLS (REF-004)

Date 2026-12-06. DEV sms-pro-dev. Statut intermédiaire A/B1. Lecture seule, métadonnées et corps de helpers ; aucun test JWT ni modification. Référence : 04-BASE-DE-DONNEES.md, commit c0a093f5e56ccf846e707df4d99b4bfb7d84194f.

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

### REF-004-B2 à B6

En attente (61–359).

## 3. REF-004-C à H

En attente : rôles, fonctions sensibles, grants/Storage/Auth, isolation quatre espaces, matrice des écarts, consolidation. NO GO production maintenu.
