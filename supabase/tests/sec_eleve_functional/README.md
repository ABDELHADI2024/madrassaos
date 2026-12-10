# SEC-ELEVE functional candidates — READY FOR TEST (not executed)
Only on disposable local Supabase PostgreSQL, after all four candidate migrations.
The missing initial schema (run 24, classes absent) remains a blocker. No fake schema.
Bootstrap manually using real schema: two synthetic schools with M03 enabled and active status, two classes in first school and one in second, subjects, academic years, distinct auth.users/profiles, student rows and memberships. Active student and withdrawn student in first class/year; assigned teacher for first class/subject; unassigned teacher without class/subject; director, finance, parent linked to active student, second-school teacher. Student must have actual school membership for permissive homework RLS. No real DEV data. Bootstrap creation itself is not automated here.
Supply UUID psql variables for every key in fixtures.sql. Run in one psql session on loopback, as local postgres:
```sql
BEGIN;
SET LOCAL madrassaos.isolated_test='on';
\\i supabase/tests/sec_eleve_functional/fixtures.sql
\\i supabase/tests/sec_eleve_functional/t01_t06.sql
\\i supabase/tests/sec_eleve_functional/t07_t12.sql
ROLLBACK;
```
Use psql -X -v ON_ERROR_STOP=1 and -v key=uuid for each key. On failure disconnect rolls back. Do not run on DEV/production or through tunnels. Helpers run SECURITY INVOKER; JWT claims emulate PostgREST, not signed HTTP tokens. Expected denial only SQLSTATE 42501 or explicitly allowed zero-row update. Other SQL errors fail. No DELETE changes or tests. T12 is partial RBAC, no multirole or full SELECT matrix. Fixture uses real assignments/submissions/requests and existing synthetic bootstrap; full schema and bootstrap not yet validated. SQL syntax not executed. PASS notices are runtime assertions, not current results.
