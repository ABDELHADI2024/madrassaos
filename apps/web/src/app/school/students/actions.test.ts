import { beforeEach, describe, expect, it, vi } from 'vitest';

vi.mock('next/navigation', () => ({
  redirect: (url: string) => {
    throw new Error(url);
  },
}));
vi.mock('next/cache', () => ({ revalidatePath: vi.fn() }));
vi.mock('@/lib/rbac', () => ({ requireSchoolPermission: vi.fn() }));
vi.mock('@/lib/module-guard', () => ({ requireSchoolModule: vi.fn() }));

import { requireSchoolPermission } from '@/lib/rbac';
import { requireSchoolModule } from '@/lib/module-guard';
import { updateStudent } from './actions';

const SCHOOL = '550e8400-e29b-41d4-a716-446655440000';
const STUDENT = '550e8400-e29b-41d4-a716-446655440010';

function form(overrides: Record<string, string> = {}) {
  const f = new FormData();
  const values = {
    school_id: SCHOOL,
    id: STUDENT,
    first_name: 'Amina',
    last_name: 'Benali',
    student_number: 'STU-001',
    birth_date: '2014-03-12',
    gender: 'F',
    status: 'active',
    ...overrides,
  };
  for (const [k, v] of Object.entries(values)) f.set(k, v);
  return f;
}

describe('updateStudent', () => {
  const read = { select: vi.fn(), eq: vi.fn(), maybeSingle: vi.fn() };
  const write = { update: vi.fn(), eq: vi.fn(), select: vi.fn(), maybeSingle: vi.fn() };

  beforeEach(() => {
    vi.resetAllMocks();
    read.select.mockReturnValue(read);
    read.eq.mockReturnValue(read);
    read.maybeSingle.mockResolvedValue({
      data: { id: STUDENT, matricule: 'STU-001', student_number: 'STU-001' },
      error: null,
    });
    write.update.mockReturnValue(write);
    write.eq.mockReturnValue(write);
    write.select.mockReturnValue(write);
    write.maybeSingle.mockResolvedValue({ data: { id: STUDENT }, error: null });
    vi.mocked(requireSchoolModule).mockResolvedValue({} as Awaited<ReturnType<typeof requireSchoolModule>>);
    vi.mocked(requireSchoolPermission).mockResolvedValue({
      db: { from: vi.fn().mockReturnValueOnce(read).mockReturnValueOnce(write) },
    } as unknown as Awaited<ReturnType<typeof requireSchoolPermission>>);
  });

  it('requires M01 and students.write before any write', async () => {
    const from = vi.fn();
    vi.mocked(requireSchoolPermission).mockRejectedValue(new Error('PERMISSION_DENIED:students.write'));
    await expect(updateStudent(form())).rejects.toThrow('PERMISSION_DENIED:students.write');
    expect(requireSchoolModule).toHaveBeenCalledWith('M01', SCHOOL);
    expect(requireSchoolPermission).toHaveBeenCalledWith(SCHOOL, 'students.write', 'mutation');
    expect(from).not.toHaveBeenCalled();
  });

  it('rejects invalid identity fields before database write', async () => {
    const from = vi.fn();
    vi.mocked(requireSchoolPermission).mockResolvedValue({
      db: { from },
    } as unknown as Awaited<ReturnType<typeof requireSchoolPermission>>);
    await expect(updateStudent(form({ first_name: '', last_name: '' }))).rejects.toThrow(/error=/);
    expect(from).not.toHaveBeenCalled();
  });

  it('rejects a future birth date before database write', async () => {
    const from = vi.fn();
    vi.mocked(requireSchoolPermission).mockResolvedValue({
      db: { from },
    } as unknown as Awaited<ReturnType<typeof requireSchoolPermission>>);
    await expect(updateStudent(form({ birth_date: '2999-01-01' }))).rejects.toThrow(
      encodeURIComponent('Date de naissance future interdite')
    );
    expect(from).not.toHaveBeenCalled();
  });

  it('updates only the current school student and reports success', async () => {
    await expect(updateStudent(form({ first_name: 'Yasmine' }))).rejects.toThrow(
      `/school/students/${STUDENT}?school=${SCHOOL}&saved=1`
    );
    expect(read.eq).toHaveBeenCalledWith('id', STUDENT);
    expect(read.eq).toHaveBeenCalledWith('school_id', SCHOOL);
    expect(write.update).toHaveBeenCalledWith(
      expect.objectContaining({ first_name: 'Yasmine', last_name: 'Benali', student_number: 'STU-001' })
    );
    expect(write.eq).toHaveBeenCalledWith('id', STUDENT);
    expect(write.eq).toHaveBeenCalledWith('school_id', SCHOOL);
  });

  it('does not update when the student is outside the current school', async () => {
    read.maybeSingle.mockResolvedValue({ data: null, error: null });
    await expect(updateStudent(form())).rejects.toThrow('STUDENT_NOT_FOUND');
    expect(write.update).not.toHaveBeenCalled();
  });
});
