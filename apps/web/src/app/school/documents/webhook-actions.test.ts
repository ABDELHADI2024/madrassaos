import { beforeEach, describe, expect, it, vi } from 'vitest';
const m = vi.hoisted(() => {
  const q = { insert: vi.fn(), delete: vi.fn(), update: vi.fn(), eq: vi.fn(), select: vi.fn(), maybeSingle: vi.fn() };
  return { q, permission: vi.fn(), module: vi.fn(), client: vi.fn(), from: vi.fn() };
});
vi.mock('@/lib/rbac', () => ({ requireSchoolPermission: m.permission }));
vi.mock('@/lib/module-guard', () => ({ requireSchoolModule: m.module }));
vi.mock('@supabase/supabase-js', () => ({ createClient: m.client }));
vi.mock('next/cache', () => ({ revalidatePath: vi.fn() }));
vi.mock('next/navigation', () => ({ redirect: (url: string) => { throw new Error(url); } }));
import { createIntegrationWebhook, deleteIntegrationWebhook, rotateIntegrationWebhookSecret } from './actions';
const school = '11111111-1111-4111-8111-111111111111';
const id = '22222222-2222-4222-8222-222222222222';
function form() {
  const f = new FormData();
  for (const [k,v] of Object.entries({school_id:school,webhook_id:id,name:'test',url:'https://example.invalid',secret:'test-only-secret-1234'})) f.set(k,v);
  return f;
}
describe('privileged webhook mutations', () => {
  beforeEach(() => {
    vi.resetAllMocks();
    vi.stubEnv('NEXT_PUBLIC_SUPABASE_URL','https://example.invalid');
    vi.stubEnv('SUPABASE_SERVICE_ROLE_KEY','test-only');
    m.permission.mockResolvedValue({school:{id:school},user:{id}});
    m.module.mockResolvedValue(undefined);
    m.client.mockReturnValue({from:m.from});
    m.from.mockReturnValue(m.q);
    m.q.insert.mockResolvedValue({error:null});
    for (const fn of [m.q.delete,m.q.update,m.q.eq,m.q.select]) fn.mockReturnValue(m.q);
    m.q.maybeSingle.mockResolvedValue({data:{id},error:null});
  });
  it('denies unauthorized callers before privileged access', async () => {
    m.permission.mockRejectedValue(new Error('DENIED'));
    for (const action of [createIntegrationWebhook,deleteIntegrationWebhook,rotateIntegrationWebhookSecret]) await expect(action(form())).rejects.toThrow('DENIED');
    expect(m.client).not.toHaveBeenCalled();
  });
  it('rejects mismatched school context', async () => {
    m.permission.mockResolvedValue({school:{id},user:{id}});
    await expect(createIntegrationWebhook(form())).rejects.toThrow('SCHOOL_SCOPE_MISMATCH');
    expect(m.client).not.toHaveBeenCalled();
  });
  it('creates only for authorized school', async () => {
    await expect(createIntegrationWebhook(form())).rejects.toThrow('saved=1');
    expect(m.permission).toHaveBeenCalledWith(school,'documents.manage','mutation');
    expect(m.q.insert).toHaveBeenCalledWith(expect.objectContaining({school_id:school,created_by:id}));
  });
  it('scopes deletion and rotation to school and webhook', async () => {
    for (const action of [deleteIntegrationWebhook,rotateIntegrationWebhookSecret]) {
      m.q.eq.mockClear();
      await expect(action(form())).rejects.toThrow('saved=1');
      expect(m.q.eq).toHaveBeenCalledWith('school_id',school);
      expect(m.q.eq).toHaveBeenCalledWith('id',id);
    }
    expect(m.q.update).toHaveBeenCalledWith({secret:'test-only-secret-1234'});
  });
  it('does not report success for missing or foreign webhook', async () => {
    m.q.maybeSingle.mockResolvedValue({data:null,error:null});
    await expect(deleteIntegrationWebhook(form())).rejects.toThrow('WEBHOOK_DELETE_FAILED');
    await expect(rotateIntegrationWebhookSecret(form())).rejects.toThrow('WEBHOOK_ROTATE_FAILED');
  });
});
