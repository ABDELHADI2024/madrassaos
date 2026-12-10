# Phase 1 — Readiness snapshot

**Branch:** `fix/phase-1-functional-stabilization`  
**Status vocabulary:** PASS | READY FOR TEST | NOT TESTED | BLOCKED | NOT IMPLEMENTED | TRANSFERRED

This document does **not** declare Phase 1 fully closed without CI Factory + owner DEV steps.

## Evidence executed in agent environment (2026-12-09)

| Command | Result |
|---------|--------|
| `pnpm --filter @sms-pro/domain test` | **PASS** — 11 files, **87 tests** passed |

## Environment

| Item | Status | Notes |
|------|--------|-------|
| ENV-01 preflight PG17 | READY FOR TEST | Workflow present |
| ENV-02 reconciliation plan | READY FOR TEST | `verified-post-checkpoint.txt` includes SEC-A, report-card publish, convert-admission |
| ENV-03 Factory dual rebuild | NOT TESTED | GitHub Actions runner |
| DEV migration apply | BLOCKED | Owner authorization |

## Security (summary)

| Area | Status |
|------|--------|
| SEC-A TRUNCATE revoke | READY FOR TEST |
| SEC-B webhook secret ACL | READY FOR TEST |
| SEC-C RBAC matrix | READY FOR TEST |
| SEC-D finance RPCs | READY FOR TEST |
| SEC-E pedagogy/portals | READY FOR TEST (+ domain PASS) |
| SEC-F Storage | NOT TESTED |
| SEC-G communication | READY FOR TEST |
| SEC-H HR | TRANSFERRED |
| SEC-I SaaS | READY FOR TEST |
| SEC-J coherence | PARTIAL |

## Functional priorities

| ID | Status |
|----|--------|
| FIN1-01/02/03/06 | READY FOR TEST (code closed for simulation) |
| COM1-07 messaging | READY FOR TEST |
| EC-016 report cards | READY FOR TEST |
| FCT-01 admissions convert | READY FOR TEST |
| FCT-07 student withdrawn | READY FOR TEST |
| Homework null publish deny | **PASS** (domain unit) |
| PED-R23 exams mocks | TRANSFERRED |
| Full accounting engine | TRANSFERRED |

## App / QA / INT

| Item | Status |
|------|--------|
| Domain unit suite | **PASS** (87) |
| Web unit / typecheck / build | NOT TESTED here (CI `validate`) |
| SQL Factory | READY FOR TEST on runner |
| Playwright multi-role | BLOCKED (synthetic Auth) |
| Merge `main` | BLOCKED (CTO/owner) |

## External closure gates

1. GitHub Actions **validate** + **postgres-factory** green on HEAD.  
2. Factory rebuild ×2.  
3. Owner-approved DEV apply of post-checkpoint delta.  
4. Multi-role JWT recipe.  
5. CTO sign-off before `main`.

## Verdict

**PHASE 1 — PARTIELLEMENT TERMINÉE / PRÊTE POUR VALIDATION FINALE TECHNIQUE**  
Stabilisation code complete for remaining autonomous P0 items. Official 100% closure requires external gates above.
