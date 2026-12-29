import { resolveTeacherClassScope } from '@sms-pro/domain';
import { describe, expect, it, vi } from 'vitest';
vi.mock('./lib', async (importOriginal) => {
  const actual = await importOriginal<typeof import('./lib')>();
  return { ...actual, getTeacherPortalContext: vi.fn() };
});
vi.mock('next/navigation', () => ({ redirect: (url: string) => { throw new Error(url); } }));
vi.mock('next/cache', () => ({ revalidatePath: vi.fn() }));
import { getTeacherPortalContext } from './lib';
import { createEvaluation, createHomework, enterGrades, gradeHomework, publishEvaluation, recordAttendance, sendMessage } from './actions';

describe('teacher homework deadline', () => {
  it.each(['', 'invalid', '2026-99-99'])('rejects invalid deadline %s before database write', async (due) => {
    const from = vi.fn();
    vi.mocked(getTeacherPortalContext).mockResolvedValue({ authorized: true, school: { id: 'school' }, db: { from } } as unknown as Awaited<ReturnType<typeof getTeacherPortalContext>>);
    const form = new FormData();
    form.set('school_id', 'school');
    form.set('due_at', due);
    await expect(createHomework(form)).rejects.toThrow('Date+limite+invalide');
    expect(from).not.toHaveBeenCalled();
  });
});

describe('teacher grading result', () => {
  it('does not report success when RLS filters the update to zero rows', async () => {
    const assignment = { select: vi.fn(), eq: vi.fn(), maybeSingle: vi.fn().mockResolvedValue({ data: { id: 'assignment', class_id: 'class', subject_id: 'subject' } }) };
    assignment.select.mockReturnValue(assignment); assignment.eq.mockReturnValue(assignment);
    const submission = { update: vi.fn(), eq: vi.fn(), select: vi.fn(), maybeSingle: vi.fn().mockResolvedValue({ data: null, error: null }) };
    submission.update.mockReturnValue(submission); submission.eq.mockReturnValue(submission); submission.select.mockReturnValue(submission);
    const from = vi.fn((table: string) => table === 'homework_assignments' ? assignment : submission);
    vi.mocked(getTeacherPortalContext).mockResolvedValue({ authorized: true, isManagement: true, school: { id: 'school' }, user: { id: 'teacher' }, db: { from }, scope: {}, assignedClasses: [{ id: 'class', name: '6A', level_name: null }] } as unknown as Awaited<ReturnType<typeof getTeacherPortalContext>>);
    const form = new FormData();
    form.set('school_id', 'school'); form.set('assignment_id', 'assignment'); form.set('student_id', 'student');
    await expect(gradeHomework(form)).rejects.toThrow('Soumission+introuvable');
    expect(submission.maybeSingle).toHaveBeenCalled();
  });
});

describe('teacher publish evaluation', () => {
  it('does not report success when RLS filters publish to zero rows', async () => {
    const evaluation = {
      select: vi.fn(),
      eq: vi.fn(),
      update: vi.fn(),
      maybeSingle: vi.fn()
        .mockResolvedValueOnce({ data: { id: 'ev', class_id: 'class', subject_id: 'subject', status: 'draft' } })
        .mockResolvedValueOnce({ data: null, error: null }),
    };
    evaluation.select.mockReturnValue(evaluation);
    evaluation.eq.mockReturnValue(evaluation);
    evaluation.update.mockReturnValue(evaluation);
    const from = vi.fn(() => evaluation);
    vi.mocked(getTeacherPortalContext).mockResolvedValue({
      authorized: true,
      isManagement: true,
      school: { id: 'school' },
      user: { id: 'teacher' },
      db: { from },
      scope: {},
      assignedClasses: [{ id: 'class', name: '6A', level_name: null }],
    } as unknown as Awaited<ReturnType<typeof getTeacherPortalContext>>);
    const form = new FormData();
    form.set('school_id', 'school');
    form.set('evaluation_id', '22222222-2222-2222-2222-222222222222');
    await expect(publishEvaluation(form)).rejects.toThrow('Publication+refus');
  });
});


describe('teacher portal — LOT F additions', () => {
  function baseContext(from: unknown) {
    vi.mocked(getTeacherPortalContext).mockResolvedValue({
      authorized: true,
      isManagement: true,
      school: { id: 'school' },
      user: { id: 'teacher' },
      activeYear: { id: 'year' },
      db: { from },
      scope: {},
      assignedClasses: [{ id: 'class', name: '6A', level_name: null }],
      assignedSubjects: [{ id: 'subject', name: 'Maths' }],
    } as unknown as Awaited<ReturnType<typeof getTeacherPortalContext>>);
  }
  function chain(data: unknown) {
    const q: any = {};
    q.select = vi.fn().mockReturnValue(q);
    q.eq = vi.fn().mockReturnValue(q);
    q.neq = vi.fn().mockReturnValue(q);
    q.in = vi.fn().mockReturnValue(q);
    q.limit = vi.fn().mockReturnValue(q);
    q.update = vi.fn().mockReturnValue(q);
    q.upsert = vi.fn().mockResolvedValue({ error: null });
    q.insert = vi.fn().mockResolvedValue({ error: null });
    q.maybeSingle = vi.fn().mockResolvedValue({ data, error: null });
    q.then = (resolve: (value: unknown) => unknown) =>
      Promise.resolve({ data: Array.isArray(data) ? data : data ? [data] : [], error: null }).then(resolve);
    return q;
  }

  it('rejects recordAttendance when entries_json is an empty array', async () => {
    const from = vi.fn();
    baseContext(from);
    const form = new FormData();
    form.set('school_id', 'school');
    form.set('class_id', 'class');
    form.set('attendance_date', '2026-12-08');
    form.set('entries_json', '[]');
    await expect(recordAttendance(form)).rejects.toThrow('Aucune+saisie');
  });

  it('rejects enterGrades when a score exceeds max_score', async () => {
    const evaluation = chain({ id: 'ev', class_id: 'class', subject_id: 'subject', max_score: 20, status: 'draft', academic_year_id: 'year' });
    const enrollments = chain([
      { student_id: '11111111-1111-1111-1111-111111111111', students: { id: '11111111-1111-1111-1111-111111111111', first_name: 'Amina', last_name: 'Benali', student_number: 'A1' } },
    ]);
    const from = vi.fn((table: string) => (table === 'enrollments' ? enrollments : evaluation));
    baseContext(from);
    const form = new FormData();
    form.set('school_id', 'school');
    form.set('evaluation_id', '33333333-3333-3333-3333-333333333333');
    form.set('entries_json', JSON.stringify([
      { student_id: '11111111-1111-1111-1111-111111111111', score: 25, special_status: 'numeric' },
    ]));
    await expect(enterGrades(form)).rejects.toThrow();
    expect(evaluation.upsert).not.toHaveBeenCalled();
  });

  it('rejects createHomework with a due_at in the past (yesterday)', async () => {
    const from = vi.fn();
    baseContext(from);
    const yesterday = new Date(Date.now() - 24 * 3600 * 1000).toISOString().slice(0, 10);
    const form = new FormData();
    form.set('school_id', 'school');
    form.set('class_id', 'class');
    form.set('subject_id', 'subject');
    form.set('title', 'Devoir passé');
    form.set('instructions', 'Consignes');
    form.set('due_at', yesterday);
    await expect(createHomework(form)).rejects.toThrow('pass%C3%A9');
  });

  it('rejects sendMessage to a recipient outside the teacher communication scope', async () => {
    const memberships = chain(null);
    const from = vi.fn((table: string) => (table === 'memberships' ? memberships : chain(null)));
    baseContext(from);
    const form = new FormData();
    form.set('school_id', 'school');
    form.set('recipient_user_id', '44444444-4444-4444-4444-444444444444');
    form.set('subject', 'Question pédagogique');
    form.set('body', 'Message vers un non-membre');
    await expect(sendMessage(form)).rejects.toThrow('Destinataire+non+autoris');
  });

  it('grades homework scoped by school_id on the submission row', async () => {
    const assignment = chain({ id: 'assignment', class_id: 'class', subject_id: 'subject' });
    const submission = chain(null);
    const eqCalls: unknown[][] = [];
    submission.eq = vi.fn((...args: unknown[]) => { eqCalls.push(args); return submission; });
    const from = vi.fn((table: string) => (table === 'homework_assignments' ? assignment : submission));
    baseContext(from);
    const form = new FormData();
    form.set('school_id', 'school');
    form.set('assignment_id', 'assignment');
    form.set('student_id', '11111111-1111-1111-1111-111111111111');
    await expect(gradeHomework(form)).rejects.toThrow('Soumission+introuvable');
    expect(eqCalls).toContainEqual(['school_id', 'school']);
  });
});

describe('teacher assignment scoping', () => {
  const assignedClass = 'aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa';
  const otherClass = 'bbbbbbbb-bbbb-bbbb-bbbb-bbbbbbbbbbbb';
  const assignedSubject = 'cccccccc-cccc-cccc-cccc-cccccccccccc';
  const otherSubject = 'dddddddd-dddd-dddd-dddd-dddddddddddd';
  const studentId = '11111111-1111-1111-1111-111111111111';

  function teacherContext(from: unknown) {
    vi.mocked(getTeacherPortalContext).mockResolvedValue({
      authorized: true,
      isManagement: false,
      school: { id: 'school' },
      user: { id: 'teacher' },
      activeYear: { id: 'year' },
      db: { from },
      assignedClasses: [{ id: assignedClass, name: '6A', level_name: null }],
      assignedSubjects: [{ id: assignedSubject, name: 'Maths' }],
      scope: resolveTeacherClassScope({
        membershipClassIds: [assignedClass],
        membershipSubjectIds: [assignedSubject],
      }),
    } as unknown as Awaited<ReturnType<typeof getTeacherPortalContext>>);
  }

  function chain(data: unknown) {
    const q: any = {};
    q.select = vi.fn().mockReturnValue(q);
    q.eq = vi.fn().mockReturnValue(q);
    q.in = vi.fn().mockReturnValue(q);
    q.insert = vi.fn().mockResolvedValue({ error: null });
    q.upsert = vi.fn().mockResolvedValue({ error: null });
    q.maybeSingle = vi.fn().mockResolvedValue({ data, error: null });
    q.then = (resolve: (value: unknown) => unknown) =>
      Promise.resolve({ data: Array.isArray(data) ? data : data ? [data] : [], error: null }).then(resolve);
    return q;
  }

  it('refuses homework for a class outside the teacher assignment', async () => {
    const from = vi.fn();
    teacherContext(from);
    const form = new FormData();
    form.set('school_id', 'school');
    form.set('class_id', otherClass);
    form.set('subject_id', assignedSubject);
    form.set('title', 'Devoir hors classe');
    form.set('instructions', 'Consignes');
    form.set('due_at', new Date(Date.now() + 48 * 3600 * 1000).toISOString());
    await expect(createHomework(form)).rejects.toThrow('non+affect');
    expect(from).not.toHaveBeenCalled();
  });

  it('refuses homework for a subject outside the teacher assignment', async () => {
    const from = vi.fn();
    teacherContext(from);
    const form = new FormData();
    form.set('school_id', 'school');
    form.set('class_id', assignedClass);
    form.set('subject_id', otherSubject);
    form.set('title', 'Devoir hors matière');
    form.set('instructions', 'Consignes');
    form.set('due_at', new Date(Date.now() + 48 * 3600 * 1000).toISOString());
    await expect(createHomework(form)).rejects.toThrow('non+affect');
    expect(from).not.toHaveBeenCalled();
  });

  it('refuses attendance for a class outside the teacher assignment', async () => {
    const from = vi.fn();
    teacherContext(from);
    const form = new FormData();
    form.set('school_id', 'school');
    form.set('class_id', otherClass);
    form.set('attendance_date', '2026-12-08');
    form.set('entries_json', JSON.stringify([{ student_id: studentId, status: 'present' }]));
    await expect(recordAttendance(form)).rejects.toThrow('Classe+non+affect');
    expect(from).not.toHaveBeenCalled();
  });

  it('refuses attendance entries for a student who is not enrolled in the assigned class', async () => {
    const enrollments = chain([]);
    const from = vi.fn((table: string) => (table === 'enrollments' ? enrollments : chain(null)));
    teacherContext(from);
    const form = new FormData();
    form.set('school_id', 'school');
    form.set('class_id', assignedClass);
    form.set('attendance_date', '2026-12-08');
    form.set('entries_json', JSON.stringify([{ student_id: studentId, status: 'present' }]));
    await expect(recordAttendance(form)).rejects.toThrow('%C3%89l%C3%A8ve+hors');
    expect(from).toHaveBeenCalledWith('enrollments');
  });

  it('refuses evaluation creation for a subject outside the teacher assignment', async () => {
    const from = vi.fn();
    teacherContext(from);
    const form = new FormData();
    form.set('school_id', 'school');
    form.set('academic_year_id', 'year');
    form.set('class_id', assignedClass);
    form.set('subject_id', otherSubject);
    form.set('title', 'Contrôle hors matière');
    await expect(createEvaluation(form)).rejects.toThrow('non+affect');
    expect(from).not.toHaveBeenCalled();
  });

  it('refuses grade entry on an evaluation outside the teacher assignment', async () => {
    const evaluation = chain({
      id: 'ev',
      class_id: otherClass,
      subject_id: assignedSubject,
      max_score: 20,
      status: 'draft',
      academic_year_id: 'year',
    });
    const from = vi.fn(() => evaluation);
    teacherContext(from);
    const form = new FormData();
    form.set('school_id', 'school');
    form.set('evaluation_id', '33333333-3333-3333-3333-333333333333');
    form.set('entries_json', JSON.stringify([
      { student_id: studentId, score: 12, special_status: 'numeric' },
    ]));
    await expect(enterGrades(form)).rejects.toThrow('hors+affectation');
    expect(evaluation.upsert).not.toHaveBeenCalled();
  });
});

