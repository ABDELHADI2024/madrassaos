import { beforeEach, describe, expect, it, vi } from 'vitest';
vi.mock('next/navigation', () => ({
  redirect: (url: string) => { throw new Error(url); },
}));
vi.mock('next/cache', () => ({ revalidatePath: vi.fn() }));
vi.mock('@/lib/rbac', () => ({ requireSchoolPermission: vi.fn() }));
vi.mock('@/lib/module-guard', () => ({ requireSchoolModule: vi.fn() }));
import { requireSchoolPermission } from '@/lib/rbac';
import { requireSchoolModule } from '@/lib/module-guard';
import { updateAdmissionChecklist, updateAdmissionStatus, updateEnrollment } from './actions';

const school = '550e8400-e29b-41d4-a716-446655440000';
const year = '550e8400-e29b-41d4-a716-446655440001';
const id = '550e8400-e29b-41d4-a716-446655440002';

describe('admission stage concurrency', () => {
  const read = { select: vi.fn(), eq: vi.fn(), maybeSingle: vi.fn() };
  const write = { update: vi.fn(), eq: vi.fn(), select: vi.fn(), maybeSingle: vi.fn() };
  beforeEach(() => {
    vi.resetAllMocks();
    read.select.mockReturnValue(read);
    read.eq.mockReturnValue(read);
    read.maybeSingle.mockResolvedValue({ data: { id, stage: 'submitted' } });
    write.update.mockReturnValue(write);
    write.eq.mockReturnValue(write);
    write.select.mockReturnValue(write);
    vi.mocked(requireSchoolModule).mockResolvedValue({} as Awaited<ReturnType<typeof requireSchoolModule>>);
    vi.mocked(requireSchoolPermission).mockResolvedValue({
      db: { from: vi.fn().mockReturnValueOnce(read).mockReturnValueOnce(write) },
    } as unknown as Awaited<ReturnType<typeof requireSchoolPermission>>);
  });
  function form() {
    const f = new FormData();
    for (const [k, v] of Object.entries({ school_id: school, academic_year_id: year, id, status: 'reviewing' })) f.set(k, v);
    return f;
  }
  it('requires the stage read before updating and reports a stale write', async () => {
    write.maybeSingle.mockResolvedValue({ data: null, error: null });
    await expect(updateAdmissionStatus(form())).rejects.toThrow('&error=1');
    expect(requireSchoolModule).toHaveBeenCalledWith('M02', school);
    expect(write.eq).toHaveBeenCalledWith('stage', 'submitted');
    expect(write.eq).toHaveBeenCalledWith('school_id', school);
    expect(write.eq).toHaveBeenCalledWith('target_academic_year_id', year);
  });
  it('reports success when the guarded update matches', async () => {
    write.maybeSingle.mockResolvedValue({ data: { id }, error: null });
    await expect(updateAdmissionStatus(form())).rejects.toThrow('&saved=1');
    expect(write.update).toHaveBeenCalledWith(expect.objectContaining({ stage: 'reviewing' }));
  });

  it('returns to the admission record when the decision comes from the detail page', async () => {
    write.maybeSingle.mockResolvedValue({ data: { id }, error: null });
    const f = form();
    f.set('return_to', 'detail');
    await expect(updateAdmissionStatus(f)).rejects.toThrow(
      `/school/admissions/${id}?school=${school}&year=${year}&saved=1`
    );
  });
});

describe('enrollment class changes', () => {
  const enrollmentId = '550e8400-e29b-41d4-a716-446655440040';
  const currentClass = '550e8400-e29b-41d4-a716-446655440041';
  const targetClass = '550e8400-e29b-41d4-a716-446655440042';
  const read = { select: vi.fn(), eq: vi.fn(), maybeSingle: vi.fn() };
  const classRead = { select: vi.fn(), eq: vi.fn(), maybeSingle: vi.fn() };
  const countRead = { select: vi.fn(), eq: vi.fn(), in: vi.fn() };
  const write = { update: vi.fn(), eq: vi.fn(), select: vi.fn(), maybeSingle: vi.fn() };

  beforeEach(() => {
    vi.resetAllMocks();
    read.select.mockReturnValue(read);
    read.eq.mockReturnValue(read);
    read.maybeSingle.mockResolvedValue({
      data: { id: enrollmentId, student_id: '550e8400-e29b-41d4-a716-446655440099', class_id: currentClass, status: 'enrolled' },
    });
    classRead.select.mockReturnValue(classRead);
    classRead.eq.mockReturnValue(classRead);
    classRead.maybeSingle.mockResolvedValue({ data: { id: targetClass, capacity: 1, max_students: 1 }, error: null });
    countRead.select.mockReturnValue(countRead);
    countRead.eq.mockReturnValue(countRead);
    countRead.in.mockResolvedValue({ count: 1, error: null });
    write.update.mockReturnValue(write);
    write.eq.mockReturnValue(write);
    write.select.mockReturnValue(write);
    write.maybeSingle.mockResolvedValue({ data: { id: enrollmentId }, error: null });
    vi.mocked(requireSchoolModule).mockResolvedValue({} as Awaited<ReturnType<typeof requireSchoolModule>>);
    vi.mocked(requireSchoolPermission).mockResolvedValue({
      db: {
        from: vi.fn((table: string) => {
          if (table === 'classes') return classRead;
          if (table === 'students') {
            const studentWrite = { update: vi.fn(), eq: vi.fn() };
            studentWrite.update.mockReturnValue(studentWrite);
            studentWrite.eq.mockReturnValue(studentWrite);
            return studentWrite;
          }
          if (table === 'enrollments') {
            return {
              select: (columns?: string, opts?: { count?: string; head?: boolean }) =>
                opts?.head ? countRead : columns === 'id, student_id, class_id, status' ? read : write.select(),
              update: write.update,
            };
          }
          return write;
        }),
      },
    } as unknown as Awaited<ReturnType<typeof requireSchoolPermission>>);
  });

  function form() {
    const f = new FormData();
    for (const [k, v] of Object.entries({
      school_id: school,
      academic_year_id: year,
      id: enrollmentId,
      class_id: targetClass,
      status: 'enrolled',
    })) {
      f.set(k, v);
    }
    return f;
  }

  it('refuses a class change when the target class is full', async () => {
    await expect(updateEnrollment(form())).rejects.toThrow('CLASS_CAPACITY_FULL');
    expect(write.update).not.toHaveBeenCalled();
    expect(requireSchoolModule).toHaveBeenCalledWith('M02', school);
  });

  it('updates the enrollment when the target class still has a seat', async () => {
    countRead.in.mockResolvedValue({ count: 0, error: null });
    await expect(updateEnrollment(form())).rejects.toThrow('saved=1');
    expect(write.update).toHaveBeenCalledWith({ class_id: targetClass, status: 'enrolled' });
  });
});

describe('admission checklist updates', () => {
  const read = { select: vi.fn(), eq: vi.fn(), maybeSingle: vi.fn() };
  const write = { update: vi.fn(), eq: vi.fn(), select: vi.fn(), maybeSingle: vi.fn() };

  beforeEach(() => {
    vi.resetAllMocks();
    read.select.mockReturnValue(read);
    read.eq.mockReturnValue(read);
    read.maybeSingle.mockResolvedValue({
      data: { id, documents_checklist: [{ label: 'Acte de naissance', required: true, provided: false }] },
    });
    write.update.mockReturnValue(write);
    write.eq.mockReturnValue(write);
    write.select.mockReturnValue(write);
    write.maybeSingle.mockResolvedValue({ data: { id }, error: null });
    vi.mocked(requireSchoolModule).mockResolvedValue({} as Awaited<ReturnType<typeof requireSchoolModule>>);
    vi.mocked(requireSchoolPermission).mockResolvedValue({
      db: { from: vi.fn().mockReturnValueOnce(read).mockReturnValueOnce(write) },
    } as unknown as Awaited<ReturnType<typeof requireSchoolPermission>>);
  });

  function form(overrides: Record<string, string> = {}) {
    const f = new FormData();
    const values = {
      school_id: school,
      academic_year_id: year,
      id,
      item_count: '1',
      label_0: 'Acte de naissance',
      required_0: '1',
      provided_0: 'on',
      ...overrides,
    };
    for (const [k, v] of Object.entries(values)) f.set(k, v);
    return f;
  }

  it('scopes the checklist write to the school and academic year', async () => {
    await expect(updateAdmissionChecklist(form())).rejects.toThrow(
      `/school/admissions/${id}?school=${school}&year=${year}&saved=1`
    );
    expect(requireSchoolModule).toHaveBeenCalledWith('M02', school);
    expect(requireSchoolPermission).toHaveBeenCalledWith(school, 'admissions.manage', 'mutation');
    expect(read.eq).toHaveBeenCalledWith('school_id', school);
    expect(read.eq).toHaveBeenCalledWith('target_academic_year_id', year);
    expect(write.update).toHaveBeenCalledWith(
      expect.objectContaining({
        documents_checklist: [{ label: 'Acte de naissance', required: true, provided: true }],
      })
    );
    expect(write.eq).toHaveBeenCalledWith('school_id', school);
    expect(write.eq).toHaveBeenCalledWith('target_academic_year_id', year);
  });

  it('refuses to rewrite an unexpected stored checklist', async () => {
    read.maybeSingle.mockResolvedValue({ data: { id, documents_checklist: { label: 'Acte' } } });
    await expect(updateAdmissionChecklist(form())).rejects.toThrow('CHECKLIST_READ_ONLY');
    expect(write.update).not.toHaveBeenCalled();
  });

  it('rejects a missing admission without writing', async () => {
    read.maybeSingle.mockResolvedValue({ data: null });
    await expect(updateAdmissionChecklist(form())).rejects.toThrow('ADMISSION_NOT_FOUND');
    expect(write.update).not.toHaveBeenCalled();
  });

  it('rejects invalid identifiers before touching the database', async () => {
    await expect(updateAdmissionChecklist(form({ id: 'not-a-uuid' }))).rejects.toThrow('INVALID_IDENTIFIERS');
    expect(requireSchoolPermission).toHaveBeenCalledWith(school, 'admissions.manage', 'mutation');
    expect(write.update).not.toHaveBeenCalled();
  });
});

