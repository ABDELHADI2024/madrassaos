# M01-08 — Rapport final M01 (Super Admin SaaS)

Branche `feat/m01-super-admin-completion` · PR dédiée (sans merge) · Base main `f082c02`
Rapports arch-027 récupérés sans le correctif MFA (PR #29 inchangée, toujours ouverte).

## Réalisé et prouvé
- **M01-A Navigation** : `PlatformNav` INT1/INT2 déployée sur les deux interfaces + fiche, libellés explicites, état actif, fil d'Ariane fiche. Testée Chromium ✅.
- **INT2-03 Fiche établissement** : page créée (`/platform/schools/[id]`), 6 onglets fonctionnels sur données réelles, 404 propre sur id inventé. Testée Chromium local 6/6 onglets ✅.
- **M01-D Examen d'ouverture** : écran + actions (complément versionné / approuver+activer atomique via RPC existantes, erreurs explicites dont AAL2). Code vérifié ; exécution sur école réelle NON TESTÉE (impact données).
- **M01-H Suspension** : changement de statut avec motif + confirmation + audit depuis la fiche. Code vérifié ; effet runtime NOT TESTED.
- **M01-I Sécurité** : owner→/platform refusé (runtime ✅), id inventé 404 ✅, garde démo par code ✅ (voir 06-).
- **Validation** : typecheck ✅ · tests web 102/102 ✅ · build ✅ (route fiche au manifest).

## M01-BIS — exécuté après la première version (même branche)
- **T02 PASS** : formulaire complété + migration RPC appliquée DEV ; création/doublon/champs persistés prouvés en base.
- **T05 PASS** : UI mandats (proposer/révoquer) + cycle complet prouvé (proposition → accord propriétaire → périmètre/expiration/révocation), dont correction du grant `v4_direct_roles` (migration appliquée).
- **T06 PASS (école de recette)** : garde accord/abonnement, dépendances normalisées `[M01,M02,M06,M14]`, audits — sans toucher durablement à l'École Démonstration.
- **T08 PASS (code+tests)** : 429 dégradé proprement (plus de 500 layout) ; tentatives claims/cache retirées après régression mesurée (documentées dans 05-).
- **T01 PARTIEL** : accord/abonnement/facture/paiement/prospect prouvés en runtime+base ; section Paramètres créée (visibilité runtime perturbée par le rate-limit) ; KPI ouvertures/clients unifiés non couverts.
- **T03 PARTIEL** : boutons testés = modules, statut, mandats ; invitations préparer/envoyer NON TESTÉS en M01-BIS.
- **T04 BLOCKED AAL2** : complément refusé proprement (message MFA) — complétion exige l'enrôlement TOTP (PR #29 non mergée) ; aucun contournement.
- **T07 PARTIEL** : suspension prouvée ; réactivation refusée `OPENING_APPROVAL_REQUIRED` (active et trial) — dépend de T04.
- Preview de branche : SSO Vercel bloque la recette Chromium preview (302) ; recette faite en local DEV.

## Partiel / non terminé (aucun PASS inventé)
- INT1 : KPIs partiels (pas de KPI ouvertures en attente), pas d'écran Clients unifié, catalogue commercial sans descriptions détaillées, support sans données.
- M01-E : parcours autonome complet non rejoué au-delà du refus MFA (école « Recette Ouverture » V1 `under_review` toujours prête ; école neuve créée en T02 sans propriétaire/rôles semés — écart à traiter).
- Effet runtime de la suspension sur une session école déjà ouverte : non observé (école de test sans compte membre).

## Commits (branche)
- Rapports arch-027 récupérés (docs uniquement)
- `feat(m01): navigation INT1/INT2, fiche établissement 6 onglets, examen d'ouverture, statut motivé`
- Corrections M01-05 détaillées ; aucun secret ; aucune migration ; aucun compte recréé.

## Décision attendue
Revue de la PR M01 (sans merge automatique, comme PR #29). M02 ne démarre pas avant clôture explicite de M01.
