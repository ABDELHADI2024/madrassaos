# P0 Corrections Report — 3 December 2026

## Summary

Mission P0 corrections applied to branch `dev/supabase-live-baseline-integration`.

## Chantier 1 — Module Guards M01–M14

- **File**: `apps/web/src/lib/module-guard.ts`
- **Change**: Route-to-module mapping corrected per specification, including granular `/school/logistics/*` sub-routes (transport, canteen, boarding, inventory, maintenance, health).
- **Status**: CORRECTED

## Chantier 2 — School Context (Middleware)

- **File**: `apps/web/src/middleware.ts`
- **Change**: Module subscription check now uses the *selected* school (via `?school=` query param) instead of `.some()` across all visible schools, preventing cross-school access.
- **Status**: CORRECTED

## Chantier 3 — Catalog 244 Submodules

- **File**: `packages/types/src/catalog.ts`
- **Change**: PED `submoduleCount` adjusted 58 → 60. Total catalog entries = 244 (verified via grep count).
- **Status**: CORRECTED

## Chantier 4 — Portal Repairs

### Parent Portal
- **File**: `apps/web/src/app/portal/parent/actions.ts`
- **Fix**: `submitAbsenceJustification` guard replaced `.select()` (always-truthy array) with `.maybeSingle()` for proper null-check.

### Student Portal
- **File**: `apps/web/src/app/portal/student/page.tsx`
- **Fix**: Form field `assignment_id` → `homework_id` to match server action.
- **File**: `apps/web/src/app/portal/student/timetable/page.tsx` (NEW)
- **Fix**: Created missing timetable page.

### Teacher Portal
- **File**: `apps/web/src/app/portal/teacher/page.tsx`
- **Fix**: Replaced hardcoded data with real Supabase queries (class assignments from `timetable_slots`).
- **File**: `apps/web/src/app/portal/teacher/homework/page.tsx` (NEW)
- **File**: `apps/web/src/app/portal/teacher/attendance/page.tsx` (NEW)

## Chantier 5 — Migration Drift (23 versions)

- **Query**: `SELECT version, name FROM supabase_migrations.schema_migrations WHERE version IN (...)`
- **Result**: 0 rows returned. None of the 23 versions exist in DEV or in the Git repository. These are phantom references from the autopsy; no action required.

## Verification

- Catalog count: 244 entries (grep verified).
- DEV migration count: 74 (matches repository).
- GitHub Actions CI: run `47079773177` — success (validate + mobile jobs passed).

## Next Steps

1. Run `pnpm typecheck` and `pnpm lint` in CI (no local node_modules).
2. Add unit tests for module-guard and school isolation.
3. E2E validation with Auth users.