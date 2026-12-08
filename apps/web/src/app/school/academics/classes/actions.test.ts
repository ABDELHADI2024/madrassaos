import { describe, expect, it, vi } from 'vitest';

vi.mock('@/lib/rbac', () => ({ requireSchoolPermission: vi.fn() }));
vi.mock('next/navigation', () => ({ redirect: (url: string) => { throw new Error(url); } }));
vi.mock('next/cache', () => ({ revalidatePath: vi.fn() }));

import { requireSchoolPermission } from '@/lib/rbac';
import { createClass, updateClassCapacity } from './actions';

const SCHOOL = '11111111-1111-1111-1111-111111111111';
const YEAR = '22222222-2222-2222-2222-222222222222';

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
    const chain: any = {};
    chain.update = vi.fn().mockReturnValue(chain);
    chain.eq = vi.fn().mockReturnValue(chain);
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
