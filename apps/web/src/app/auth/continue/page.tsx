import { redirect } from 'next/navigation';
import { getSessionView } from '@/lib/session-view';
export default async function ContinuePage() {
  const session = await getSessionView();
  if (!session) redirect('/auth/login');
  if (session.code==='platform') redirect('/platform');
  if (['teacher','parent','student'].includes(session.code)) redirect('/portal/'+session.code);
  redirect('/school/dashboard');
}
