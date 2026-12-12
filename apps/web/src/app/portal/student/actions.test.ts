vi.mock('@/lib/family-opening', () => ({ isFamilyPortalOpen: async () => true }));
import { describe, expect, it, vi } from 'vitest';
vi.mock('@/lib/supabase/server', () => ({ createSupabaseServerClient: vi.fn() }));
vi.mock('next/navigation', () => ({ redirect: (url: string) => { throw new Error(url); } }));
vi.mock('next/cache', () => ({ revalidatePath: vi.fn() }));
vi.mock('@sms-pro/domain', () => ({
  canStudentAccessHomework: (classId: string, published: boolean, classes: string[]) =>
    published && classes.includes(classId),
}));
import { createSupabaseServerClient } from '@/lib/supabase/server';
import { createStudentRequest, submitHomework } from './actions';

function studentChain(data: unknown) {
  const q = {
    select: vi.fn(),
    eq: vi.fn(),
    maybeSingle: vi.fn().mockResolvedValue({ data, error: null }),
  };
  q.select.mockReturnValue(q);
  q.eq.mockReturnValue(q);
  return q;
}

describe('student portal mutation guards', () => {
  it('rejects homework when student status is withdrawn', async () => {
    const from = vi.fn((table: string) => {
      if (table === 'students') return studentChain({ id: 'st', school_id: 'sch', class_id: 'cls', status: 'withdrawn' });
      return { select: vi.fn(), insert: vi.fn(), upsert: vi.fn() };
    });
    vi.mocked(createSupabaseServerClient).mockResolvedValue({
      auth: { getUser: vi.fn().mockResolvedValue({ data: { user: { id: 'u1' } } }) },
      from,
    } as unknown as Awaited<ReturnType<typeof createSupabaseServerClient>>);

    const form = new FormData();
    form.set('school_id', 'sch');
    form.set('assignment_id', 'aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa');
    form.set('content', 'Réponse');
    await expect(submitHomework(form)).rejects.toThrow('%C3%A9l%C3%A8ve+inactif');
  });

  it('rejects homework without active enrollment', async () => {
    const enrollQ = {
      select: vi.fn(),
      eq: vi.fn(),
      in: vi.fn().mockResolvedValue({ data: [], error: null }),
    };
    enrollQ.select.mockReturnValue(enrollQ);
    enrollQ.eq.mockReturnValue(enrollQ);
    const assignQ = {
      select: vi.fn(),
      eq: vi.fn(),
      maybeSingle: vi.fn().mockResolvedValue({
        data: { id: 'asg', class_id: 'cls', is_published: true },
        error: null,
      }),
    };
    assignQ.select.mockReturnValue(assignQ);
    assignQ.eq.mockReturnValue(assignQ);

    const from = vi.fn((table: string) => {
      if (table === 'students') return studentChain({ id: 'st', school_id: 'sch', class_id: null, status: 'active' });
      if (table === 'enrollments') return enrollQ;
      if (table === 'homework_assignments') return assignQ;
      return { upsert: vi.fn() };
    });
    vi.mocked(createSupabaseServerClient).mockResolvedValue({
      auth: { getUser: vi.fn().mockResolvedValue({ data: { user: { id: 'u1' } } }) },
      from,
    } as unknown as Awaited<ReturnType<typeof createSupabaseServerClient>>);

    const form = new FormData();
    form.set('school_id', 'sch');
    form.set('assignment_id', 'aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa');
    form.set('content', 'Réponse');
    await expect(submitHomework(form)).rejects.toThrow('inscription+active');
  });

  it('rejects requests for inactive student profiles', async () => {
    const from = vi.fn((table: string) => {
      if (table === 'students') return studentChain({ id: 'st', school_id: 'sch', status: 'archived' });
      return { insert: vi.fn() };
    });
    vi.mocked(createSupabaseServerClient).mockResolvedValue({
      auth: { getUser: vi.fn().mockResolvedValue({ data: { user: { id: 'u1' } } }) },
      from,
    } as unknown as Awaited<ReturnType<typeof createSupabaseServerClient>>);

    const form = new FormData();
    form.set('school_id', 'sch');
    form.set('request_type', 'other');
    form.set('subject', 'Attestation');
    form.set('details', 'Demande de document');
    await expect(createStudentRequest(form)).rejects.toThrow('%C3%A9l%C3%A8ve+inactif');
  });
});
