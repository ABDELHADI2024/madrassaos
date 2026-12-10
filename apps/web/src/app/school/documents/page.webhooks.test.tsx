import { beforeEach, describe, expect, it, vi } from 'vitest';
import type { ReactElement, ReactNode } from 'react';
const m = vi.hoisted(() => ({
  context: vi.fn(), effective: vi.fn(), allowed: vi.fn(), module: vi.fn(),
  from: vi.fn(), create: vi.fn(), remove: vi.fn(), rotate: vi.fn(),
}));
vi.mock('@/lib/school-context', () => ({ requireSchoolContext: m.context }));
vi.mock('@/lib/rbac', () => ({ getEffectivePermissionsForUser: m.effective, hasEffectivePermission: m.allowed, requireSchoolPermission: vi.fn() }));
vi.mock('@/lib/module-guard', () => ({ requireSchoolModule: m.module }));
vi.mock('./actions', () => ({ createIntegrationWebhook: m.create, deleteIntegrationWebhook: m.remove, rotateIntegrationWebhookSecret: m.rotate }));
import DocumentsPage from './page';
const school = '11111111-1111-4111-8111-111111111111';
function elements(node: ReactNode): ReactElement<Record<string, unknown>>[] {
  if (Array.isArray(node)) return node.flatMap(elements);
  if (!node || typeof node !== 'object' || !('props' in node)) return [];
  const el = node as ReactElement<Record<string, unknown>>;
  return [el, ...elements(el.props.children as ReactNode)];
}
describe('documents webhook page integration', () => {
  const select = vi.fn(), eq = vi.fn(), order = vi.fn();
  beforeEach(() => {
    vi.clearAllMocks();
    m.context.mockResolvedValue({db:{from:m.from},user:{id:'director'},school:{id:school,name:'Test'},isOwner:true});
    m.effective.mockResolvedValue({});
    m.module.mockResolvedValue(undefined);
    m.allowed.mockReturnValue(true);
    const docs = {select:vi.fn(),eq:vi.fn(),order:vi.fn(),limit:vi.fn().mockResolvedValue({data:[]})};
    docs.select.mockReturnValue(docs); docs.eq.mockReturnValue(docs); docs.order.mockReturnValue(docs);
    select.mockReturnValue({eq}); eq.mockReturnValue({order});
    order.mockResolvedValue({data:[{id:'hook-id',name:'Hook',url:'https://example.invalid',events:['document.uploaded'],is_active:true,failure_count:0}],error:null});
    m.from.mockImplementation((table:string) => table === 'integration_webhooks' ? {select} : docs);
  });
  it('queries only safe metadata and connects all three forms', async () => {
    const nodes = elements(await DocumentsPage({searchParams:Promise.resolve({school})}));
    expect(select).toHaveBeenCalledWith('id, name, url, events, is_active, failure_count');
    expect(eq).toHaveBeenCalledWith('school_id',school);
    for (const action of [m.create,m.remove,m.rotate]) {
      const form = nodes.find(n => n.type === 'form' && n.props.action === action);
      expect(form).toBeDefined();
      expect(elements(form).some(n => n.props.name === 'school_id' && n.props.value === school)).toBe(true);
      if (action !== m.create) expect(elements(form).some(n => n.props.name === 'webhook_id' && n.props.value === 'hook-id')).toBe(true);
    }
    const secrets = nodes.filter(n => n.type === 'input' && n.props.name === 'secret');
    expect(secrets).toHaveLength(2);
    for (const input of secrets) {
      expect(input.props.type).toBe('password');
      expect(input.props.value).toBeUndefined();
      expect(input.props.defaultValue).toBeUndefined();
    }
  });
  it('does not query or expose webhook forms without permission', async () => {
    m.allowed.mockReturnValue(false);
    const nodes = elements(await DocumentsPage({searchParams:Promise.resolve({school})}));
    expect(m.from).not.toHaveBeenCalledWith('integration_webhooks');
    expect(nodes.some(n => [m.create,m.remove,m.rotate].some(action => n.props.action === action))).toBe(false);
  });
});
