import { describe, expect, it, vi, beforeEach } from 'vitest';
import { createSupabaseServerClient } from '@/lib/supabase/server';

vi.mock('@/lib/supabase/server', () => ({
  createSupabaseServerClient: vi.fn(),
}));
vi.mock('next/navigation', () => ({
  redirect: vi.fn((url: string) => {
    throw new Error(`REDIRECT:${url}`);
  }),
}));

const mockDb = {
  auth: { getUser: vi.fn() },
  from: vi.fn(),
};

const mockChain = {
  select: vi.fn().mockReturnThis(),
  eq: vi.fn().mockReturnThis(),
  order: vi.fn().mockReturnThis(),
  insert: vi.fn().mockReturnThis(),
  update: vi.fn().mockReturnThis(),
  single: vi.fn(),
  maybeSingle: vi.fn(),
};

describe('Owner actions', () => {
  beforeEach(() => {
    vi.resetAllMocks();
    vi.mocked(createSupabaseServerClient).mockReturnValue(mockDb as any);
    mockDb.from.mockReturnValue(mockChain);
  });

  it('redirects to login when no user', async () => {
    mockDb.auth.getUser.mockResolvedValue({ data: { user: null }, error: null });
    const { inviteMember } = await import('./actions');
    await expect(inviteMember(new FormData())).rejects.toThrow(/REDIRECT:\/auth\/login/);
  });

  it('redirects when no school owned', async () => {
    mockDb.auth.getUser.mockResolvedValue({
      data: { user: { id: 'u1' } },
      error: null,
    });
    mockDb.from.mockImplementation((table: string) => {
      if (table === 'profiles') return mockChain;
      if (table === 'schools') {
        const chain = { ...mockChain, maybeSingle: vi.fn().mockResolvedValue({ data: null, error: null }) };
        return chain;
      }
      return mockChain;
    });
    mockChain.maybeSingle.mockResolvedValue({ data: { id: 'p1', full_name: 'Test', email: 't@test.com', role: 'owner' }, error: null });
    mockChain.select.mockReturnThis();
    mockChain.eq.mockReturnThis();
    mockChain.order.mockReturnThis();
    const { inviteMember } = await import('./actions');
    await expect(inviteMember(new FormData())).rejects.toThrow(/REDIRECT:\/owner\?error=NO_SCHOOL_OWNED/);
  });
});
