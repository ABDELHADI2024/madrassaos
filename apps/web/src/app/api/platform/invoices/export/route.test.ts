import { beforeEach, describe, expect, it, vi } from 'vitest';
import { createSupabaseServerClient } from '@/lib/supabase/server';
import { GET } from './route';

vi.mock('@/lib/supabase/server', () => ({ createSupabaseServerClient: vi.fn() }));

const invoice = (n: number) => ({
  invoice_number: 'INV-' + n, school_id: 'school', period_start: '2026-01-01',
  period_end: '2026-01-31', amount_cents: 100, paid_cents: 25, status: 'paid',
});

function setup(options: { authenticated?: boolean; admin?: boolean; failTable?: string; failOffset?: number; count?: number; schoolCount?: number; name?: string } = {}) {
  const calls: Array<[string, number, number]> = [];
  const from = vi.fn((table: string) => {
    const query = {
      select: vi.fn(() => query),
      order: vi.fn(() => query),
      range: vi.fn(async (start: number, end: number) => {
        calls.push([table, start, end]);
        if (options.failTable === table && start === (options.failOffset ?? 0)) {
          return { data: null, error: { message: 'private database detail' } };
        }
        const rows = table === 'saas_invoices'
          ? Array.from({ length: options.count ?? 1 }, (_, n) => invoice(n))
          : Array.from({ length: options.schoolCount ?? 1 }, (_, n) => ({
              id: n === 0 ? 'school' : 'school-' + n, name: 'School', commercial_name: options.name ?? 'School',
            }));
        return { data: rows.slice(start, end + 1), error: null };
      }),
    };
    return query;
  });
  const rpc = vi.fn(async () => ({ data: options.admin !== false, error: null }));
  const db = { auth: { getUser: vi.fn(async () => ({ data: { user: options.authenticated === false ? null : { id: 'admin' } } })) }, rpc, from };
  vi.mocked(createSupabaseServerClient).mockResolvedValue(db as unknown as Awaited<ReturnType<typeof createSupabaseServerClient>>);
  return { calls, from, rpc };
}

describe('platform invoice CSV export', () => {
  beforeEach(() => vi.resetAllMocks());

  it('rejects anonymous requests before querying data', async () => {
    const { from, rpc } = setup({ authenticated: false });
    expect((await GET()).status).toBe(401);
    expect(rpc).not.toHaveBeenCalled();
    expect(from).not.toHaveBeenCalled();
  });

  it('rejects non-platform administrators', async () => {
    const { from, rpc } = setup({ admin: false });
    expect((await GET()).status).toBe(403);
    expect(rpc).toHaveBeenCalledWith('is_platform_admin');
    expect(from).not.toHaveBeenCalled();
  });

  it.each(['=1+1', '+1', '-1', '@SUM(1)', '  =1', '\ttext', '＝1'])('neutralizes formula-like school name %j', async (name) => {
    setup({ name });
    const response = await GET();
    expect(response.status).toBe(200);
    expect(await response.text()).toContain(',"\'' + name + '",');
  });

  it('escapes quotes and preserves numeric amounts', async () => {
    setup({ name: 'School "A", B' });
    const response = await GET();
    expect(response.headers.get('Content-Type')).toContain('text/csv');
    expect(await response.text()).toContain('"School ""A"", B","2026-01-01","2026-01-31",100,25,75,"paid"');
  });

  it('exports beyond 500 invoices and schools', async () => {
    const { calls } = setup({ count: 501, schoolCount: 501 });
    const response = await GET();
    const csv = await response.text();
    expect(csv.trimEnd().split('\n')).toHaveLength(502);
    expect(csv).toContain('"INV-500"');
    expect(calls).toEqual([
      ['saas_invoices', 0, 499], ['saas_invoices', 500, 999],
      ['schools', 0, 499], ['schools', 500, 999],
    ]);
  });

  it.each(['saas_invoices', 'schools'])('fails closed on a later %s page error', async (failTable) => {
    setup({ count: 501, schoolCount: 501, failTable, failOffset: 500 });
    const response = await GET();
    expect(response.status).toBe(500);
    expect(await response.json()).toEqual({ error: 'EXPORT_FAILED' });
  });
});
