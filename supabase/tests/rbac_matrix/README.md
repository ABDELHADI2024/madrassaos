# RBAC matrix — seven profiles (P0-10C / LOT C)

Profiles under test:
- director
- accountant (finance)
- teacher
- parent
- student
- anonymous
- multirole (director + teacher synthetic overlap)

Operations evaluated per profile: SELECT, INSERT, UPDATE, DELETE on representative school-scoped tables, plus cross-school denial.

## Execution contract

Local disposable PostgreSQL only:

```sql
BEGIN;
SET LOCAL madrassaos.isolated_test='on';
\i supabase/tests/rbac_matrix/00_helpers.sql
\i supabase/tests/rbac_matrix/01_catalog_privileges.sql
\i supabase/tests/rbac_matrix/02_cross_school_denials.sql
ROLLBACK;
```

Requires the real schema (no artificial tables). Bootstrap of synthetic identities is the caller's responsibility, same as sec_eleve_functional.

Status of individual assertions is runtime NOTICE/EXCEPTION — never claimed PASS without execution.
