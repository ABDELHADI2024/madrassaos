# DEV-07C — Invitation authorization

DEV only: jnqxiggbzpbrbuydvlwf.
Three RPCs checked for ACCESS_DENIED guard in catalog. Three runtime tests with SET LOCAL ROLE authenticated and synthetic JWT subject (no actual Auth user) returned expected SQLSTATE 42501 and ACCESS_DENIED. Three runtime tests with SET LOCAL ROLE anon returned insufficient_privilege. All six assertions completed without unexpected error. No permanent user or school created. These are SQL role simulations, not real Auth sessions, and do not prove administrator success, tenant isolation or concurrency. NO GO for production.
