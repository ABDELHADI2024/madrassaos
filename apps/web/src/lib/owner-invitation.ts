export interface OwnerInvitationRpcClient {
  rpc(
    fn: string,
    args: Record<string, unknown>
  ): PromiseLike<{ data: unknown; error: { message: string } | null }>;
}

export type AcceptOwnerInvitationResult =
  | { ok: true; status: 'accepted'; invitationId?: string }
  | {
      ok: false;
      code: 'MISSING_SCHOOL_ID' | 'MISSING_EMAIL' | 'INVITATION_EXPIRED' | 'RPC_ERROR';
      message: string;
    };

/**
 * Calls `saas_manage_owner_invitation('accept')` and normalizes both SQL errors
 * and the structured `INVITATION_EXPIRED` JSON payload returned by the RPC.
 */
export async function acceptOwnerInvitationWithClient(
  db: OwnerInvitationRpcClient,
  params: { schoolId: string; userId: string; email: string | null | undefined }
): Promise<AcceptOwnerInvitationResult> {
  const schoolId = params.schoolId.trim();
  if (!schoolId) {
    return {
      ok: false,
      code: 'MISSING_SCHOOL_ID',
      message: 'Identifiant établissement manquant pour accepter l’invitation.',
    };
  }

  const normalizedEmail = (params.email ?? '').trim().toLowerCase();
  if (!normalizedEmail) {
    return {
      ok: false,
      code: 'MISSING_EMAIL',
      message: 'Adresse email utilisateur introuvable.',
    };
  }

  const { data, error } = await db.rpc('saas_manage_owner_invitation', {
    p_action: 'accept',
    p_school_id: schoolId,
    p_email: normalizedEmail,
    p_accepted_user_id: params.userId,
  });

  if (error) {
    return {
      ok: false,
      code: 'RPC_ERROR',
      message: error.message,
    };
  }

  const payload = (data && typeof data === 'object' ? data : null) as
    | { status?: string; error?: string; invitation_id?: string }
    | null;

  if (payload?.error === 'INVITATION_EXPIRED' || payload?.status === 'expired') {
    return {
      ok: false,
      code: 'INVITATION_EXPIRED',
      message: 'INVITATION_EXPIRED',
    };
  }

  return {
    ok: true,
    status: 'accepted',
    invitationId: payload?.invitation_id,
  };
}
