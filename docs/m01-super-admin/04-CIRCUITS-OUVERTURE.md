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
Verdict : **PARTIEL** — chaîne RPC complète et testée historiquement ; parcours complet de bout en bout non rejoué en M01 (création/suppression d'école de test non effectuées pour ne pas polluer DEV ; l'école « Recette Ouverture » V1 `under_review` est le cas d'examen prêt à l'emploi).

## M01-F assisté — état
- Mécanisme mandats : `delegations` + `school_opening_actor_can` (périmètre par permission, accord propriétaire, expiration via `effective_to` sur memberships/délégations).
- **UI agent/mandat dédiée : ABSENTE** des interfaces INT1/INT2 inventoriées (aucun écran mandat dans /platform). Le Super Admin ne peut pas s'auto-accorder un mandat (garde `actor_can` + RPC, vérifié en code).
- Verdict : **PARTIEL/BLOCKED UI** — backend présent, écran de gestion des mandats à développer (lot de suivi M01-F, ne pas improviser de périmètre non documenté).

## M01-H suspension/réactivation — ajouté en M01
Fiche → Vue d'ensemble : changement de statut avec **confirmation + motif obligatoire** (suspension/archivage), RPC `saas_transition_school_status`, audit `SAAS_SCHOOL_STATUS_UPDATED`, conservation des données. Test runtime d'effet sur les comptes école : NOT TESTED (dev server fermé avant bascule d'école de test).
