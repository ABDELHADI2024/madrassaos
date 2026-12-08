import { beforeEach, describe, expect, it, vi } from 'vitest';
vi.mock('@/lib/supabase/server', () => ({ createSupabaseServerClient: vi.fn() }));
vi.mock('next/navigation', () => ({ redirect: (url: string) => { throw new Error(url); } }));
vi.mock('next/cache', () => ({ revalidatePath: vi.fn() }));
import { createSupabaseServerClient } from '@/lib/supabase/server';
import { submitHomework } from './actions';

describe('student homework authorization', () => {
  const upsert = vi.fn();
  const from = vi.fn();
  beforeEach(() => { vi.resetAllMocks(); });
  function setup(published: boolean | null, enrollmentError: unknown = null, assignmentClass = 'class', hasStudent = true) {
    const student = { id: 'student', school_id: 'school', class_id: 'class' };
    const identity = { select: vi.fn(), eq: vi.fn(), maybeSingle: vi.fn().mockResolvedValue({ data: hasStudent ? student : null }) };
    identity.select.mockReturnValue(identity);
    identity.eq.mockReturnValue(identity);
    const enrollment = { select: vi.fn(), eq: vi.fn(), in: vi.fn().mockResolvedValue({ data: [], error: enrollmentError }) };
    enrollment.select.mockReturnValue(enrollment);
    enrollment.eq.mockReturnValue(enrollment);
    const assignment = { select: vi.fn(), eq: vi.fn(), maybeSingle: vi.fn().mockResolvedValue({ data: { id: 'assignment', class_id: assignmentClass, is_published: published }, error: null }) };
    assignment.select.mockReturnValue(assignment);
    assignment.eq.mockReturnValue(assignment);
    from.mockImplementation((table: string) => ({ students: identity, enrollments: enrollment, homework_assignments: assignment, homework_submissions: { upsert } })[table as 'students']);
    vi.mocked(createSupabaseServerClient).mockResolvedValue({ auth: { getUser: vi.fn().mockResolvedValue({ data: { user: { id: 'user' } } }) }, from } as unknown as Awaited<ReturnType<typeof createSupabaseServerClient>>);
    const f = new FormData();
    f.set('school_id', 'school'); f.set('assignment_id', 'assignment'); f.set('content', 'answer');
    return f;
  }
  it('rejects a homework assigned to another class', async () => {
    await expect(submitHomework(setup(true, null, 'other-class'))).rejects.toThrow('Devoir+non+autoris');
    expect(upsert).not.toHaveBeenCalled();
  });
  it('rejects an account without a student in the selected school', async () => {
    await expect(submitHomework(setup(true, null, 'class', false))).rejects.toThrow('Student+not+found');
    expect(upsert).not.toHaveBeenCalled();
  });
  it('writes only the resolved student identity for authorized homework', async () => {
    upsert.mockResolvedValue({ error: null });
    const form = setup(true);
    form.set('student_id', 'other-student');
    await expect(submitHomework(form)).rejects.toThrow('&saved=1');
    expect(upsert).toHaveBeenCalledWith(expect.objectContaining({
      school_id: 'school', student_id: 'student', assignment_id: 'assignment', content: 'answer',
    }), { onConflict: 'assignment_id,student_id' });
  });
  it.each([false, null])('rejects publication state %s', async (published) => {
    await expect(submitHomework(setup(published))).rejects.toThrow('Devoir+non+autoris');
    expect(upsert).not.toHaveBeenCalled();
  });
  it('rejects failed enrollment lookup even with legacy class', async () => {
    await expect(submitHomework(setup(true, new Error('lookup failed')))).rejects.toThrow('Devoir+non+autoris');
    expect(upsert).not.toHaveBeenCalled();
  });
});
