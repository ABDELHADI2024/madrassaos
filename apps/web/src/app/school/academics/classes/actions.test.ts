import { beforeEach, describe, expect, it, vi } from 'vitest';

vi.mock('@/lib/rbac', () => ({ requireSchoolPermission: vi.fn() }));
vi.mock('@/lib/module-guard', () => ({ requireSchoolModule: vi.fn() }));
vi.mock('next/navigation', () => ({
  redirect: (url: string) => {
    throw new Error(url);
  },
}));
vi.mock('next/cache', () => ({ revalidatePath: vi.fn() }));

import { requireSchoolModule } from '@/lib/module-guard';
import { requireSchoolPermission } from '@/lib/rbac';
import { changeStudentClass, createClass, updateClass, updateClassCapacity } from './actions';

const SCHOOL = '11111111-1111-1111-1111-111111111111';
const YEAR = '22222222-2222-2222-2222-222222222222';
const CLASS = '550e8400-e29b-41d4-a716-446655440099';
const TARGET = '550e8400-e29b-41d4-a716-446655440088';
const ENROLLMENT = '550e8400-e29b-41d4-a716-446655440077';

function lookupQuery(result: unknown) {
  const query = {
    select: vi.fn(),
    eq: vi.fn(),
    in: vi.fn(),
    update: vi.fn(),
    maybeSingle: vi.fn(),
  };
  query.select.mockReturnValue(query);
  query.eq.mockReturnValue(query);
  query.in.mockReturnValue(query);
  query.update.mockReturnValue(query);
  query.maybeSingle.mockResolvedValue(result);
  return query;
}

function countQuery(count: number) {
  const query = {
    select: vi.fn(),
    eq: vi.fn(),
    in: vi.fn(),
  };
  query.select.mockReturnValue(query);
  query.eq.mockReturnValue(query);
  query.in.mockResolvedValue({ count, error: null });
  return query;
}

describe('classes CRUD boundaries (LOT G)', () => {
  beforeEach(() => {
    vi.resetAllMocks();
    vi.mocked(requireSchoolModule).mockResolvedValue({} as Awaited<ReturnType<typeof requireSchoolModule>>);
  });

  it('rejects creation without permission before any database write', async () => {
    const from = vi.fn();
    vi.mocked(requireSchoolPermission).mockRejectedValue(new Error('PERMISSION_REFUSEE'));
    const form = new FormData();
    form.set('school_id', SCHOOL);
    form.set('academic_year_id', YEAR);
    form.set('name', 'CE6-A');
    form.set('level_name', 'CE6');
    form.set('capacity', '30');
    await expect(createClass(form)).rejects.toThrow('PERMISSION_REFUSEE');
    expect(requireSchoolModule).toHaveBeenCalledWith('M03', SCHOOL);
    expect(from).not.toHaveBeenCalled();
  });

  it('rejects creation with an empty name before database write', async () => {
    const from = vi.fn();
    vi.mocked(requireSchoolPermission).mockResolvedValue({
      db: { from },
      user: { id: 'u' },
    } as unknown as Awaited<ReturnType<typeof requireSchoolPermission>>);
    const form = new FormData();
    form.set('school_id', SCHOOL);
    form.set('academic_year_id', YEAR);
    form.set('name', '');
    form.set('level_name', 'CE6');
    form.set('capacity', '30');
    await expect(createClass(form)).rejects.toThrow('INVALID_CLASS_DATA');
    expect(from).not.toHaveBeenCalled();
  });

  it('scopes capacity update to the requested school and rejects invalid class id', async () => {
    const chainWrite: { update: ReturnType<typeof vi.fn>; eq: ReturnType<typeof vi.fn> } = {
      update: vi.fn(),
      eq: vi.fn(),
    };
    chainWrite.update.mockReturnValue(chainWrite);
    chainWrite.eq.mockReturnValue(chainWrite);
    vi.mocked(requireSchoolPermission).mockResolvedValue({
      db: { from: () => chainWrite },
      user: { id: 'u' },
    } as unknown as Awaited<ReturnType<typeof requireSchoolPermission>>);
    const form = new FormData();
    form.set('school_id', SCHOOL);
    form.set('class_id', 'not-a-uuid');
    form.set('capacity', '35');
    await expect(updateClassCapacity(form)).rejects.toThrow('INVALID_CLASS_CAPACITY');
    expect(chainWrite.update).not.toHaveBeenCalled();
  });
});

describe('updateClassCapacity enrollment guard', () => {
  const count = { select: vi.fn(), eq: vi.fn(), in: vi.fn() };
  const write = { update: vi.fn(), eq: vi.fn() };

  beforeEach(() => {
    vi.resetAllMocks();
    vi.mocked(requireSchoolModule).mockResolvedValue({} as Awaited<ReturnType<typeof requireSchoolModule>>);
    count.select.mockReturnValue(count);
    count.eq.mockReturnValue(count);
    count.in.mockResolvedValue({ count: 12, error: null });
    write.update.mockReturnValue(write);
    write.eq.mockReturnValue(write);
    vi.mocked(requireSchoolPermission).mockResolvedValue({
      db: {
        from: vi.fn((table: string) => (table === 'enrollments' ? count : write)),
      },
    } as unknown as Awaited<ReturnType<typeof requireSchoolPermission>>);
  });

  function form(capacity: string) {
    const f = new FormData();
    f.set('school_id', SCHOOL);
    f.set('class_id', CLASS);
    f.set('capacity', capacity);
    return f;
  }

  it('refuses a capacity below the current enrollment', async () => {
    await expect(updateClassCapacity(form('10'))).rejects.toThrow('CAPACITY_BELOW_ENROLLMENT');
    expect(write.update).not.toHaveBeenCalled();
  });

  it('updates capacity when it stays above enrollment', async () => {
    write.eq.mockReturnValueOnce(write).mockResolvedValueOnce({ error: null });
    await expect(updateClassCapacity(form('30'))).rejects.toThrow('saved=1');
    expect(write.update).toHaveBeenCalledWith({ capacity: 30, max_students: 30 });
    expect(requireSchoolModule).toHaveBeenCalledWith('M03', SCHOOL);
  });
});

describe('updateClass rename and level', () => {
  beforeEach(() => {
    vi.resetAllMocks();
    vi.mocked(requireSchoolModule).mockResolvedValue({} as Awaited<ReturnType<typeof requireSchoolModule>>);
  });

  it('rejects rename without permission before any database write', async () => {
    vi.mocked(requireSchoolPermission).mockRejectedValue(new Error('PERMISSION_REFUSEE'));
    const form = new FormData();
    form.set('school_id', SCHOOL);
    form.set('class_id', CLASS);
    form.set('name', 'CE6-B');
    form.set('level_name', 'CE6');
    await expect(updateClass(form)).rejects.toThrow('PERMISSION_REFUSEE');
    expect(requireSchoolModule).toHaveBeenCalledWith('M03', SCHOOL);
  });

  it('rejects an empty class name before database write', async () => {
    const from = vi.fn();
    vi.mocked(requireSchoolPermission).mockResolvedValue({
      db: { from },
      user: { id: 'u' },
    } as unknown as Awaited<ReturnType<typeof requireSchoolPermission>>);
    const form = new FormData();
    form.set('school_id', SCHOOL);
    form.set('class_id', CLASS);
    form.set('name', '');
    form.set('level_name', 'CE6');
    await expect(updateClass(form)).rejects.toThrow('INVALID_CLASS_DATA');
    expect(from).not.toHaveBeenCalled();
  });

  it('updates name and level scoped to the requested school', async () => {
    const write = lookupQuery({ data: { id: CLASS }, error: null });
    vi.mocked(requireSchoolPermission).mockResolvedValue({
      db: { from: vi.fn(() => write) },
      user: { id: 'u' },
    } as unknown as Awaited<ReturnType<typeof requireSchoolPermission>>);
    const form = new FormData();
    form.set('school_id', SCHOOL);
    form.set('class_id', CLASS);
    form.set('name', 'CE6-B');
    form.set('level_name', 'CE6');
    await expect(updateClass(form)).rejects.toThrow('saved=1');
    expect(write.update).toHaveBeenCalledWith({ name: 'CE6-B', level: 'CE6', level_name: 'CE6' });
    expect(write.eq).toHaveBeenCalledWith('id', CLASS);
    expect(write.eq).toHaveBeenCalledWith('school_id', SCHOOL);
  });
});

describe('changeStudentClass', () => {
  beforeEach(() => {
    vi.resetAllMocks();
    vi.mocked(requireSchoolModule).mockResolvedValue({} as Awaited<ReturnType<typeof requireSchoolModule>>);
  });

  function form(overrides: Record<string, string> = {}) {
    const f = new FormData();
    const values = {
      school_id: SCHOOL,
      class_id: CLASS,
      enrollment_id: ENROLLMENT,
      target_class_id: TARGET,
      ...overrides,
    };
    for (const [key, value] of Object.entries(values)) f.set(key, value);
    return f;
  }

  it('rejects class change without permission before any database write', async () => {
    const from = vi.fn();
    vi.mocked(requireSchoolPermission).mockRejectedValue(new Error('PERMISSION_REFUSEE'));
    await expect(changeStudentClass(form())).rejects.toThrow('PERMISSION_REFUSEE');
    expect(requireSchoolModule).toHaveBeenCalledWith('M03', SCHOOL);
    expect(from).not.toHaveBeenCalled();
  });

  it('refuses the transfer when the target class is at capacity', async () => {
    const sourceClass = lookupQuery({ data: { id: CLASS, academic_year_id: YEAR }, error: null });
    const enrollment = lookupQuery({
      data: { id: ENROLLMENT, student_id: 's', class_id: CLASS, academic_year_id: YEAR, status: 'enrolled' },
      error: null,
    });
    const targetClass = lookupQuery({
      data: { id: TARGET, capacity: 30, max_students: 30, academic_year_id: YEAR },
      error: null,
    });
    const targetCount = countQuery(30);
    const write = lookupQuery({ data: { id: ENROLLMENT }, error: null });
    let classReads = 0;
    let enrollmentReads = 0;
    const from = vi.fn((table: string) => {
      if (table === 'classes') {
        classReads += 1;
        return classReads === 1 ? sourceClass : targetClass;
      }
      enrollmentReads += 1;
      if (enrollmentReads === 1) return enrollment;
      if (enrollmentReads === 2) return targetCount;
      return write;
    });
    vi.mocked(requireSchoolPermission).mockResolvedValue({
      db: { from },
      user: { id: 'u' },
    } as unknown as Awaited<ReturnType<typeof requireSchoolPermission>>);

    await expect(changeStudentClass(form())).rejects.toThrow('CLASS_AT_CAPACITY');
    expect(write.update).not.toHaveBeenCalled();
  });

  it('refuses a target class from another school or academic year', async () => {
    const sourceClass = lookupQuery({ data: { id: CLASS, academic_year_id: YEAR }, error: null });
    const enrollment = lookupQuery({
      data: { id: ENROLLMENT, student_id: 's', class_id: CLASS, academic_year_id: YEAR, status: 'enrolled' },
      error: null,
    });
    const targetClass = lookupQuery({ data: null, error: null });
    const write = lookupQuery({ data: { id: ENROLLMENT }, error: null });
    let classReads = 0;
    const from = vi.fn((table: string) => {
      if (table === 'classes') {
        classReads += 1;
        return classReads === 1 ? sourceClass : targetClass;
      }
      return table === 'enrollments' ? enrollment : write;
    });
    vi.mocked(requireSchoolPermission).mockResolvedValue({
      db: { from },
      user: { id: 'u' },
    } as unknown as Awaited<ReturnType<typeof requireSchoolPermission>>);

    await expect(changeStudentClass(form())).rejects.toThrow('TARGET_CLASS_INVALID');
    expect(targetClass.eq).toHaveBeenCalledWith('school_id', SCHOOL);
    expect(targetClass.eq).toHaveBeenCalledWith('academic_year_id', YEAR);
    expect(write.update).not.toHaveBeenCalled();
  });

  it('moves an enrolled student when the target class has room', async () => {
    const sourceClass = lookupQuery({ data: { id: CLASS, academic_year_id: YEAR }, error: null });
    const enrollment = lookupQuery({
      data: { id: ENROLLMENT, student_id: 's', class_id: CLASS, academic_year_id: YEAR, status: 'enrolled' },
      error: null,
    });
    const targetClass = lookupQuery({
      data: { id: TARGET, capacity: 30, max_students: 30, academic_year_id: YEAR },
      error: null,
    });
    const targetCount = countQuery(12);
    const write = lookupQuery({ data: { id: ENROLLMENT }, error: null });
    const studentWrite = lookupQuery({ data: { id: 's' }, error: null });
    let classReads = 0;
    let enrollmentReads = 0;
    const from = vi.fn((table: string) => {
      if (table === 'classes') {
        classReads += 1;
        return classReads === 1 ? sourceClass : targetClass;
      }
      if (table === 'students') return studentWrite;
      enrollmentReads += 1;
      if (enrollmentReads === 1) return enrollment;
      if (enrollmentReads === 2) return targetCount;
      return write;
    });
    vi.mocked(requireSchoolPermission).mockResolvedValue({
      db: { from },
      user: { id: 'u' },
    } as unknown as Awaited<ReturnType<typeof requireSchoolPermission>>);

    await expect(changeStudentClass(form())).rejects.toThrow('saved=1');
    expect(write.update).toHaveBeenCalledWith({ class_id: TARGET });
    expect(write.eq).toHaveBeenCalledWith('id', ENROLLMENT);
    expect(write.eq).toHaveBeenCalledWith('school_id', SCHOOL);
    expect(write.eq).toHaveBeenCalledWith('academic_year_id', YEAR);
    expect(write.eq).toHaveBeenCalledWith('class_id', CLASS);
    expect(studentWrite.update).toHaveBeenCalledWith({ class_id: TARGET });
    expect(studentWrite.eq).toHaveBeenCalledWith('id', 's');
    expect(studentWrite.eq).toHaveBeenCalledWith('school_id', SCHOOL);
  });
});
