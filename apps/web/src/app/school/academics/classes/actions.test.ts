import { beforeEach, describe, expect, it, vi } from 'vitest';

vi.mock('@/lib/rbac', () => ({ requireSchoolPermission: vi.fn() }));
vi.mock('next/navigation', () => ({ redirect: (url: string) => { throw new Error(url); } }));
vi.mock('next/cache', () => ({ revalidatePath: vi.fn() }));

import { requireSchoolPermission } from '@/lib/rbac';
import { createClass, updateClassCapacity } from './actions';

const SCHOOL = '11111111-1111-1111-1111-111111111111';
const YEAR = '22222222-2222-2222-2222-222222222222';
const CLASS = '550e8400-e29b-41d4-a716-446655440099';

describe('classes CRUD boundaries (LOT G)', () => {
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
    const chain: { update: ReturnType<typeof vi.fn>; eq: ReturnType<typeof vi.fn> } = {
      update: vi.fn(),
      eq: vi.fn(),
    };
    chain.update.mockReturnValue(chain);
    chain.eq.mockReturnValue(chain);
    vi.mocked(requireSchoolPermission).mockResolvedValue({
      db: { from: () => chain },
      user: { id: 'u' },
    } as unknown as Awaited<ReturnType<typeof requireSchoolPermission>>);
    const form = new FormData();
    form.set('school_id', SCHOOL);
    form.set('class_id', 'not-a-uuid');
    form.set('capacity', '35');
    await expect(updateClassCapacity(form)).rejects.toThrow('INVALID_CLASS_CAPACITY');
    expect(chain.update).not.toHaveBeenCalled();
  });
});

describe('updateClassCapacity enrollment guard', () => {
  const countQuery = { select: vi.fn(), eq: vi.fn(), in: vi.fn() };
  const write = { update: vi.fn(), eq: vi.fn() };

  beforeEach(() => {
    vi.resetAllMocks();
    countQuery.select.mockReturnValue(countQuery);
    countQuery.eq.mockReturnValue(countQuery);
    countQuery.in.mockResolvedValue({ count: 12, error: null });
    write.update.mockReturnValue(write);
    write.eq.mockReturnValue(write);
    vi.mocked(requireSchoolPermission).mockResolvedValue({
      db: {
        from: vi.fn((table: string) => (table === 'enrollments' ? countQuery : write)),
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
  });
});
