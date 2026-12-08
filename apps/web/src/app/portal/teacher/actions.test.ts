import { describe, expect, it, vi } from 'vitest';
vi.mock('./lib', () => ({ getTeacherPortalContext: vi.fn() }));
vi.mock('next/navigation', () => ({ redirect: (url: string) => { throw new Error(url); } }));
vi.mock('next/cache', () => ({ revalidatePath: vi.fn() }));
import { getTeacherPortalContext } from './lib';
import { createHomework, gradeHomework } from './actions';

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
    vi.mocked(getTeacherPortalContext).mockResolvedValue({ authorized: true, isManagement: true, school: { id: 'school' }, user: { id: 'teacher' }, db: { from }, scope: {} } as unknown as Awaited<ReturnType<typeof getTeacherPortalContext>>);
    const form = new FormData();
    form.set('school_id', 'school'); form.set('assignment_id', 'assignment'); form.set('student_id', 'student');
    await expect(gradeHomework(form)).rejects.toThrow('Soumission+introuvable');
    expect(submission.maybeSingle).toHaveBeenCalled();
  });
});
