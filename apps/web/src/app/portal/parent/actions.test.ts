import { describe, expect, it, vi } from 'vitest';
vi.mock('@/lib/supabase/server', () => ({ createSupabaseServerClient: vi.fn() }));
vi.mock('next/navigation', () => ({ redirect: (url: string) => { throw new Error(url); } }));
vi.mock('next/cache', () => ({ revalidatePath: vi.fn() }));
import { createSupabaseServerClient } from '@/lib/supabase/server';
import { sendParentMessage, submitAbsenceJustification, submitAuthorizationRequest } from './actions';

describe('parent authorization boundaries', () => {
  function setup(student: boolean) {
    const insert = vi.fn();
    const chain = (data: unknown) => {
      const q = {
        select: vi.fn(),
        eq: vi.fn(),
        in: vi.fn(),
        limit: vi.fn(),
        maybeSingle: vi.fn().mockResolvedValue({ data, error: null }),
      };
      q.select.mockReturnValue(q);
      q.eq.mockReturnValue(q);
      q.in.mockReturnValue(q);
      q.limit.mockReturnValue(q);
      return q;
    };
    const guardians = { select: vi.fn(), eq: vi.fn() };
    guardians.select.mockReturnValue(guardians);
    guardians.eq.mockReturnValueOnce(guardians).mockResolvedValueOnce({ data: [{ id: 'guardian' }] });
    const from = vi.fn((table: string) => {
      if (table === 'guardians') return guardians;
      if (table === 'students') return chain(student ? { id: 'child' } : null);
      if (table === 'student_guardians') return chain({ id: 'link' });
      if (table === 'attendance_records') return chain(null);
      if (table === 'schools') return chain({ owner_user_id: 'owner' });
      return { insert };
    });
    vi.mocked(createSupabaseServerClient).mockResolvedValue({
      auth: { getUser: vi.fn().mockResolvedValue({ data: { user: { id: 'parent' } } }) },
      from,
    } as unknown as Awaited<ReturnType<typeof createSupabaseServerClient>>);
    const form = new FormData();
    for (const [k, v] of Object.entries({
      school_id: 'school',
      student_id: 'child',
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
    await expect(submitAuthorizationRequest(form)).rejects.toThrow('Acc%C3%A8s+refus%C3%A9');
    expect(from).not.toHaveBeenCalledWith('student_guardians');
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
    form.set('school_id', 'school');
    form.set('student_id', 'child');
    form.set('subject', 'Question');
    form.set('body', 'Message de test parent');
    await expect(sendParentMessage(form)).rejects.toThrow('Acc%C3%A8s+refus%C3%A9');
    expect(insert).not.toHaveBeenCalled();
    expect(from).not.toHaveBeenCalledWith('messages');
  });

  it('rejects absence justification when attendance record is missing', async () => {
    const { insert } = setup(true);
    const form = new FormData();
    form.set('school_id', 'school');
    form.set('student_id', 'child');
    form.set('attendance_record_id', '11111111-1111-1111-1111-111111111111');
    form.set('reason', 'Maladie documentée');
    await expect(submitAbsenceJustification(form)).rejects.toThrow('absence');
    expect(insert).not.toHaveBeenCalled();
  });
});

describe('parent portal — LOT E additions', () => {
  function setup(opts: { studentLinked: boolean; guardiansNull?: boolean; attendanceFound?: boolean }) {
    const insert = vi.fn().mockResolvedValue({ error: null });
    const chain = (data: unknown) => {
      const q: any = {};
      q.select = vi.fn().mockReturnValue(q);
      q.eq = vi.fn().mockReturnValue(q);
      q.in = vi.fn().mockReturnValue(q);
      q.limit = vi.fn().mockReturnValue(q);
      q.maybeSingle = vi.fn().mockResolvedValue({ data, error: null });
      return q;
    };
    const guardians: any = {};
    guardians.select = vi.fn().mockReturnValue(guardians);
    guardians.eq = vi.fn();
    guardians.eq
      .mockReturnValueOnce(guardians)
      .mockResolvedValueOnce({ data: opts.guardiansNull ? null : [{ id: 'guardian' }], error: null });
    const from = vi.fn((table: string) => {
      if (table === 'guardians') return guardians;
      if (table === 'students') return chain(opts.studentLinked ? { id: 'child' } : null);
      if (table === 'student_guardians') return chain({ id: 'link' });
      if (table === 'attendance_records') return chain(opts.attendanceFound ? { id: 'att', student_id: 'child', school_id: 'school' } : null);
      if (table === 'schools') return chain({ owner_user_id: 'owner' });
      return { insert };
    });
    vi.mocked(createSupabaseServerClient).mockResolvedValue({
      auth: { getUser: vi.fn().mockResolvedValue({ data: { user: { id: 'parent' } } }) },
      from,
    } as unknown as Awaited<ReturnType<typeof createSupabaseServerClient>>);
    return { form: new FormData(), insert, from };
  }

  it('rejects justification for a child of another school with forged school_id', async () => {
    // École forgée : le relevé d'absence recherché dans CETTE école n'existe pas.
    const { form, insert } = setup({ studentLinked: true, attendanceFound: false });
    form.set('school_id', 'forged-school');
    form.set('student_id', 'child');
    form.set('attendance_record_id', '22222222-2222-2222-2222-222222222222');
    form.set('reason', 'Justification école forgée');
    await expect(submitAbsenceJustification(form)).rejects.toThrow('introuvable');
    expect(insert).not.toHaveBeenCalled();
  });

  it('accepts an authorization request where valid_from equals valid_until (same day)', async () => {
    const { form, insert } = setup({ studentLinked: true, attendanceFound: true });
    form.set('school_id', 'school');
    form.set('student_id', 'child');
    form.set('authorization_type', 'exit');
    form.set('title', 'Sortie médicale');
    form.set('details', 'Rendez-vous médical le même jour');
    form.set('valid_from', '2026-12-10');
    form.set('valid_until', '2026-12-10');
    await expect(submitAuthorizationRequest(form)).rejects.toThrow('saved=1');
    expect(insert).toHaveBeenCalled();
  });

  it('rejects when the guardians query returns null (not just an empty array)', async () => {
    const { form, insert } = setup({ studentLinked: true, guardiansNull: true });
    form.set('school_id', 'school');
    form.set('student_id', 'child');
    form.set('subject', 'Question');
    form.set('body', 'Message quand guardians est null');
    await expect(sendParentMessage(form)).rejects.toThrow('rattach');
    expect(insert).not.toHaveBeenCalled();
  });

  it('verifies the student belongs to the message school before sending', async () => {
    // studentLinked=true mais école forgée → students introuvable dans cette école.
    const { form, insert, from } = setup({ studentLinked: false, attendanceFound: true });
    form.set('school_id', 'forged-school');
    form.set('student_id', 'child');
    form.set('subject', 'Objet valide');
    form.set('body', 'Corps du message valide');
    await expect(sendParentMessage(form)).rejects.toThrow('rattach');
    expect(from).not.toHaveBeenCalledWith('messages');
    expect(insert).not.toHaveBeenCalled();
  });
});
