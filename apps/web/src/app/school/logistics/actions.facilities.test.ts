import { describe, expect, it, vi } from 'vitest';

vi.mock('@/lib/rbac', () => ({ requireSchoolPermission: vi.fn() }));
vi.mock('next/navigation', () => ({
  redirect: (url: string) => {
    throw new Error(url);
  },
}));
vi.mock('next/cache', () => ({ revalidatePath: vi.fn() }));

import { requireSchoolPermission } from '@/lib/rbac';
import { createFacility, deleteFacility, updateFacility } from './actions';

describe('facilities CRUD boundaries', () => {
  it('rejects update without a valid facility id before database write', async () => {
    const from = vi.fn();
    vi.mocked(requireSchoolPermission).mockResolvedValue({
      db: { from },
      user: { id: 'u' },
    } as unknown as Awaited<ReturnType<typeof requireSchoolPermission>>);
    const form = new FormData();
    form.set('school_id', '11111111-1111-1111-1111-111111111111');
    form.set('facility_id', 'not-a-uuid');
    form.set('name', 'Salle A');
    await expect(updateFacility(form)).rejects.toThrow('SALLE_INTROUVABLE');
    expect(from).not.toHaveBeenCalled();
  });

  it('reports access denial when RLS filters update to zero rows', async () => {
    const chain = {
      update: vi.fn(),
      eq: vi.fn(),
      select: vi.fn(),
      maybeSingle: vi.fn().mockResolvedValue({ data: null, error: null }),
    };
    chain.update.mockReturnValue(chain);
    chain.eq.mockReturnValue(chain);
    chain.select.mockReturnValue(chain);
    const from = vi.fn(() => chain);
    vi.mocked(requireSchoolPermission).mockResolvedValue({
      db: { from },
      user: { id: 'u' },
    } as unknown as Awaited<ReturnType<typeof requireSchoolPermission>>);
    const form = new FormData();
    form.set('school_id', '11111111-1111-1111-1111-111111111111');
    form.set('facility_id', '22222222-2222-2222-2222-222222222222');
    form.set('name', 'Salle B');
    await expect(updateFacility(form)).rejects.toThrow('SALLE_INTROUVABLE_OU_ACCES_REFUSE');
  });

  it('reports access denial when RLS filters delete to zero rows', async () => {
    const chain = {
      delete: vi.fn(),
      eq: vi.fn(),
      select: vi.fn(),
      maybeSingle: vi.fn().mockResolvedValue({ data: null, error: null }),
    };
    chain.delete.mockReturnValue(chain);
    chain.eq.mockReturnValue(chain);
    chain.select.mockReturnValue(chain);
    const from = vi.fn(() => chain);
    vi.mocked(requireSchoolPermission).mockResolvedValue({
      db: { from },
      user: { id: 'u' },
    } as unknown as Awaited<ReturnType<typeof requireSchoolPermission>>);
    const form = new FormData();
    form.set('school_id', '11111111-1111-1111-1111-111111111111');
    form.set('facility_id', '22222222-2222-2222-2222-222222222222');
    await expect(deleteFacility(form)).rejects.toThrow('SALLE_INTROUVABLE_OU_ACCES_REFUSE');
  });
});

describe('facilities creation boundaries (LOT G)', () => {
  it('rejects createFacility when school_id does not match the caller context', async () => {
    const from = vi.fn();
    vi.mocked(requireSchoolPermission).mockRejectedValue(new Error('FORBIDDEN_SCHOOL'));
    const form = new FormData();
    form.set('school_id', '99999999-9999-9999-9999-999999999999');
    form.set('name', 'Salle forgée');
    await expect(createFacility(form)).rejects.toThrow('FORBIDDEN_SCHOOL');
    expect(from).not.toHaveBeenCalled();
  });
});
