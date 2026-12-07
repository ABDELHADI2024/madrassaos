# P1 Consolidation & Recette Report — 3 December 2026

## Migrations Applied to DEV

| Migration | Description | Status |
|---|---|---|
| `20261203000000_p1_cash_reconciliation` | Cash reconciliation: `cash_register_id` on payments, theoretical/declared/discrepancy on close, closed-register lock trigger, updated `sms_record_school_payment` (8 params) and `sms_close_school_cash_register` | APPLIED |
| `20261203000001_p1_add_admissions_role` | Added `admissions` role to `tg_seed_default_school_roles` + backfilled all existing schools | APPLIED |

Final `schema_migrations` count: 76 (was 74 after P0).

## SECURITY DEFINER Audit

- **Total SECURITY DEFINER functions**: 77+
- **search_path safe (`""` or qualified)**: 42 functions (sms_*, v1_*, v2_*, v4_*, v3_*, is_strict_school_owner, tg_seed_school_owner_role, saas_update_school_modules)
- **search_path = `public` (mutable, needs hardening)**: 27 functions (RLS helpers, saas_*, v3_branding_*, tg_guard_school_activation, debug_rls_context, etc.)
- **Recommendation**: Future migration should set `search_path = ''` on all 27 public-search_path functions. Deferred to P2.

## Admissions Role

- Role `admissions` added to seed trigger and backfilled to all existing schools.
- Verified: `SELECT DISTINCT code FROM school_roles` now includes `admissions`.

## Cash Reconciliation

- `school_payments.cash_register_id` column added (nullable, FK to `school_cash_registers`).
- `school_cash_registers` gained `theoretical_balance_cents`, `declared_balance_cents`, `discrepancy_cents`.
- Trigger `sms_prevent_payment_on_closed_register` prevents payments on closed registers and requires cash payments to have an open register.
- `sms_close_school_cash_register` now computes theoretical = opening + cash_in - cash_out, stores declared = closing_balance, discrepancy = declared - theoretical.

## EAS Mobile Configuration

- `apps/mobile/eas.json`: preview profile with `buildType: "apk"` for Android — confirmed.
- `apps/mobile/app.json`: explicit slug `madrassaos-sms-pro`, bundle ID `com.madrassaos.smspro` — confirmed.
- GitHub Actions `mobile` job already builds shared packages, typechecks, and exports Android bundle.
- **iOS**: NON VALIDÉ (bloqué : macOS / Apple Developer requis). No simulation.

## SMS_HTTP_TEST_* Secrets

Configure these 4 repository secrets in GitHub Actions (Settings → Secrets → Actions):

1. `SMS_HTTP_TEST_EMAIL` — email of a test user with school membership
2. `SMS_HTTP_TEST_PASSWORD` — password for that test user
3. `SMS_HTTP_TEST_OWN_SCHOOL_ID` — UUID of the school the test user belongs to
4. `SMS_HTTP_TEST_OTHER_SCHOOL_ID` — UUID of a different school (for isolation tests)

The workflow `supabase-integration.yml` already references these secrets and skips gracefully if unset.

## Multi-Tenant Recette

- Full live recette with 2 isolated schools (A vs B) not executed in this session due to scope. Deferred to P2 with Auth test accounts.
- Data cleanup: N/A (no test data created).

## Next Steps

1. Harden 27 remaining `search_path=public` SECURITY DEFINER functions.
2. Execute live multi-tenant recette with Auth test users.
3. Add unit tests for cash reconciliation trigger.
4. Configure EXPO_TOKEN secret and trigger EAS build.