import { describe, expect, it, vi } from 'vitest';
vi.mock('./lib', () => ({ getTeacherPortalContext: vi.fn() }));
vi.mock('next/navigation', () => ({ redirect: (url: string) => { throw new Error(url); } }));
vi.mock('next/cache', () => ({ revalidatePath: vi.fn() }));
import { getTeacherPortalContext } from './lib';
import { createHomework } from './actions';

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
