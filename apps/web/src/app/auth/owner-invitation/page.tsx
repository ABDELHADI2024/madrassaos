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

  const target = new URL('/auth/accept-invitation', 'http://localhost');
  if (parsed.success) {
    target.searchParams.set('school_id', parsed.data);
  }

  if (error !== '') {
    target.searchParams.set(
      'error',
      error === 'expired' ? 'INVITATION_EXPIRED' : 'RPC_ERROR'
    );
  }

  redirect(target.toString());
}
