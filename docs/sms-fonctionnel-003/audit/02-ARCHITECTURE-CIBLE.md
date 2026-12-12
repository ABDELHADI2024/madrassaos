# Architecture détaillée — delta minimal sur l'existant

Principe (02-MOTEUR-CENTRAL) : **un seul système de memberships**. On compose les primitives existantes ; on n'ajoute que ce qui manque pour la configurabilité par le propriétaire d'école.

## Conservé tel quel
- Auth Supabase (sessions cookie `@supabase/ssr`, middleware, `/auth/continue` + `session-view` avec `landingRoute`).
- `memberships` (affectation utilisateur↔école↔rôle, `assigned_class_ids/subject_ids`), `school_roles` (`code/label/route`, renommables sans changer l'identifiant), `role_permissions`, `delegations` (octrois temporaires), `profiles`.
- Interrupteurs M01–M14 (`schools.enabled_modules`, garde middleware + `module-guard`) : activation commerciale par école, inchangée.
- RPC `sms_*` (26 noms) et gardes RLS existantes (`is_parent_of_student`, `v4_has_role`, séparation demandeur/approbateur dans les requêtes).
- `school_tasks`, `messages`, `notifications_log` + outbox PH4, `audit_logs`.

## Ajouts minimaux proposés (lot SF003-L04/L05/L06, à valider avant codage)

### A. Groupes de contenus par profil (`role_feature_groups`)
Table de liaison `school_role_feature_groups(school_id, role_id, feature_group_code)` : la « base » + les groupes supplémentaires (18 école / 6 groupe) sont des codes stables référencés par l'app-shell à la place des clés codées en dur (`communication`, `hr`…)
→ `feature_group_code` est un code, le libellé affichée reste renommable. Le menu devient : sections visibles = intersection abonnement (M01–M14) × groupes du rôle × permissions. Les rôles fantômes `communication`/`hr` deviennent de vrais groupes de contenus applicables à tout profil.

### B. Refus explicites
Colonne `effect` (`allow|deny`) sur `role_permissions` (défaut `allow`) : les refus explicites priment (proposition 02 à valider au lot L05), calculés dans `rbac-core.ts` (fonction pure déjà testée) et répercutés côté RLS via les fonctions existantes (`v4_has_role`/`has_permission`) — aucun contournement UI.

### C. Définitions de circuits versionnées
Deux tables nouvelles, scopées école :
- `workflow_definitions(school_id, code stable, label renommable, version, trigger_type, is_active, config jsonb)` — les 20 circuits de 03-CIRCUITS sont des **modèles par défaut** insérés à la création d'école, jamais des rôles imposés.
- `workflow_steps(definition_id, step_order, label, executor_role_id nullable, executor_user_id nullable, substitute_user_id nullable, recipients jsonb, permission_code/circuit)`.
Exécution : une ligne par instance dans une table `workflow_instances` rattachée aux objets existants (`approval_requests` devient l'instance générique : `requester/approver/decided_at` déjà présents ; ajout de `definition_id/step_id` seulement). Aucun second système d'approbation : l'action `decideApproval` actuelle est généralisée, pas dupliquée.
Suppléance : réutilise `delegations` (octroi temporaire borné) plutôt qu'un nouveau mécanisme.

### D. Consolidation tâches
Un seul service serveur pour `school_tasks` (aujourd'hui dupliqué entre `communication/actions.ts` et `school/tasks/actions.ts`), exposé aux circuits C (étape = tâche assignable à une personne ou un rôle).

### E. Association parent à l'inscription (circuit 2)
À l'inscription (conversion d'admission), si le responsable n'a pas de compte : créer l'utilisateur Auth (service-role serveur, patron déjà utilisé pour les comptes démo INT2) + membership `parent` + lien `guardians.user_id`, mot de passe initial jamais stocké en clair (invitation par e-mail ou mot de passe temporaire communiqué hors système — à trancher au lot L12).

## Invariants à préserver (tests du lot moteur)
Refus par défaut · pas d'auto-attribution de droits · un permission ne franchit ni tenant, ni famille, ni classe, ni périmètre médical · séparation demandeur/approbateur financière · école indépendante sans groupe fonctionnelle · changement de droits sans casser les demandes en cours (attribution conservée ou réaffectée explicitement, historisée dans `audit_logs`).

## Ordre d'implémentation compatible
Migrations **expand/contract** uniquement (jamais de `db push` en masse vu la dérive §5 du rapport d'écarts : d'abord réconcilier les 46 fichiers locaux / 19 versions orphelines au lot L01/L02). Chaque ajout = nouvelle migration datée + RLS + GRANT `authenticated` (leçon FONC-008) + tests vitest sur `rbac-core`/domaine + recette navigateur avant merge.
