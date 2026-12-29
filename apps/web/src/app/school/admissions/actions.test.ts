import { beforeEach, describe, expect, it, vi } from 'vitest';
vi.mock('next/navigation', () => ({
  redirect: (url: string) => { throw new Error(url); },
}));
vi.mock('next/cache', () => ({ revalidatePath: vi.fn() }));
vi.mock('@/lib/rbac', () => ({ requireSchoolPermission: vi.fn() }));
vi.mock('@/lib/module-guard', () => ({ requireSchoolModule: vi.fn() }));
import { requireSchoolPermission } from '@/lib/rbac';
import { requireSchoolModule } from '@/lib/module-guard';
import { updateAdmissionStatus } from './actions';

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
});
