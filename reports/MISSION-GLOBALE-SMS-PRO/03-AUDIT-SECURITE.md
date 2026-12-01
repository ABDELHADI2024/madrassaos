# Mission 3 & 4 — Audit de sécurité

## Fonctions SECURITY DEFINER (31 dans les migrations)
Toutes les fonctions métier critiques sont SECURITY DEFINER. Après application des patches DEV, les 3 fonctions d'envoi d'invitation vérifient `auth.uid() IS NULL OR NOT COALESCE(public.is_platform_admin(), false)` en tête.

## Privilèges `anon`
Dans les migrations Git : seules 2 fonctions sont accordées à `anon` :
1. `v3_branding_public(text)` — résolution publique de marque d'école
2. `v3_submit_saas_prospect(text, text, text, text, text, text)` — soumission de prospect public

Le CTO déclare 8 fonctions SECURITY DEFINER accessibles anonymement sur DEV. Ce chiffre ne peut pas être vérifié sans accès à la base DEV. Les 6 fonctions supplémentaires pourraient exister dans le schéma préexistant (hors migrations Git).

## Privilèges `authenticated`
24 fonctions accordées à `authenticated` dans les migrations. Toutes contiennent des gardes métier internes (`is_platform_admin()`, `auth.uid()`, email confirmé, etc.).

## Isolation inter-établissements
Les politiques RLS v4 utilisent `school_id`, `has_school_membership()`, `has_school_role()`, `is_school_owner()`, `is_platform_admin()` pour cloisonner par établissement.

## Patches de sécurité appliqués (DEV)
- `cto04-invitation-acl-hardening.sql` : REVOKE sur `authenticated` pour les tables de réservation, GRANT sélectif
- `cto04-invitation-rpc-auth.sql` : garde `is_platform_admin()` sur les 3 fonctions d'envoi
- `role-permissions-strict-owner.sql` : `is_strict_school_owner()`, politiques restrictives
- `school-roles-restrict-system-mutations.sql` : protection des rôles système (owner, super_admin, director, school_admin)
- `memberships-sensitive-role-guard.sql` : protection des memberships à rôles sensibles
- `delegation-write-guards.sql` : pas de délégation de rôles owner/super_admin, pas de suppression
- `delegation-lifecycle.sql` : immutabilité de l'identité, états terminaux
- `platform-admins-write-lock.sql` : `platform_admins` en lecture seule pour authenticated

## Écritures directes contournant les procédures métier
Les tables SaaS (`saas_subscriptions`, `saas_invoices`, `saas_payments`, `saas_owner_invitations`) ont `REVOKE INSERT, UPDATE, DELETE, TRUNCATE ... FROM PUBLIC, anon, authenticated`. Les écritures passent par les RPC SECURITY DEFINER. Les triggers d'immutabilité bloquent les modifications directes sur l'historique commercial.

## Verdict sécurité
✅ PASS pour le périmètre des migrations et des patches DEV.
⚠️ PARTIAL pour les 8 fonctions SECURITY DEFINER sur anon déclarées par le CTO (non vérifiables sans accès DB).
⚠️ PARTIAL pour les 45 tables sans RLS dans les migrations (schéma préexistant hors périmètre des 47 migrations).
