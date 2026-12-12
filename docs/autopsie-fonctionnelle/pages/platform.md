# Fiche page — Console Opérateur Plateforme

## 1. Nom et URL
- **Console Opérateur Plateforme** — `/platform`
## 2. Espace et rôles concernés
Espace : **Plateforme (INT2)**. Garde d'accès : session requise (sauf racine publique) ; permissions vérifiées page par page (voir rôle concerné).
## 3. But de la page
Console Opérateur Plateforme : écran de travail de l'espace Plateforme (INT2) (voir §12 pour les relations).
## 4. Wireframe ASCII fidèle
```
┌──────────────────────────────────────────────┐
│ AppShell : logo école · recherche · langue   │
├────────┬─────────────────────────────────────┤
│ Menu   │ Console Opérateur Plateforme      │
│ rôle   │ [Formulaire: name, code, city      ]│
│        │ Bouton: Créer l&apos;établissement │
└────────┴─────────────────────────────────────┘
```
## 5. Capture réelle
Voir `../captures/` (LOT2/LOT3/LOT5/LOT7) pour les écrans capturés en navigateur réel ; sinon capture non produite à ce stade — état réel consigné dans la matrice (06-MATRICE-PAGES.md).
## 6. Éléments affichés
- Console Opérateur Plateforme
## 7. Formulaires et champs
- action `GET/serveur` : name, code, city, email
- action `GET/serveur` : school_id, plan_id, agreement_id, currency_code, starts_on, ends_on
- action `GET/serveur` : prospect_id, school_id, plan_id, currency_code, discount_cents, billing_cycle_months, starts_on, ends_on, optional_modules, terms
- action `GET/serveur` : agreement_id
- action `GET/serveur` : school_id, group_id
## 8. Boutons
- « Créer l&apos;établissement »
- « Filtrer »
- « Lier »
- « Enregistrer le prospect »
- « Enregistrer »
- « OK »
- « Mettre à jour »
- « Créer groupe »
## 9. Action et résultat réel de chaque bouton
Non rejoués un à un sauf parcours documentés (07-PORTAILS-APRES-SEMENCE.md) ; les actions serveur correspondantes existent dans les fichiers `actions.ts` voisins.
## 10. États vide, chargement, erreur
- Vide : « Aucun prospect lié »
- Vide : « Aucune facture SaaS. »
- Vide : « Aucun prospect enregistré. »
- Vide : « Aucun groupe scolaire enregistré. »
- Vide : « Aucun ticket support ouvert. »
- Chargement : rendu serveur (pas de spinner dédié sauf composants client).
- Erreur : boundary « Une erreur est survenue » + messages inline `?error=`.
## 11. Données reçues et transmises
Tables Supabase lues dans la page : `schools`, `saas_plans`, `saas_subscriptions`, `saas_invoices`, `saas_prospects`, `saas_support_tickets`, `saas_commercial_agreements`, `saas_owner_invitations`, `school_groups`.
## 12. Relations avec les autres espaces
Navigation via l'app-shell de l'espace Plateforme (INT2) ; les données proviennent de Supabase DEV (RLS par école/rôle).
## 13. Anomalies
- Aucune anomalie spécifique relevée au crawl (voir registre 04).
## 14. Fonctionnalités manquantes
- Rejeu bouton par bouton en navigateur réel non exhaustif à ce stade (sauf portails et parcours Lot 6/07).
## 15. Avis fonctionnel
Écran raccordé à Supabase ; fonctionnement réel vérifié au crawl (06-MATRICE-PAGES.md) pour les routes visitées.
## 16. Verdict
**Code présent, état réel consigné en matrice.** (Ne jamais confondre présence en code et validation complète.)

---
*Source : `apps/web/src/app/platform/page.tsx` — fiche générée par extraction du code, vérifiée au crawl navigateur Lots 2-7.*

## Résultat réel — clôture définitive (2026-12-12)
NOT TESTED : session SA absente du profil Playwright de cette session (compte owner-a@recette.test, mot de passe distinct inconnu). Aucune action SaaS rejouée.

## Résultat réel — clôture définitive SA (2026-12-12)
Connecté en Super Admin réel (owner-a@recette.test, identifiants locaux non divulgués). Page chargée en navigateur, KPI réels affichés (établissements, abonnements essai, encaissements SaaS). Action SaaS rejouée via l'UI : création d'un prospect (« École Recette Finale », recette-finale@recette.local) → `?saved=prospect-created`, ligne relue en base (stage lead). Actions destructives (suspendre/archiver) volontairement non exercées sur les écoles de recette.
