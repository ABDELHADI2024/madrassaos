# 07 — Matrice des permissions (LOT 14 — base vérifiée)

Source : requêtes réelles sur `role_permissions` (493 lignes), `school_roles` (52), `memberships`, RLS activée sur toutes les tables `public` observées.

## Permissions fines par rôle (École Démonstration)
owner=1 (`*`), director=34, school_admin=18, pedagogic_director=16, teacher=11, secretary=10, admissions=7, surveillant_general=7, parent=6, finance=5, staff=5, student=5, hr=2, communication=2, transport_manager=2, canteen_manager=2, librarian=2, nurse=2, surveillant=2.

## Mécanismes de contrôle vérifiés (code)
- **Middleware** (`apps/web/src/middleware.ts`) : authentification obligatoire hors `/` et `/auth/*` ; `/platform/*` réservé `is_platform_admin` ; garde module M01–M14 par école ; **nouveau** : garde MFA AAL2 si facteur vérifié (ANOM-004, branche `feat/arch-027-conformite`).
- **RLS** : `rls_enabled=true` sur toutes les tables listées (public + auth, hors tables OAuth/SSO vides).
- **RPC sensibles** : gardes `is_platform_admin()` (provisioning démo, ouverture école), `SECURITY DEFINER` + `search_path=''`.
- **Isolation** : memberships par école (`school_id` + `role_id`), restrictions portails parent/élève/enseignant via affectations (profils + `student_guardians`/`guardian_relationships`).

## Tests d'accès interdits
- Non authentifié → redirection `/auth/login` : **PASS** (middleware).
- Non-platform-admin → `/platform` : redirection `/school/dashboard?error=platform_admin_required` (code vérifié ; test Chromium avec compte teacher : NOT TESTED dans cette session).
- Module non souscrit → blocage serveur + redirection : code vérifié ; test d'activation/désactivation : NOT TESTED (lot 12).
- Isolation inter-écoles : RLS par membership (structure vérifiée) ; test croisé avec deux écoles : NOT TESTED (à exécuter LOT 14).

## Anomalies permissions
- ANOM-004 MFA : cause racine = aucun contrôle d'assurance dans le flux login (bannière statique seulement) → correctif implémenté (middleware + continue + page /auth/mfa), **non déployé en production** (branche + preview à valider).
- Couverture fine faible des rôles émergents (2 permissions) vs catalogue : à aligner (lot 12).
