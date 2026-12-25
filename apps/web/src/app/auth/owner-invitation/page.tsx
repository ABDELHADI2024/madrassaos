import { redirect } from 'next/navigation';
import { z } from 'zod';

export default async function OwnerInvitationPage({
  searchParams,
}: {
  searchParams: Promise<{ school_id?: string; error?: string }>;
}) {
  const params = await searchParams;
  const parsed = z.string().uuid().safeParse((params.school_id ?? '').trim());
  const error = (params.error ?? '').trim();

  const target = new URLSearchParams();
  if (parsed.success) {
    target.set('school_id', parsed.data);
  }

  if (error !== '') {
    target.set('error', error === 'expired' ? 'INVITATION_EXPIRED' : 'RPC_ERROR');
  }

  const qs = target.toString();
  redirect(qs ? `/auth/accept-invitation?${qs}` : '/auth/accept-invitation');
}



