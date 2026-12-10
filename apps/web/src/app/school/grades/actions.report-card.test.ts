import { describe, expect, it, vi } from 'vitest';

vi.mock('@/lib/supabase/server', () => ({ createSupabaseServerClient: vi.fn() }));
vi.mock('@/lib/rbac', () => ({ requireSchoolPermission: vi.fn().mockResolvedValue(undefined) }));
vi.mock('next/navigation', () => ({ redirect: (url: string) => { throw new Error(url); } }));
vi.mock('next/cache', () => ({ revalidatePath: vi.fn() }));

import { createSupabaseServerClient } from '@/lib/supabase/server';
import { publishReportCard } from './actions';

describe('publishReportCard', () => {
  it('requires a snapshot id', async () => {
    vi.mocked(createSupabaseServerClient).mockResolvedValue({
      auth: { getUser: vi.fn().mockResolvedValue({ data: { user: { id: 'user-1' } } }) },
      rpc: vi.fn(),
    } as unknown as Awaited<ReturnType<typeof createSupabaseServerClient>>);

    const form = new FormData();
    form.set('school_id', '11111111-1111-1111-1111-111111111111');
    form.set('academic_year_id', '22222222-2222-2222-2222-222222222222');

    await expect(publishReportCard(form)).rejects.toThrow('SNAPSHOT_ID_REQUIRED');
  });

  it('surfaces RPC denial instead of silent success', async () => {
    const rpc = vi.fn().mockResolvedValue({ data: null, error: { message: 'SNAPSHOT_NOT_FOUND_OR_DENIED' } });
    vi.mocked(createSupabaseServerClient).mockResolvedValue({
      auth: { getUser: vi.fn().mockResolvedValue({ data: { user: { id: 'user-1' } } }) },
      rpc,
    } as unknown as Awaited<ReturnType<typeof createSupabaseServerClient>>);

    const form = new FormData();
    form.set('school_id', '11111111-1111-1111-1111-111111111111');
    form.set('academic_year_id', '22222222-2222-2222-2222-222222222222');
    form.set('snapshot_id', '33333333-3333-3333-3333-333333333333');

    await expect(publishReportCard(form)).rejects.toThrow('SNAPSHOT_NOT_FOUND_OR_DENIED');
    expect(rpc).toHaveBeenCalledWith(
      'sms_publish_report_card_snapshot',
      expect.objectContaining({
        p_school_id: '11111111-1111-1111-1111-111111111111',
        p_snapshot_id: '33333333-3333-3333-3333-333333333333',
        p_actor: 'user-1',
      })
    );
  });
});
