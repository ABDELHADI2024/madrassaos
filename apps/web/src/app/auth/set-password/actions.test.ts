import { beforeEach, describe, expect, it, vi } from 'vitest';

vi.mock('next/navigation', () => ({
  redirect: vi.fn((url: string) => {
    throw new Error('NEXT_REDIRECT:' + url);
  }),
}));

vi.mock('@/lib/supabase/server', () => ({
  createSupabaseServerClient: vi.fn(),
}));

import { setPasswordAction } from './actions';
import { createSupabaseServerClient } from '@/lib/supabase/server';

const mockCreateSupabaseServerClient = vi.mocked(createSupabaseServerClient);

type MockDb = {
  auth: {
    getUser: ReturnType<typeof vi.fn>;
    updateUser: ReturnType<typeof vi.fn>;
  };
};

let lastDb: MockDb;

function mockDb(overrides: {
  getUser?: { data: { user: { id: string; email: string } | null } | null; error: unknown };
  updateUser?: { error: unknown };
} = {}) {
  lastDb = {
    auth: {
      getUser: vi.fn().mockResolvedValue(overrides.getUser ?? {
        data: { user: { id: 'usr-1', email: 'owner@school.ma' } },
        error: null,
      }),
      updateUser: vi.fn().mockResolvedValue(overrides.updateUser ?? { error: null }),
    },
  };
  mockCreateSupabaseServerClient.mockResolvedValue(
    lastDb as unknown as Awaited<ReturnType<typeof createSupabaseServerClient>>
  );
}

function formData(entries: Record<string, string>): FormData {
  const fd = new FormData();
  for (const [k, v] of Object.entries(entries)) {
    fd.append(k, v);
  }
  return fd;
}

describe('setPasswordAction', () => {
  beforeEach(() => {
    mockDb();
  });

  it('définit le mot de passe et redirige', async () => {
    await expect(
      setPasswordAction(
        formData({
          password: 'Passw0rd!',
          confirm_password: 'Passw0rd!',
          school_id: '550e8400-e29b-41d4-a716-446655440000',
          next: '/school/dashboard',
          lang: 'fr',
        })
      )
    ).rejects.toThrow('NEXT_REDIRECT:');
    expect(lastDb.auth.updateUser).toHaveBeenCalledWith({ password: 'Passw0rd!' });
  });

  it('rejette les mots de passe différents avec erreur dans l’URL', async () => {
    await expect(
      setPasswordAction(
        formData({
          password: 'Passw0rd!',
          confirm_password: 'AutreMotDePasse!',
        })
      )
    ).rejects.toThrow(/NEXT_REDIRECT:\/auth\/set-password\?.*error=/);
    expect(lastDb.auth.updateUser).not.toHaveBeenCalled();
  });

  it('rejette un mot de passe trop court', async () => {
    await expect(
      setPasswordAction(
        formData({
          password: 'abc',
          confirm_password: 'abc',
        })
      )
    ).rejects.toThrow(/NEXT_REDIRECT:\/auth\/set-password\?.*error=/);
    expect(lastDb.auth.updateUser).not.toHaveBeenCalled();
  });

  it('rejette l’absence de session utilisateur', async () => {
    mockDb({ getUser: { data: { user: null }, error: null } });
    await expect(
      setPasswordAction(
        formData({ password: 'Passw0rd!', confirm_password: 'Passw0rd!' })
      )
    ).rejects.toThrow(/NEXT_REDIRECT:\/auth\/login/);
  });

  it('gère une erreur updateUser', async () => {
    mockDb({ updateUser: { error: new Error('UPDATE_FAILED') } });
    await expect(
      setPasswordAction(
        formData({ password: 'Passw0rd!', confirm_password: 'Passw0rd!' })
      )
    ).rejects.toThrow(/NEXT_REDIRECT:\/auth\/set-password\?.*error=/);
    expect(lastDb.auth.updateUser).toHaveBeenCalled();
  });
});
