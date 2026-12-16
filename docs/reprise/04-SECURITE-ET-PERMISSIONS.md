# 04 — Sécurité et permissions (M00, analyse statique uniquement)

## Chaîne d'authentification réelle (`session-view.ts`)
Connexion → Supabase Auth (`getUser`) → profil `profiles` → RPC `is_platform_admin` → `memberships` actives (séparées) → `schools` → `school_roles` → `group_memberships` (comptes groupe sans membership école) → permissions effectives (`getEffectivePermissionsForUser`) → features désactivées (`school_feature_settings`) → `landingRoute` selon rôle (`school_roles.route`).
- Correctif `9881740` présent et étendu ; erreurs RBAC en **fail-closed** ; jeton périmé (`refresh_token_already_used`…) → retour « non connecté » sans 500.
- Redirection `:continue` « Aucune affectation active » : le code de résolution est en place ; le parcours navigateur réel reste **NOT TESTED**.

## Systèmes d'affectation actifs
`memberships` (école) + `school_roles` + `profiles.role` (dont `super_admin`) + `group_memberships` (groupe) + `role_feature_groups` (cumul SF003-L05) + `role_permissions` via RBAC. Risque de coexistence géré dans `session-view.ts` par ordre de priorité (admin > owner > rôle école > rôle groupe), mais à auditer en base réelle.

## Base (statique)
- 385 politiques `CREATE POLICY` dans les migrations locales ; 160 fonctions `SECURITY DEFINER` — audit `search_path`/grants **non réalisé** en M00 (à faire en Mission 01 avec accès DEV lecture seule).
- Webhooks : migration ACL colonne `secret` présente ; secrets exclus des lectures UI (tests présents). Valeur jamais lue en M00.
- CI : la clé **publishable** (anon) du projet DEV figure en clair dans `phase-1-validation.yml` — normal pour une clé anon/publishable, mais à confirmer qu'aucune clé `service_role` n'est exposée dans le dépôt (recherche M00 : aucune occurrence `service_role` côté client trouvée dans `apps/web/src` hors tests — à re-vérifier exhaustivement).

## Anomalies sécurité potentielles (hypothèses, non prouvées)
- P1 hypothèse : fonctions DEFINER sans `search_path` sécurisé (à prouver par analyse SQL).
- P1 hypothèse : tables métier sans RLS en base distante (les migrations locales activent RLS sur 77 occurrences — couverture réelle inconnue).
- Aucun accès distant n'a été tenté en M00 : `SECURITE = BLOCKED` pour la preuve distante, `PARTIAL` pour l'analyse statique.
