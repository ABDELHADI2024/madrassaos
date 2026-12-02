# Rapport Tour 15 — BUG-011 : libellés de factures sans effet

**Date :** 2026-12-02 · **Environnement :** sms-pro-dev (`jnqxiggbzpbrbuydvlwf`) + `apps/web` · **Verdict global : NO GO production**

## Verdict du tour : ✅ cause racine trouvée, correctif base appliqué et prouvé ; correctif frontend publié (recette navigateur impossible depuis le web app)

## Diagnostic (3 causes cumulées)
1. **La table `school_invoices` n'a pas de colonne `label`** : le libellé saisi dans le formulaire n'était stocké nulle part. Le montant envoyé sous `amount_cents` n'existe pas non plus (colonne réelle : `total_cents`).
2. **L'INSERT direct est révoqué** sur `school_invoices` pour `authenticated` depuis le correctif BUG-002 (tour 2, preuve en base : seuls REFERENCES/SELECT/TRIGGER restent). L'action serveur échouait donc systématiquement (silencieusement, `&error=1`).
3. **Numérotation par `count(*)`** dans le frontend : soumise aux conditions de course et contredite par le compteur canonique `school_invoice_counters`.

Le RPC canonique `sms_create_school_invoice` existait (autorisations v4 + module M05 + compteur anti-course) mais n'acceptait pas de libellé : le BUG-011 est donc structurel, pas seulement frontend.

## Correctif appliqué
### Base (migration `sms_bug011_invoice_label_tour15`, **DEV 20261202221607**)
- `alter table public.school_invoices add column if not exists label text` (additif, sans risque).
- `sms_create_school_invoice` étendu avec `p_label text default null` : trim, `null` si vide, max 200 caractères, sinon exception `22023`. Numérotation compteur inchangée. Signature rétrocompatible (paramètre optionnel).
### Frontend (`apps/web/src/app/school/finance/actions.ts`)
- `createInvoice` réécrit : appelle `db.rpc('sms_create_school_invoice', ...)` avec `p_label`, plus aucun accès direct en écriture, plus de numérotation maison, et le message d'erreur réel est désormais remonté dans l'URL (`&error=<message>`) au lieu d'un `&error=1` muet.

## Preuve d'exécution (recette en base, transaction rollback, 0 résidu)
- T1 finance crée une facture avec libellé « Frais d'inscription septembre » → **PASS** (libellé relisible, numéro `INV-…-000001`)
- T2 création sans libellé → label NULL, numérotation séquentielle `INV-…-000002` → **PASS**
- T3 staff refusé → **PASS** (42501)

## Limites
- La recette **navigateur** (formulaire → libellé visible dans la liste) nécessite l'exécution locale de `pnpm dev` : **bloquée depuis le Vibe web app**. Le code frontend est relu et cohérent avec le RPC testé, mais la validation E2E reste à faire sur la machine d'origine.
- Découvert au passage (hors périmètre, à traiter en BUG-012 ou tour suivant) : `recordPayment` lit `amount_cents` sur `school_invoices` (colonne inexistante, réel : `total_cents`) et insère directement dans `school_payments` (INSERT révoqué) au lieu du RPC `sms_record_school_payment` ; `createFeeSchedule`, `createScholarship`, `createExpense`, `openCashRegister` écrivent aussi en direct sur des tables dont l'écriture est ou non révoquée.

## Verdict global : **NO GO production** (inchangé)
