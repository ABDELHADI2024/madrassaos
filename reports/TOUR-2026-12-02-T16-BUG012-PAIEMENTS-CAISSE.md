# Rapport Tour 16 — BUG-012 : messages / actions finance sans effet

**Date :** 2026-12-02 · **Environnement :** sms-pro-dev (`jnqxiggbzpbrbuydvlwf`) + `apps/web` · **Verdict global : NO GO production**

## Verdict du tour : ✅ cause racine traitée (3 actions serveur cassées) ; correctif base prouvé, correctif frontend publié

## Diagnostic
Les Server Actions finance appelaient des écritures directes révoquées depuis BUG-002 et/ou des colonnes inexistantes, donc échouaient systématiquement (silencieusement) :
1. `recordPayment` : lisait `amount_cents` sur `school_invoices` (colonne réelle : `total_cents`), insérait directement dans `school_payments` (INSERT révoqué : REFERENCES/SELECT/TRIGGER seulement) et mettait à jour `school_invoices` en direct (UPDATE révoqué aussi), en recalculant le statut hors du verrou atomique du RPC.
2. `openCashRegister` : INSERT direct sur `school_cash_registers` (INSERT révoqué).
3. `closeCashRegister` : UPDATE direct sur `school_cash_registers` (UPDATE révoqué).

Les écritures directes restantes (`school_fee_schedules`, `school_scholarships`, `school_expenses`) sont autorisées en base : elles ne sont pas touchées par ce bug (vérification des grants).

## Correctif frontend (`apps/web/src/app/school/finance/actions.ts`)
- `recordPayment` → RPC `sms_record_school_payment(p_school_id, p_year_id, p_invoice_id, p_amount, p_method, p_reference, p_key)` ; plus aucune validation/recalcul maison ; le message d'erreur réel remonte dans l'URL.
- `openCashRegister` → RPC `sms_open_school_cash_register`.
- `closeCashRegister` → RPC `sms_close_school_cash_register`.
Aucune migration base nécessaire : les RPC existaient déjà et étaient testés.

## Preuve d'exécution (recette en base, transaction rollback, 0 résidu) — 6/6 PASS
- T1 paiement partiel via RPC → paid_cents=40000, status `partial` — PASS
- T2 paiement du solde → 100000, status `paid` — PASS
- T3 clé d'idempotence réutilisée avec données différentes → refusée ("Idempotency conflict") — PASS
- T4 rejeu idempotent à l'identique → aucun doublon (payments=2) — PASS
- T5 cycle caisse open/close via RPC → registre `closed`, solde clôture 12345 — PASS
- T6 double ouverture de caisse → refusée ("Register already open") — PASS

## Limites
- Recette navigateur E2E (`pnpm dev`) impossible depuis le Vibe web app : le code frontend est aligné sur les RPC prouvés mais doit être rejoué sur la machine d'origine.
- Les messages d'erreur remontent désormais dans l'URL ; leur **affichage** dans l'interface (composant page) reste à vérifier visuellement (partie UX, axe 17, bloquée hors desktop).

## Verdict global : **NO GO production** (inchangé)
