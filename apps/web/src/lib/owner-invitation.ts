import { z } from 'zod';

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
      code:
        | 'MISSING_SCHOOL_ID'
        | 'INVALID_SCHOOL_ID'
        | 'MISSING_EMAIL'
        | 'INVITATION_EXPIRED'
        | 'RPC_ERROR';
      message: string;
    };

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

  const parsedSchoolId = z.string().uuid().safeParse(schoolId);
  if (!parsedSchoolId.success) {
    return {
      ok: false,
      code: 'INVALID_SCHOOL_ID',
      message: 'Identifiant établissement invalide.',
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
    p_school_id: parsedSchoolId.data,
    p_email: normalizedEmail,
    p_accepted_user_id: params.userId,
  });

  if (error) {
    return {
      ok: false,
      code: 'RPC_ERROR',
      message: 'Échec du RPC d’acceptation d’invitation.',
    };
  }

  const payload =
    data && typeof data === 'object' && !Array.isArray(data)
      ? (data as { status?: string; error?: string; invitation_id?: string })
      : null;

  if (!payload) {
    return {
      ok: false,
      code: 'RPC_ERROR',
      message: 'Réponse d’acceptation d’invitation absente.',
    };
  }

  if (payload.error === 'INVITATION_EXPIRED' || payload.status === 'expired') {
    return {
      ok: false,
      code: 'INVITATION_EXPIRED',
      message: 'INVITATION_EXPIRED',
    };
  }

  if (payload.status !== 'accepted') {
    return {
      ok: false,
      code: 'RPC_ERROR',
      message: 'Statut d’acceptation d’invitation non confirmé.',
    };
  }

  return {
    ok: true,
    status: 'accepted',
    invitationId: payload.invitation_id,
  };
}
