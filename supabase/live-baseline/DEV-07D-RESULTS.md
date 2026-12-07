# DEV-07D — Commercial transition negative tests

DEV jnqxiggbzpbrbuydvlwf only. Five runtime assertions passed: non-admin transition rejected FORBIDDEN_PLATFORM_ADMIN_REQUIRED; direct active and trial inserts rejected SCHOOL_MUST_BE_CREATED_INACTIVE; draft-to-active and draft-to-trial without subscription rejected SCHOOL_ACTIVATION_REQUIRES_VALID_SUBSCRIPTION. Fixture rolled back in exception subtransaction; schools count verified 0. No real Auth session. Positive activation, payment, expiry, agreement and archive tests remain pending. NO GO production.
