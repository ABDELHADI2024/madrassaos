import { afterEach, describe, expect, it, vi } from 'vitest';

vi.mock('@/lib/rbac', () => ({
  requireSchoolPermission: vi.fn(),
}));
vi.mock('@/lib/module-guard', () => ({
  requireSchoolModule: vi.fn(),
}));
vi.mock('next/navigation', () => ({
  redirect: (url: string) => {
    throw new Error(url);
  },
}));
vi.mock('@supabase/supabase-js', () => ({ createClient: vi.fn() }));
vi.mock('next/cache', () => ({ revalidatePath: vi.fn() }));

import { createClient } from '@supabase/supabase-js';
import { requireSchoolPermission } from '@/lib/rbac';
import { createIntegrationWebhook } from './actions';

describe('createIntegrationWebhook boundaries', () => {
  afterEach(() => { vi.unstubAllEnvs(); vi.clearAllMocks(); });
  function setupInsert() {
    vi.stubEnv('NEXT_PUBLIC_SUPABASE_URL', 'https://example.invalid');
    vi.stubEnv('SUPABASE_SERVICE_ROLE_KEY', 'test-only-service-key');
    const insert = vi.fn().mockResolvedValue({ error: null });
    const from = vi.fn(() => ({ insert }));
    vi.mocked(createClient).mockReturnValue({ from } as unknown as ReturnType<typeof createClient>);
    vi.mocked(requireSchoolPermission).mockResolvedValue({
      db: { from: vi.fn(() => { throw new Error('UNPRIVILEGED_WRITE'); }) },
      school: { id: '11111111-1111-1111-1111-111111111111' },
      user: { id: 'director' },
    } as unknown as Awaited<ReturnType<typeof requireSchoolPermission>>);
    return { insert, from };
  }

  it('rejects secrets shorter than 16 characters before database write', async () => {
    const { insert } = setupInsert();
    const form = new FormData();
    form.set('school_id', '11111111-1111-1111-1111-111111111111');
    form.set('name', 'Hook');
    form.set('url', 'https://example.com/hook');
    form.set('secret', 'short');
    await expect(createIntegrationWebhook(form)).rejects.toThrow('SECRET_TROP_COURT');
    expect(insert).not.toHaveBeenCalled();
  });

  it('rejects non-http URLs before database write', async () => {
    const { insert } = setupInsert();
    const form = new FormData();
    form.set('school_id', '11111111-1111-1111-1111-111111111111');
    form.set('name', 'Hook');
    form.set('url', 'ftp://example.com/hook');
    form.set('secret', 'sixteen-chars-ok');
    await expect(createIntegrationWebhook(form)).rejects.toThrow('URL_INVALIDE');
    expect(insert).not.toHaveBeenCalled();
  });

  it('inserts without selecting secret back', async () => {
    const { insert, from } = setupInsert();
    const form = new FormData();
    form.set('school_id', '11111111-1111-1111-1111-111111111111');
    form.set('name', 'Hook');
    form.set('url', 'https://example.com/hook');
    form.set('secret', 'sixteen-chars-ok');
    form.set('events', 'document.uploaded');
    await expect(createIntegrationWebhook(form)).rejects.toThrow('saved=1');
    expect(createClient).toHaveBeenCalledWith('https://example.invalid', 'test-only-service-key', { auth: { persistSession: false, autoRefreshToken: false } });
    expect(from).toHaveBeenCalledWith('integration_webhooks');
    expect(insert).toHaveBeenCalledTimes(1);
    const inserted = insert.mock.calls[0]?.[0];
    expect(inserted).toBeDefined();
    const payload = inserted as { secret: string };
    expect(payload.secret).toBe('sixteen-chars-ok');
  });
});
