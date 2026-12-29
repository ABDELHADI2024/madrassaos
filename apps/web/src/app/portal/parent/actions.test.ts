import { describe, expect, it, vi } from 'vitest';
vi.mock('@/lib/supabase/server', () => ({ createSupabaseServerClient: vi.fn() }));
vi.mock('next/navigation', () => ({ redirect: (url: string) => { throw new Error(url); } }));
vi.mock('next/cache', () => ({ revalidatePath: vi.fn() }));
import { createSupabaseServerClient } from '@/lib/supabase/server';
import { sendParentMessage, submitAbsenceJustification, submitAuthorizationRequest } from './actions';

describe('parent authorization boundaries', () => {
  function setup(student: boolean, options?: { m14?: boolean; parentUserId?: string | null }) {
    const insert = vi.fn().mockResolvedValue({ error: null });
    const chain = (data: unknown) => {
      const q = {
        select: vi.fn(),
        eq: vi.fn(),
        in: vi.fn(),
        limit: vi.fn(),
        maybeSingle: vi.fn().mockResolvedValue({ data, error: null }),
        then: (resolve: (value: { data: unknown; error: null }) => unknown) =>
          Promise.resolve(resolve({ data: data ? (Array.isArray(data) ? data : [data]) : [], error: null })),
      };
      q.select.mockReturnValue(q);
      q.eq.mockReturnValue(q);
      q.in.mockReturnValue(q);
      q.limit.mockReturnValue(q);
      return q;
    };
    const guardians = { select: vi.fn(), eq: vi.fn() };
    guardians.select.mockReturnValue(guardians);
    guardians.eq.mockReturnValueOnce(guardians).mockResolvedValueOnce({ data: student ? [{ id: 'guardian' }] : [] });
    const from = vi.fn((table: string) => {
      if (table === 'guardians') return guardians;
      if (table === 'students') {
        return chain(
          student
            ? { id: 'child', school_id: '11111111-1111-1111-1111-111111111111', parent_user_id: options?.parentUserId ?? null, status: 'active' }
            : null
        );
      }
      if (table === 'student_guardians') return chain(student && !options?.parentUserId ? { id: 'link', school_id: '11111111-1111-1111-1111-111111111111' } : null);
      if (table === 'guardian_relationships') return chain(null);
      if (table === 'attendance_records') return chain(null);
      if (table === 'schools') {
        return chain({
          id: '11111111-1111-1111-1111-111111111111',
          owner_user_id: 'owner',
          enabled_modules: options?.m14 === false ? ['M01'] : ['M14'],
        });
      }
      return { insert };
    });
    vi.mocked(createSupabaseServerClient).mockResolvedValue({
      auth: { getUser: vi.fn().mockResolvedValue({ data: { user: { id: 'parent' } } }) },
      from,
      rpc: vi.fn(async (fn: string) => {
        if (fn === 'is_platform_admin') return { data: false, error: null };
        if (fn === 'school_families_available') return { data: options?.m14 !== false, error: null };
        return { data: null, error: null };
      }),
      storage: { from: vi.fn() },
    } as unknown as Awaited<ReturnType<typeof createSupabaseServerClient>>);
    const form = new FormData();
    for (const [k, v] of Object.entries({
      school_id: '11111111-1111-1111-1111-111111111111',
      student_id: '22222222-2222-2222-2222-222222222222',
      title: 'Sortie',
      details: 'Demande synthétique',
      valid_from: '2026-12-10',
      valid_until: '2026-12-09',
    })) {
      form.set(k, v);
    }
    return { form, insert, from };
  }

  it('rejects a child outside the requested school', async () => {
    const { form, insert, from } = setup(false);
    await expect(submitAuthorizationRequest(form)).rejects.toThrow('Acc%C3%A8s+refus');
    expect(from).not.toHaveBeenCalledWith('parent_authorizations');
    expect(insert).not.toHaveBeenCalled();
  });

  it('rejects reversed authorization dates', async () => {
    const { form, insert } = setup(true);
    await expect(submitAuthorizationRequest(form)).rejects.toThrow('La+date+de+fin');
    expect(insert).not.toHaveBeenCalled();
  });

  it('rejects parent message when child is not linked', async () => {
    const { insert, from } = setup(false);
    const form = new FormData();
    form.set('school_id', '11111111-1111-1111-1111-111111111111');
    form.set('student_id', '22222222-2222-2222-2222-222222222222');
    form.set('subject', 'Question');
    form.set('body', 'Message de test parent');
    await expect(sendParentMessage(form)).rejects.toThrow('Acc%C3%A8s+refus');
    expect(insert).not.toHaveBeenCalled();
    expect(from).not.toHaveBeenCalledWith('messages');
  });

  it('rejects absence justification when attendance record is missing', async () => {
    const { insert } = setup(true);
    const form = new FormData();
    form.set('school_id', '11111111-1111-1111-1111-111111111111');
    form.set('student_id', '22222222-2222-2222-2222-222222222222');
    form.set('attendance_record_id', '33333333-3333-3333-3333-333333333333');
    form.set('reason', 'Maladie documentée');
    await expect(submitAbsenceJustification(form)).rejects.toThrow('absence');
    expect(insert).not.toHaveBeenCalled();
  });

  it('rejects authorization when M14 is not subscribed', async () => {
    const { form, insert } = setup(true, { m14: false });
    await expect(submitAuthorizationRequest(form)).rejects.toThrow('Acc%C3%A8s+refus');
    expect(insert).not.toHaveBeenCalled();
  });

  it('accepts parent_user_id linkage without a guardian row', async () => {
    const { form, insert } = setup(true, { parentUserId: 'parent' });
    await expect(submitAuthorizationRequest(form)).rejects.toThrow('La+date+de+fin');
    expect(insert).not.toHaveBeenCalled();
  });
});
