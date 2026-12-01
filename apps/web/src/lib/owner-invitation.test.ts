import { describe, expect, it, vi } from 'vitest';
import { acceptOwnerInvitationWithClient } from './owner-invitation';

describe('acceptOwnerInvitationWithClient', () => {
  it('calls saas_manage_owner_invitation with accept and returns accepted status', async () => {
    const rpc = vi.fn().mockResolvedValue({
      data: { invitation_id: 'inv-1', status: 'accepted', resend_count: 0 },
      error: null,
    });

    const res = await acceptOwnerInvitationWithClient(
      { rpc },
      { schoolId: 'sch-1', userId: 'usr-1', email: ' Owner@School.MA ' }
    );

    expect(rpc).toHaveBeenCalledWith('saas_manage_owner_invitation', {
      p_action: 'accept',
      p_school_id: 'sch-1',
      p_email: 'owner@school.ma',
      p_accepted_user_id: 'usr-1',
    });
    expect(res).toEqual({ ok: true, status: 'accepted', invitationId: 'inv-1' });
  });

  it('returns INVITATION_EXPIRED when RPC returns expired payload', async () => {
    const rpc = vi.fn().mockResolvedValue({
      data: { invitation_id: 'inv-2', status: 'expired', error: 'INVITATION_EXPIRED' },
      error: null,
    });

    const res = await acceptOwnerInvitationWithClient(
      { rpc },
      { schoolId: 'sch-1', userId: 'usr-1', email: 'owner@school.ma' }
    );

    expect(res).toEqual({
      ok: false,
      code: 'INVITATION_EXPIRED',
      message: 'INVITATION_EXPIRED',
    });
  });

  it('returns RPC_ERROR when Supabase RPC returns an error', async () => {
    const rpc = vi.fn().mockResolvedValue({
      data: null,
      error: { message: 'SCHOOL_ALREADY_HAS_OWNER' },
    });

    const res = await acceptOwnerInvitationWithClient(
      { rpc },
      { schoolId: 'sch-1', userId: 'usr-1', email: 'owner@school.ma' }
    );

    expect(res).toEqual({
      ok: false,
      code: 'RPC_ERROR',
      message: 'SCHOOL_ALREADY_HAS_OWNER',
    });
  });

  it('rejects missing schoolId or email before calling RPC', async () => {
    const rpc = vi.fn();

    const missingSchool = await acceptOwnerInvitationWithClient(
      { rpc },
      { schoolId: '   ', userId: 'usr-1', email: 'owner@school.ma' }
    );
    expect(missingSchool.ok).toBe(false);
    if (!missingSchool.ok) expect(missingSchool.code).toBe('MISSING_SCHOOL_ID');

    const missingEmail = await acceptOwnerInvitationWithClient(
      { rpc },
      { schoolId: 'sch-1', userId: 'usr-1', email: '' }
    );
    expect(missingEmail.ok).toBe(false);
    if (!missingEmail.ok) expect(missingEmail.code).toBe('MISSING_EMAIL');

    expect(rpc).not.toHaveBeenCalled();
  });
});
