import Link from 'next/link';
import { redirect } from 'next/navigation';
import { revalidatePath } from 'next/cache';
import { requireSchoolContext } from '@/lib/school-context';
import { validateLeaveDates } from '@sms-pro/domain';

const path = '/school/hr/leaves/personal';
async function submit(form: FormData) {
  'use server';
  const school = String(form.get('school'));
  const ctx = await requireSchoolContext(school, undefined, 'mutation');
  if (ctx.school?.id !== school) throw new Error('Établissement inaccessible');
  const start = String(form.get('start'));
  const end = String(form.get('end'));
  const reason = String(form.get('reason') ?? '').trim();
  const url = path + '?school=' + encodeURIComponent(school);
  if (!validateLeaveDates(start, end).valid || reason.length < 2 || reason.length > 500)
    redirect(url + '&result=invalid');
  const { error } = await ctx.db.rpc('sms_request_leave', {
    p_school: school, p_start: start, p_end: end, p_reason: reason,
  });
  revalidatePath(path);
  revalidatePath('/school/hr');
  redirect(url + '&result=' + (!error ? 'saved' : error.code === '23P01' ? 'overlap' : 'failed'));
}

export default async function MyLeaves({searchParams}: {
  searchParams: Promise<{school?: string; result?: string}>
}) {
  const q = await searchParams;
  const {school, db} = await requireSchoolContext(q.school, undefined, 'read');
  if (!school?.enabled_modules?.includes('M12')) return <p>Congés indisponibles.</p>;
  const {data, error} = await db.rpc('sms_my_leaves', {p_school: school.id});
  const rows = (data ?? []) as {id:string; starts_on:string; ends_on:string; status:string}[];
  return <main className="mx-auto max-w-2xl space-y-5 p-5 text-[#10243a]">
    <Link href={'/school/dashboard?school='+school.id}>← Tableau de bord</Link>
    <h1 className="text-2xl font-bold">Mes congés</h1>
    {q.result && <p role="status">{q.result==='saved' ? 'Demande enregistrée.' :
      q.result==='overlap' ? 'Ces dates chevauchent une demande existante.' :
      'Enregistrement impossible. Vérifiez vos dates et votre rattachement salarié.'}</p>}
    <form action={submit} className="grid gap-4 rounded-xl border bg-white p-5">
      <input type="hidden" name="school" value={school.id}/>
      <label>Début<input className="block w-full rounded border p-2" type="date" name="start" required/></label>
      <label>Fin<input className="block w-full rounded border p-2" type="date" name="end" required/></label>
      <label>Motif<textarea className="block w-full rounded border p-2" name="reason" required minLength={2} maxLength={500}/></label>
      <button className="rounded-lg bg-[#087f78] p-3 text-white">Envoyer la demande</button>
    </form>
    <h2 className="font-semibold">Historique</h2>
    {error ? <p role="alert">Historique indisponible.</p> : !rows.length ? <p>Aucune demande.</p> :
      rows.map(l=><p key={l.id}>{l.starts_on} → {l.ends_on} · {l.status==='approved'?'Acceptée':l.status==='rejected'?'Refusée':'En attente'}</p>)}
  </main>;
}



