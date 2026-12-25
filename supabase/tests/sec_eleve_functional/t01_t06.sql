\set ON_ERROR_STOP on
SET ROLE authenticated;
SELECT pg_temp.actor('student_user');
SELECT pg_temp.expect_one('T01', $$INSERT INTO public.homework_submissions(id,school_id,assignment_id,student_id,content) VALUES(pg_temp.f('submission'),pg_temp.f('school'),pg_temp.f('published'),pg_temp.f('student'),'Synthetic answer')$$);
SELECT pg_temp.expect_denied('T02', $$INSERT INTO public.homework_submissions(school_id,assignment_id,student_id,content) VALUES(pg_temp.f('school'),pg_temp.f('unpublished'),pg_temp.f('student'),'Denied')$$);
SELECT pg_temp.expect_denied('T03 class', $$INSERT INTO public.homework_submissions(school_id,assignment_id,student_id,content) VALUES(pg_temp.f('school'),pg_temp.f('cross_class'),pg_temp.f('student'),'Denied')$$);
SELECT pg_temp.expect_denied('T03 school', $$INSERT INTO public.homework_submissions(school_id,assignment_id,student_id,content) VALUES(pg_temp.f('other_school'),pg_temp.f('cross_school'),pg_temp.f('student'),'Denied')$$);
SELECT pg_temp.actor('withdrawn_user');
SELECT pg_temp.expect_denied('T04', $$INSERT INTO public.homework_submissions(school_id,assignment_id,student_id,content) VALUES(pg_temp.f('school'),pg_temp.f('published'),pg_temp.f('withdrawn'),'Denied')$$);
SELECT pg_temp.actor('student_user');
SELECT pg_temp.expect_denied('T05', $$UPDATE public.homework_submissions SET status='reviewed' WHERE id=pg_temp.f('submission')$$);
SELECT pg_temp.expect_denied('T06 feedback', $$UPDATE public.homework_submissions SET teacher_feedback='Forbidden' WHERE id=pg_temp.f('submission')$$);
SELECT pg_temp.expect_denied('T06 grader', $$UPDATE public.homework_submissions SET graded_by=pg_temp.f('teacher'),graded_at=now() WHERE id=pg_temp.f('submission')$$);
RESET ROLE;

-- La même session perd le droit de modifier son devoir après retrait.
SAVEPOINT retrait_inscription;
SET ROLE authenticated;
SELECT pg_temp.actor('student_user');
SELECT pg_temp.expect_one('T06 avant retrait', $$UPDATE public.homework_submissions SET content='Avant retrait' WHERE id=pg_temp.f('submission')$$);
RESET ROLE;
SELECT pg_temp.expect_one('T06 retrait', $$UPDATE public.enrollments SET status='withdrawn'
 WHERE student_id=pg_temp.f('student') AND school_id=pg_temp.f('school')
 AND academic_year_id=pg_temp.f('year') AND class_id=pg_temp.f('class')$$);
SET ROLE authenticated;
SELECT pg_temp.expect_denied('T06 après retrait', $$UPDATE public.homework_submissions SET content='Après retrait' WHERE id=pg_temp.f('submission')$$,true);
RESET ROLE;
ROLLBACK TO SAVEPOINT retrait_inscription;
RELEASE SAVEPOINT retrait_inscription;
