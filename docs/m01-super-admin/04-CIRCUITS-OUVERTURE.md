# M01-04 — Circuits d'ouverture (autonome + assisté)

## Backend réel (vérifié en base DEV)
RPC `school_opening_*` (SECURITY DEFINER, gardes AAL2 + rôles) :
- `school_opening_submit` : soumission (rôle `opening.submit`, AAL2, école draft avec revue requise) → crée la version figée (snapshot) ; resoumission en V+1 uniquement depuis `needs_more_info` (les anciennes versions sont conservées).
- `school_opening_decide` : décision Super Admin AAL2 — avec catégorie → **demande de complément** (statut `needs_more_info`, complément versionné : catégorie/élément/correction) ; sans catégorie → vérifie bloqueurs + snapshot inchangé + auteur toujours habilité → **approuve + active atomiquement** (`saas_transition_school_status` essai/actif selon plan).
- `school_opening_review` : vue de revue (snapshot courant vs soumis, écarts, confirmations requises).
- `school_opening_confirm` / `school_opening_enable_families` : confirmation propriétaire puis ouverture séparée des accès familles.
- `school_opening_actor_can(p_school, p_actor, p_permission)` : habilitations par personne (mandats/délégations).

Données DEV : école démo V1 `approved` (familles ouvertes) ; école « Recette Ouverture Lot 1 » V1 `under_review` (familles fermées) — terrain de test réel pour M01-D/E.

## M01-E autonome — état
1. Brouillon créé (INT2, prouvé) → 2. Invitation propriétaire (préparer/envoyer/révoquer, prouvé en code + autopsie) → 3. Acceptation (`/auth/owner-invitation` → `/auth/accept-invitation`, corrigée en recette antérieure) → 4-6. Préparation école (configuration existante) → 8. Soumission V1 (RPC) → 9-11. Examen Super Admin (**écran développé en M01** : complément V1 → resoumission V2) → 12. Approbation+activation atomique (RPC) → 13-14. Ouverture familles séparée (RPC existante, action école).
Verdict : **PARTIEL/BLOCKED AAL2** — chaîne RPC complète ; en M01-BIS, sur l'école « Recette Ouverture » (V1 `under_review`), la demande de complément via l'UI Super Admin est **refusée avec le message explicite « Vérification MFA (AAL2) requise pour cette décision »** (preuve runtime, garde `is_aal2_verified()` de `school_opening_decide`). Aucun contournement appliqué : la complétion V1→complément→V2→approbation exige un compte Super Admin enrôlé TOTP (page d'enrôlement = PR #29, non mergée). L'école de recette M01BIS (créée en T02) n'a ni propriétaire ni rôles école semés par `saas_create_school` — écart documenté pour le parcours d'une école neuve.

## M01-F assisté — état (M01-BIS T05)
- Mécanisme mandats : `delegations` + `school_opening_actor_can` (périmètre par permission, accord propriétaire, expiration par `ends_at`).
- **UI développée en M01-BIS** : section « Mandats d'assistance » dans la fiche INT2 (onglet Support) — liste, proposition (agent directeur membre, permissions `opening.read`/`opening.submit`, période, motif ; auto-mandat interdit ; insertion via service-role car la RLS lie l'insert au délégant-propriétaire), révocation (client utilisateur, trigger `revoked_by`). Côté propriétaire : page gouvernance existante (créer/approuver/révoquer) réutilisée.
- **Bug corrigé au passage** : `v4_direct_roles(uuid,uuid)` sans grant EXECUTE pour `authenticated` → policies `delegations` en « permission denied » (lignes invisibles, approbation impossible). **Migration `20261215173000`** (GRANT EXECUTE TO authenticated) appliquée et vérifiée sur DEV.
- **Cycle testé en réel** (École Démonstration, agent = directeur démo) : proposition Super Admin (`pending`, `actor_can=false`) → approbation propriétaire via gouvernance (`active`) → `actor_can(opening.submit)=true`, `actor_can(opening.decide)=false` (hors périmètre refusé) → expiration (`ends_at` passé → `actor_can=false`) → révocation UI (`saved=mandate-revoked`).
- Verdict : **PASS** (cycle mandat complet prouvé ; l'auto-mandat Super Admin est refusé par validation explicite).

## M01-H suspension/réactivation — ajouté en M01, testé en M01-BIS (T07)
Fiche → Vue d'ensemble : changement de statut avec **confirmation + motif obligatoire**, RPC `saas_transition_school_status`, audits `SAAS_SCHOOL_SUSPENDED` + `SAAS_SCHOOL_STATUS_UPDATED`.
- **Suspension runtime prouvée** sur l'école de recette M01BIS : statut `suspended`, abonnement passé `suspended` en cascade, modules/données conservés (vérifié SQL).
- **Réactivation tentée (active puis trial) : refusée** `OPENING_APPROVAL_REQUIRED` — l'école (brouillon d'origine) exige une approbation d'ouverture avant toute activation ; la politique est immuable (`school_opening_guard` refuse même la modification directe de `opening_review_required`, vérifié). La réactivation complète dépend donc du parcours d'ouverture + AAL2 (voir M01-E ci-dessous).
- Verdict : **PARTIEL** (suspension prouvée ; réactivation bloquée par la garde d'ouverture, par conception).
