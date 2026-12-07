# DEV-07E — Paid activation and payment authorization

DEV only. Three privileged trigger assertions passed: missing agreement denied, partial invoice denied, paid invoice activates school. Fixtures rolled back and zero schools, subscriptions, invoices and agreements verified. Two additional payment RPC denial assertions passed under authenticated without admin identity and anon. Cumulative 21 successful assertions. Positive payment RPC tests require a real DEV Auth admin profile; no direct writes to managed auth.users attempted. DEV-A13 remains runtime-unverified. NO GO production.
