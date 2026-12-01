import { createSupabaseServerClient } from '@/lib/supabase/server';
import { redirect } from 'next/navigation';
import { z } from 'zod';

async function acceptInvitation(form: FormData) {
  'use server';
  const school = z.string().uuid().safeParse(form.get('school_id'));
  if (!school.success) redirect('/auth/owner-invitation?error=invalid');
  const db = await createSupabaseServerClient();
  const { data: { user } } = await db.auth.getUser();
  if (!user?.email) redirect('/auth/login');
  const { data, error } = await db.rpc('saas_manage_owner_invitation', {
    p_action: 'accept', p_school_id: school.data, p_email: user.email,
    p_accepted_user_id: user.id,
  });
  if (error || data?.status !== 'accepted') {
    const reason = data?.status === 'expired' ? 'expired' : 'refused';
    redirect('/auth/owner-invitation?school_id=' + school.data + '&error=' + reason);
  }
  redirect('/school/dashboard');
}

export default async function OwnerInvitationPage({ searchParams }: {
  searchParams: Promise<{ school_id?: string; error?: string }>;
}) {
  const params = await searchParams;
  const school = z.string().uuid().safeParse(params.school_id);
  const db = await createSupabaseServerClient();
  const { data: { user } } = await db.auth.getUser();
  return (
    <main className="mx-auto max-w-lg p-6">
      <h1 className="text-2xl font-semibold">Invitation propriétaire</h1>
      {params.error && <p role="alert">{params.error === 'expired' ? 'Invitation expirée.' : 'Invitation non valide ou refusée.'}</p>}
      {!user ? <p>Connectez-vous avec votre adresse invitée, puis ouvrez à nouveau votre lien.</p> :
        school.success ? <form action={acceptInvitation} className="mt-6 space-y-4">
          <input type="hidden" name="school_id" value={school.data} />
          <p>{user.email}</p>
          <button className="rounded-lg bg-teal-700 px-4 py-2 text-white" type="submit">Accepter l’invitation</button>
        </form> : <p>Le lien d’invitation est incomplet.</p>}
      {!user && <a href="/auth/login" className="underline">Se connecter</a>}
    </main>
  );
}
