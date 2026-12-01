import { describe, expect, it, vi } from 'vitest';
import { acceptOwnerInvitationWithClient } from './owner-invitation';

const schoolId = '550e8400-e29b-41d4-a716-446655440000';
const userId = 'usr-1';
const email = ' Owner@School.MA ';

const rpcOk = (payload: unknown) =>
  vi.fn().mockResolvedValue({ data: payload, error: null });

describe('acceptOwnerInvitationWithClient', () => {
  it('accepte uniquement le statut confirmé', async () => {
    const rpc = rpcOk({ invitation_id: 'inv-1', status: 'accepted' });
    const res = await acceptOwnerInvitationWithClient(
      { rpc },
      { schoolId, userId, email }
    );
    expect(rpc).toHaveBeenCalledWith('saas_manage_owner_invitation', {
      p_action: 'accept',
      p_school_id: schoolId,
      p_email: 'owner@school.ma',
      p_accepted_user_id: userId,
    });
    expect(res).toEqual({ ok: true, status: 'accepted', invitationId: 'inv-1' });
  });

  it('rejette une réponse null', async () => {
    const rpc = rpcOk(null);
    const res = await acceptOwnerInvitationWithClient(
      { rpc },
      { schoolId, userId, email }
    );
    expect(res.ok).toBe(false);
    if (!res.ok) expect(res.code).toBe('RPC_ERROR');
  });

  it('rejette un objet vide', async () => {
    const rpc = rpcOk({});
    const res = await acceptOwnerInvitationWithClient(
      { rpc },
      { schoolId, userId, email }
    );
    expect(res.ok).toBe(false);
    if (!res.ok) expect(res.code).toBe('RPC_ERROR');
  });

  it('rejette un tableau vide', async () => {
    const rpc = rpcOk([]);
    const res = await acceptOwnerInvitationWithClient(
      { rpc },
      { schoolId, userId, email }
    );
    expect(res.ok).toBe(false);
    if (!res.ok) expect(res.code).toBe('RPC_ERROR');
  });

  it('rejette un statut inconnu', async () => {
    const rpc = rpcOk({ status: 'unknown' });
    const res = await acceptOwnerInvitationWithClient(
      { rpc },
      { schoolId, userId, email }
    );
    expect(res.ok).toBe(false);
    if (!res.ok) expect(res.code).toBe('RPC_ERROR');
  });

  it('rejette le statut pending', async () => {
    const rpc = rpcOk({ status: 'pending' });
    const res = await acceptOwnerInvitationWithClient(
      { rpc },
      { schoolId, userId, email }
    );
    expect(res.ok).toBe(false);
    if (!res.ok) expect(res.code).toBe('RPC_ERROR');
  });

  it('rejette le statut revoked', async () => {
    const rpc = rpcOk({ status: 'revoked' });
    const res = await acceptOwnerInvitationWithClient(
      { rpc },
      { schoolId, userId, email }
    );
    expect(res.ok).toBe(false);
    if (!res.ok) expect(res.code).toBe('RPC_ERROR');
  });

  it('rejette le statut expired', async () => {
    const rpc = rpcOk({ status: 'expired', error: 'INVITATION_EXPIRED' });
    const res = await acceptOwnerInvitationWithClient(
      { rpc },
      { schoolId, userId, email }
    );
    expect(res.ok).toBe(false);
    if (!res.ok) {
      expect(res.code).toBe('INVITATION_EXPIRED');
      expect(res.message).toBe('INVITATION_EXPIRED');
    }
  });

  it('rejette une erreur RPC', async () => {
    const rpc = vi.fn().mockResolvedValue({
      data: null,
      error: { message: 'SCHOOL_ALREADY_HAS_OWNER' },
    });
    const res = await acceptOwnerInvitationWithClient(
      { rpc },
      { schoolId, userId, email }
    );
    expect(res.ok).toBe(false);
    if (!res.ok) {
      expect(res.code).toBe('RPC_ERROR');
      expect(res.message).toBe('Échec du RPC d’acceptation d’invitation.');
    }
  });

  it('rejette un identifiant établissement invalide sans appeler le RPC', async () => {
    const rpc = vi.fn();
    const res = await acceptOwnerInvitationWithClient(
      { rpc },
      { schoolId: 'sch-1', userId, email }
    );
    expect(rpc).not.toHaveBeenCalled();
    expect(res.ok).toBe(false);
    if (!res.ok) expect(res.code).toBe('INVALID_SCHOOL_ID');
  });

  it('rejette un identifiant établissement vide sans appeler le RPC', async () => {
    const rpc = vi.fn();
    const res = await acceptOwnerInvitationWithClient(
      { rpc },
      { schoolId: '   ', userId, email }
    );
    expect(rpc).not.toHaveBeenCalled();
    expect(res.ok).toBe(false);
    if (!res.ok) expect(res.code).toBe('MISSING_SCHOOL_ID');
  });

  it('rejette un email absent sans appeler le RPC', async () => {
    const rpc = vi.fn();
    const res = await acceptOwnerInvitationWithClient(
      { rpc },
      { schoolId, userId, email: '' }
    );
    expect(rpc).not.toHaveBeenCalled();
    expect(res.ok).toBe(false);
    if (!res.ok) expect(res.code).toBe('MISSING_EMAIL');
  });
});
