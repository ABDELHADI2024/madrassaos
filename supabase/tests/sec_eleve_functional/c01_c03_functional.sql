\set ON_ERROR_STOP on

DO $$
BEGIN
  IF current_setting('madrassaos.isolated_test', true) IS DISTINCT FROM 'on'
     OR inet_server_addr() IS NULL
     OR inet_server_addr() NOT IN ('127.0.0.1'::inet, '::1'::inet)
  THEN
    RAISE EXCEPTION 'Local isolated database required';
  END IF;
END $$;

SET LOCAL ROLE authenticated;
SELECT pg_temp.actor('director');

SELECT pg_temp.expect_denied(
  'C01 functional student identity',
  $$UPDATE public.student_requests
    SET student_id = pg_temp.f('withdrawn')
    WHERE id = pg_temp.f('request')$$
);

SELECT pg_temp.expect_denied(
  'C02 functional school identity',
  $$UPDATE public.student_requests
    SET school_id = pg_temp.f('other_school')
    WHERE id = pg_temp.f('request')$$
);

SELECT pg_temp.expect_denied(
  'C03 functional academic year identity',
  $$UPDATE public.student_requests
    SET academic_year_id = NULL
    WHERE id = pg_temp.f('request')$$
);

RESET ROLE;
