\set ON_ERROR_STOP on
SET LOCAL ROLE authenticated;
SELECT pg_temp.actor('unassigned');
SELECT pg_temp.expect_denied('T07 unassigned', $$UPDATE public.homework_submissions SET teacher_feedback='Denied' WHERE id=pg_temp.f('submission')$$,true);
SELECT pg_temp.actor('teacher');
SELECT pg_temp.expect_one('T07 assigned', $$UPDATE public.homework_submissions SET teacher_feedback='Synthetic correction',status='reviewed',graded_by=pg_temp.f('teacher'),graded_at=now() WHERE id=pg_temp.f('submission')$$);
SELECT pg_temp.actor('student_user');
SELECT pg_temp.expect_denied('T07 post-grade', $$UPDATE public.homework_submissions SET content='Denied' WHERE id=pg_temp.f('submission')$$);
SELECT pg_temp.expect_one('T08', $$INSERT INTO public.student_requests(id,school_id,academic_year_id,student_id,request_type,subject,details) VALUES(pg_temp.f('request'),pg_temp.f('school'),pg_temp.f('year'),pg_temp.f('student'),'certificate','Synthetic','Synthetic request')$$);
SELECT pg_temp.expect_denied('T09', $$INSERT INTO public.student_requests(school_id,academic_year_id,student_id,request_type,subject,details,status) VALUES(pg_temp.f('school'),pg_temp.f('year'),pg_temp.f('student'),'certificate','Synthetic','Denied','approved')$$);
SELECT pg_temp.expect_denied('T10', $$INSERT INTO public.student_requests(school_id,academic_year_id,student_id,request_type,subject,details) VALUES(pg_temp.f('school'),pg_temp.f('other_year'),pg_temp.f('student'),'certificate','Synthetic','Denied')$$);
RESET ROLE;
SET LOCAL ROLE anon;
SELECT set_config('request.jwt.claim.sub','',true),set_config('request.jwt.claims','{"role":"anon"}',true);
SELECT pg_temp.expect_denied('T11 request', $$INSERT INTO public.student_requests(school_id,student_id,request_type,subject,details) VALUES(pg_temp.f('school'),pg_temp.f('student'),'certificate','Synthetic','Denied')$$);
SELECT pg_temp.expect_denied('T11 submission', $$INSERT INTO public.homework_submissions(school_id,assignment_id,student_id,content) VALUES(pg_temp.f('school'),pg_temp.f('unpublished'),pg_temp.f('student'),'Denied')$$);
RESET ROLE;
SET LOCAL ROLE authenticated;
SELECT pg_temp.actor('parent');
SELECT pg_temp.expect_denied('T12 parent update', $$UPDATE public.homework_submissions SET content='Denied' WHERE id=pg_temp.f('submission')$$,true);
SELECT pg_temp.actor('finance');
SELECT pg_temp.expect_one('T12 finance review', $$UPDATE public.student_requests SET status='approved',reviewed_by=pg_temp.f('finance'),reviewed_at=now() WHERE id=pg_temp.f('request')$$);
SELECT pg_temp.actor('director');
SELECT pg_temp.expect_one('T12 director review', $$UPDATE public.student_requests SET status='rejected',reviewed_by=pg_temp.f('director'),reviewed_at=now() WHERE id=pg_temp.f('request')$$);
SELECT pg_temp.actor('student_user');
SELECT pg_temp.expect_denied('T12 self review', $$UPDATE public.student_requests SET status='approved' WHERE id=pg_temp.f('request')$$,true);
RESET ROLE;

-- Candidate regression: staff may review but must not reassign request identity.
-- A failure here is evidence for a future immutable-identity migration.
SET LOCAL ROLE authenticated;
SELECT pg_temp.actor('director');
SELECT pg_temp.expect_denied('C01 student identity', $$UPDATE public.student_requests SET student_id=pg_temp.f('withdrawn') WHERE id=pg_temp.f('request')$$);
SELECT pg_temp.expect_denied('C02 school identity', $$UPDATE public.student_requests SET school_id=pg_temp.f('other_school') WHERE id=pg_temp.f('request')$$);
SELECT pg_temp.expect_denied('C03 year identity', $$UPDATE public.student_requests SET academic_year_id=NULL WHERE id=pg_temp.f('request')$$);
RESET ROLE;
