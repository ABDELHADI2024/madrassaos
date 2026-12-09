# Phase 1 — Readiness snapshot

**Branch:** `fix/phase-1-functional-stabilization`  
**Generated during autonomous closure push (2026-12-09).**  
**Status vocabulary:** PASS | READY FOR TEST | NOT TESTED | BLOCKED | NOT IMPLEMENTED | TRANSFERRED

This document does **not** declare Phase 1 fully closed. It records evidence-backed readiness.

## Environment

| Item | Status | Notes |
|------|--------|-------|
| ENV-01 preflight PG17 | READY FOR TEST | Workflow present; runner result not asserted in this session |
| ENV-02 reconciliation plan | READY FOR TEST | `supabase/baseline/verified-post-checkpoint.txt` includes SEC-A + report-card publish |
| ENV-03 Factory dual rebuild | NOT TESTED | Requires GitHub Actions success ×2 |
| DEV write / migration apply | BLOCKED | Explicit authorization required |

## Security SEC-A → SEC-J (summary)

| Area | Status | Evidence in git |
|------|--------|-----------------|
| SEC-A TRUNCATE client revoke | READY FOR TEST | `20261209160000_p0_sec_a_revoke_client_truncate.sql` + `07_no_client_truncate.sql` in CI |
| SEC-B webhook secret ACL | READY FOR TEST | Column REVOKE + staff SELECT policy candidates |
| SEC-C RBAC matrix | READY FOR TEST | `supabase/tests/rbac_matrix/*` |
| SEC-D finance RPCs | READY FOR TEST | Real `sms_record_school_payment` / invoice paths; overdue accepted in lot08 |
| SEC-E pedagogy / portals | READY FOR TEST | Homework publication gate, teacher zero-row, parent guardian checks |
| SEC-F Storage | NOT TESTED | Justifications upload path exists; full bucket audit not run here |
| SEC-G communication | READY FOR TEST | Real `messages` insert + membership check |
| SEC-H HR | TRANSFERRED | Coverage thin; Phase 3+ |
| SEC-I SaaS platform | READY FOR TEST | Existing CTO04 migrations in plan |
| SEC-J technical coherence | PARTIAL | Dependency diagnostic script available |

## Functional priorities

| ID | Status | Notes |
|----|--------|-------|
| FIN1-01 fees MAD→cents | READY FOR TEST | `parseMadToCents` in actions |
| FIN1-02 per-student schedules | READY FOR TEST | Unique key includes `student_id` in lot08 |
| FIN1-03 overdue payment | READY FOR TEST | lot08 payment accepts `overdue` |
| FIN1-06 simulated cash-in | CLOSED IN CODE | Dashboard uses live aggregates; payments call RPC |
| COM1-07 messaging | READY FOR TEST | Server actions persist messages |
| EC-016 report cards | READY FOR TEST | Generate RPC + publish RPC + unit tests |
| FCT-01 admissions | READY FOR TEST | Capacity + stage concurrency + convert RPC |
| FCT-07 student withdrawn | READY FOR TEST | Homework/request denied without active enrollment |
| PED-R23 exams mocks | TRANSFERRED | Phase 3 feature design |
| Full Moroccan accounting engine | TRANSFERRED | Phase 3/4 with expert |

## App / QA / INT

| Item | Status |
|------|--------|
| SSR error boundaries `/`, `/school`, `/portal` | READY FOR TEST |
| Typecheck / lint / unit / build | NOT TESTED in agent sandbox; CI job `validate` |
| SQL Factory suites | READY FOR TEST on runner |
| Playwright multi-role | BLOCKED | Needs synthetic Auth accounts (owner) |
| Merge to `main` | BLOCKED | CTO / owner validation |

## External actions required for official closure

1. Confirm GitHub Actions **validate** + **postgres-factory** green on current HEAD.  
2. Re-run Factory twice independently.  
3. Owner-approved DEV migration apply from `verified-post-checkpoint.txt` delta only.  
4. Multi-role recipe with real JWT (no service_role in browser).  
5. Explicit CTO sign-off before merge to `main`.

## Verdict

**PHASE 1 — PARTIELLEMENT TERMINÉE / PRÊTE POUR VALIDATION FINALE TECHNIQUE**  
Code and candidate migrations for remaining P0 stabilisation items are on the authorized branch.  
**Not** 100% closed until CI + Factory + owner DEV steps succeed.
