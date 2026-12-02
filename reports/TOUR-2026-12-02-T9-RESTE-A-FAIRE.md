# RAPPORT T9 — 2026-12-02 — Synthèse "reste à faire" + resync migrations T8

## Verdict : NO GO production (inchangé)

## Travaux réalisés (commit 91ac8697)
- Resync sur main du SQL COMPLET de 3 migrations du tour 8 (les fichiers stubs ne contenaient que des commentaires) :
  - 20261203000000_sms_finance_reversal_cancel.sql (sms_reverse_school_payment, sms_cancel_school_invoice)
  - 20261203010000_invoice_status_add_overdue.sql (enum + sms_mark_overdue_school_invoices)
  - 20261203013000_notif_owner_policy_fix.sql (v4_roles_for_policy + politique v4_notif_read)
  - Source : reconstruction depuis le schéma DEV vivant (pg_get_functiondef / pg_policy), vérifiées appliquées en DEV.

## État des 20 axes

| # | Axe | État | Reste |
|---|-----|------|-------|
| 01 | Comparaison schéma migrations vs DEV | ✅ baseline (93 tables, RLS 96/96) | ⛔ BLOQUÉ : ~29 migrations en DEV sans fichier sur main (SQL non récupérable de la base) → machine d'origine / Vibe desktop |
| 02 | Sécurité (SECURITY DEFINER, RLS, isolation) | ✅ 68 fonctions auditées, 2 publiques voulues, isolation prouvée | audit continu à chaque migration |
| 03 | Tests RPC authentifiés | ✅ 18/18 PASS | rejouer à chaque livraison (script rpc_recette_tests.sql) |
| 04 | Caisse (concurrence, cycle) | ✅ cycle open/close testé | tests de charge caisse (axe 19) |
| 05 | BUG-001..015 | ✅ 002,003,009,010,013 | ⛔ 014 (traductions) et 015 (typecheck) bloqués hors desktop ; 011,012 frontend |
| 06 | Consolidation code | 🟡 inventaire fait (memberships canonique) | déprécier v1_manage_school_membership + school_memberships ; découpler écritures app sur school_fee_schedules/scholarships/expenses |
| 07 | Parcours Super Admin | ✅ 9 contrôles validés | étendre vers les 72 contrôles cibles |
| 08 | Finance | 🟡 RPC paiements/remboursements/relances OK | avoirs (CR-, décision produit), échéanciers auto (rpc génération), PDF (axe 16) |
| 09 | Documents privés/storage | 🟡 partiel (T7) | politiques téléchargement, allowed_mime_types buckets (P3) |
| 10 | Pédagogie | ⬜ non démarré | cycle complet |
| 11 | Gouvernance | ⬜ | postes, approbations, workflows |
| 12 | Communication | 🟡 notifications DB OK | portails Parent/Élève/Enseignant, email/SMS/push réels |
| 13 | Logistique | ⬜ | cantine, transport, bibliothèque, activités, actifs |
| 14 | RH | ⬜ | contrats, congés, paie (règles pays cible) |
| 15 | Pilotage | ⬜ | indicateurs + PDF |
| 16 | Documents (PDF, signatures, Massar) | ⬜ | imports Massar sur fichiers représentatifs |
| 17 | UX/UI Web | ⬜ | design Horizon, responsive, suppression données fictives |
| 18 | Mobile | ⬜ | connexion, établissement, espaces, compilation |
| 19 | Tests techniques | 🟡 typecheck ⛔ bloqué hors desktop | tests de charge |
| 20 | Recette finale / production | ⬜ | E2E multi-établissements, sauvegarde/restauration, supervision, docs |

## Blocages documentés (hors Vibe web app)
1. ~29 fichiers de migrations DEV absents de main → nécessite Vibe desktop / machine d'origine.
2. BUG-014/015 : pnpm (typecheck, tests unitaires, traductions) → nécessite exécution locale.
3. Décisions produit attendues : format avoirs (statut dédié + numérotation CR-…), paramétrage échéanciers.

## Prochaine session proposée
Axe 08 suite : RPC sms_generate_installment_invoices (échéanciers automatiques) + avoirs, OU axe 09 (documents privés et téléchargements).

## Environnement
- Propre : 0 facture/notification résiduelle, écoles A/B en draft, fixtures de recette conservées.
- Cible : sms-pro-dev uniquement. SOURCE non touché.
