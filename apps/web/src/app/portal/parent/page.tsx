import { Card, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { canStudentViewGrade, computeParentFinanceSummary } from '@sms-pro/domain';
import { formatMoneyCents } from '@sms-pro/ui';
import Link from 'next/link';
import { sendParentMessage, submitAbsenceJustification, submitAuthorizationRequest } from './actions';
import { ParentChildSwitcher, ParentPortalEmptyState, ParentUnauthorizedBanner } from './child-switcher';
import { getParentPortalContext } from './lib';

export const dynamic = 'force-dynamic';

const DAY_NAMES = ['Lundi', 'Mardi', 'Mercredi', 'Jeudi', 'Vendredi', 'Samedi', 'Dimanche'];

export default async function ParentPortalPage({
  searchParams,
}: {
  searchParams: Promise<{ student?: string; saved?: string; error?: string }>;
}) {
  const q = await searchParams;
  const ctx = await getParentPortalContext(q.student);

  if (!ctx.selectedChild) {
    return (
      <ParentPortalEmptyState
        title="Portail Parents & Familles (M14)"
        moduleBlocked={ctx.moduleBlocked}
        unauthorizedRequest={ctx.unauthorizedRequest}
      />
    );
  }

  const child = ctx.selectedChild;

  const { data: enrollment, error: enrollmentError } = await ctx.db
    .from('enrollments')
    .select('class_id, academic_year_id, classes(name)')
    .eq('school_id', child.school_id)
    .eq('student_id', child.id)
    .in('status', ['enrolled', 'active'])
    .order('created_at', { ascending: false })
    .limit(1)
    .maybeSingle();

  const activeClassId = enrollmentError ? child.class_id : (enrollment?.class_id ?? child.class_id);
  const classRaw = enrollmentError ? null : (enrollment?.classes as unknown as { name: string } | { name: string }[] | null);
  let activeClassName = Array.isArray(classRaw) ? classRaw[0]?.name : classRaw?.name;
  if (!activeClassName && activeClassId) {
    const { data: classRow, error: classError } = await ctx.db
      .from('classes')
      .select('name')
      .eq('id', activeClassId)
      .eq('school_id', child.school_id)
      .maybeSingle();
    if (!classError) activeClassName = classRow?.name;
  }

  const [
    { data: grades, error: gradesError },
    { data: homeworks, error: homeworksError },
    { data: timetable, error: timetableError },
    { data: attendance, error: attendanceError },
    { data: justifications, error: justificationsError },
    { data: invoices, error: invoicesError },
    { data: payments, error: paymentsError },
    { data: authorizations, error: authorizationsError },
    { data: messages, error: messagesError },
  ] = await Promise.all([
    ctx.db
      .from('grade_entries')
      .select('id, score, special_status, comment, evaluations!inner(title, max_score, term, status, subjects!evaluations_subject_id_fkey(name))')
      .eq('school_id', child.school_id)
      .eq('student_id', child.id)
      .in('evaluations.status', ['published', 'locked'])
      .limit(25),
    activeClassId
      ? ctx.db
          .from('homework_assignments')
          .select('id, title, instructions, due_at, subjects(name)')
          .eq('school_id', child.school_id)
          .eq('class_id', activeClassId)
          .eq('is_published', true)
          .order('due_at', { ascending: false })
          .limit(10)
      : Promise.resolve({ data: [], error: null }),
    activeClassId
      ? ctx.db
          .from('timetable_slots')
          .select('id, day_of_week, start_time, end_time, subjects(name), rooms(name)')
          .eq('school_id', child.school_id)
          .eq('class_id', activeClassId)
          .order('day_of_week', { ascending: true })
          .order('start_time', { ascending: true })
          .limit(30)
      : Promise.resolve({ data: [], error: null }),
    ctx.db
      .from('attendance_records')
      .select('id, attendance_date, status, late_minutes, note')
      .eq('school_id', child.school_id)
      .eq('student_id', child.id)
      .order('attendance_date', { ascending: false })
      .limit(15),
    ctx.db
      .from('attendance_justifications')
      .select('id, attendance_record_id, reason, attachment_path, status, created_at, attendance_records!inner(student_id,school_id)')
      .eq('attendance_records.student_id', child.id)
      .eq('attendance_records.school_id', child.school_id)
      .eq('school_id', child.school_id)
      .order('created_at', { ascending: false })
      .limit(15),
    ctx.db
      .from('school_invoices')
      .select('id, invoice_number, label, total_cents, credit_cents, paid_cents, due_date, status')
      .eq('school_id', child.school_id)
      .eq('student_id', child.id)
      .order('due_date', { ascending: false })
      .limit(20),
    ctx.db
      .from('school_payments')
      .select('id, invoice_id, amount_cents, method, reference, status, paid_at, school_invoices!inner(student_id,school_id)')
      .eq('school_invoices.student_id', child.id)
      .eq('school_invoices.school_id', child.school_id)
      .eq('school_id', child.school_id)
      .eq('status', 'recorded')
      .order('paid_at', { ascending: false })
      .limit(20),
    ctx.db
      .from('parent_authorizations')
      .select('id, authorization_type, title, details, status, created_at')
      .eq('school_id', child.school_id)
      .eq('student_id', child.id)
      .order('created_at', { ascending: false })
      .limit(10),
    ctx.db
      .from('messages')
      .select('id, subject, body, sender_user_id, created_at')
      .eq('school_id', child.school_id)
      .or(`sender_user_id.eq.${ctx.user.id},recipient_user_id.eq.${ctx.user.id}`)
      .order('created_at', { ascending: false })
      .limit(15),
  ]);

  const publishedGrades = (gradesError ? [] : (grades ?? [])).filter((g) => {
    const ev = Array.isArray(g.evaluations) ? g.evaluations[0] : g.evaluations;
    return canStudentViewGrade(ev?.status);
  });
  const publishedHomeworks = homeworksError ? [] : (homeworks ?? []);
  const publishedTimetable = timetableError ? [] : (timetable ?? []);
  const attendanceRows = attendanceError ? [] : (attendance ?? []);
  const justificationRows = justificationsError ? [] : (justifications ?? []);
  const invoiceRows = invoicesError ? [] : (invoices ?? []);
  const unpaidInvoices = invoiceRows.filter((inv) => {
    if (inv.status === 'cancelled' || inv.status === 'paid') return false;
    const net = Math.max(0, (inv.total_cents ?? 0) - (inv.credit_cents ?? 0));
    return net > (inv.paid_cents ?? 0);
  });

  const financeSummary = computeParentFinanceSummary(invoiceRows);
  const childPayments = paymentsError ? [] : (payments ?? []);
  const justifiableAttendance = attendanceRows.filter((a) => a.status === 'absent' || a.status === 'late');
  const authorizationRows = authorizationsError ? [] : (authorizations ?? []);
  const messageRows = messagesError ? [] : (messages ?? []);

  const signedUrls = new Map<string, string>();
  for (const j of justificationRows) {
    if (j.attachment_path) {
      const { data: signed } = await ctx.db.storage.from('school-documents').createSignedUrl(j.attachment_path, 300);
      if (signed?.signedUrl) signedUrls.set(j.id, signed.signedUrl);
    }
  }

  return (
    <main className="mx-auto max-w-6xl space-y-6 p-4 md:p-6">
      <header className="space-y-2">
        <p className="text-sm font-semibold text-[#087F78]">MadrassaOS · Portail Parents &amp; Familles (M14)</p>
        <h1 className="text-2xl font-bold text-slate-900">
          Suivi de {child.first_name} {child.last_name}
        </h1>
        <p className="text-sm text-slate-500">
          {child.school_name} {activeClassName ? `· Classe ${activeClassName}` : ''} · Étanchéité familiale stricte (`is_parent_of_student`)
        </p>
      </header>

      <ParentUnauthorizedBanner unauthorizedRequest={ctx.unauthorizedRequest} />
      {q.saved && <p role="status" className="rounded-lg bg-emerald-50 p-3 text-sm text-emerald-900">Opération enregistrée.</p>}
      {q.error && <p role="alert" className="rounded-lg bg-red-50 p-3 text-sm text-red-800">Erreur : {q.error}</p>}

      {/* Sélecteur multi-enfants & multi-écoles (ordre alphabétique) */}
      <nav aria-label="Services" className="flex flex-wrap gap-2 text-sm">
        <Link href={`/portal/parent/bulletins?student=${child.id}`} className="rounded-lg border bg-white px-3 py-2 hover:bg-slate-50">Bulletins</Link>
        <Link href={`/portal/parent/transport?student=${child.id}`} className="rounded-lg border bg-white px-3 py-2 hover:bg-slate-50">Transport scolaire</Link>
        <Link href={`/portal/parent/cantine?student=${child.id}`} className="rounded-lg border bg-white px-3 py-2 hover:bg-slate-50">Cantine</Link>
      </nav>

      <ParentChildSwitcher
        items={ctx.children}
        selectedId={child.id}
        hrefFor={(studentId) => `/portal/parent?student=${studentId}`}
      />

      {/* KPI Finance Parent (MAD) */}
      <section className="grid gap-4 sm:grid-cols-3">
        <Card>
          <CardHeader>
            <CardDescription>Net facturé (MAD)</CardDescription>
            <CardTitle>{formatMoneyCents(financeSummary.totalNetCents)}</CardTitle>
          </CardHeader>
        </Card>
        <Card>
          <CardHeader>
            <CardDescription>Total réglé</CardDescription>
            <CardTitle className="text-emerald-700">{formatMoneyCents(financeSummary.totalPaidCents)}</CardTitle>
          </CardHeader>
        </Card>
        <Card>
          <CardHeader>
            <CardDescription>Reste à payer</CardDescription>
            <CardTitle className={financeSummary.balanceCents === 0 ? 'text-emerald-700' : 'text-amber-700'}>
              {formatMoneyCents(financeSummary.balanceCents)}
            </CardTitle>
          </CardHeader>
        </Card>
      </section>

      {/* Pédagogie : Notes publiées, Devoirs, Emploi du temps */}
      <div className="grid gap-6 lg:grid-cols-2">
        <section className="space-y-2 rounded-xl border bg-white p-5">
          <h2 className="font-semibold text-slate-900">Résultats publiés ({publishedGrades.length})</h2>
          {publishedGrades.length === 0 && <p className="text-sm text-slate-400">Aucune note publiée.</p>}
          {publishedGrades.map((g) => {
            const ev = Array.isArray(g.evaluations) ? g.evaluations[0] : g.evaluations;
            const subjRaw = ev?.subjects as unknown as { name: string } | { name: string }[] | null;
            const subjName = Array.isArray(subjRaw) ? subjRaw[0]?.name : subjRaw?.name;
            return (
              <div key={g.id} className="flex justify-between border-b border-slate-100 py-2 text-sm">
                <div>
                  <span className="font-medium">{ev?.title ?? 'Évaluation'}</span>
                  {subjName && <span className="ms-2 text-xs text-slate-500">({subjName})</span>}
                </div>
                <span className="font-semibold text-[#087F78]">
                  {g.special_status === 'numeric' ? `${g.score}/${ev?.max_score ?? 20}` : g.special_status}
                </span>
              </div>
            );
          })}
        </section>

        <section className="space-y-2 rounded-xl border bg-white p-5">
          <h2 className="font-semibold text-slate-900">Devoirs publiés ({publishedHomeworks.length})</h2>
          {publishedHomeworks.length === 0 && <p className="text-sm text-slate-400">Aucun devoir en cours.</p>}
          {publishedHomeworks.map((h) => {
            const subjRaw = h.subjects as unknown as { name: string } | { name: string }[] | null;
            const subjName = Array.isArray(subjRaw) ? subjRaw[0]?.name : subjRaw?.name;
            return (
              <div key={h.id} className="border-b border-slate-100 py-2 text-sm">
                <p className="font-medium">
                  {h.title} {subjName ? <span className="text-xs text-slate-500">· {subjName}</span> : null}
                </p>
                <p className="text-xs text-slate-500">{h.instructions}</p>
                <p className="text-[11px] text-slate-400">Échéance : {h.due_at ? new Date(h.due_at).toLocaleDateString('fr-FR') : '—'}</p>
              </div>
            );
          })}
        </section>
      </div>

      {/* Emploi du temps & Assiduité + Justificatif */}
      <div className="grid gap-6 lg:grid-cols-2">
        <section className="space-y-2 rounded-xl border bg-white p-5">
          <h2 className="font-semibold text-slate-900">Emploi du temps ({publishedTimetable.length})</h2>
          {publishedTimetable.length === 0 && <p className="text-sm text-slate-400">Aucun créneau publié.</p>}
          {publishedTimetable.map((s) => {
            const subj = Array.isArray(s.subjects) ? s.subjects[0] : s.subjects;
            const room = Array.isArray(s.rooms) ? s.rooms[0] : s.rooms;
            return (
              <div key={s.id} className="flex justify-between border-b border-slate-100 py-1.5 text-sm">
                <span>
                  <strong>{DAY_NAMES[(s.day_of_week ?? 1) - 1] ?? `Jour ${s.day_of_week}`}</strong> {s.start_time} → {s.end_time}
                </span>
                <span className="text-xs text-slate-600">
                  {(subj as { name?: string } | null)?.name ?? 'Matière'}
                  {(room as { name?: string } | null)?.name ? ` · Salle ${(room as { name?: string }).name}` : ''}
                </span>
              </div>
            );
          })}
        </section>

        <section className="space-y-3 rounded-xl border bg-white p-5">
          <h2 className="font-semibold text-slate-900">Assiduité &amp; Justificatifs</h2>
          {attendanceRows.length === 0 && <p className="text-sm text-slate-400">Aucun relevé.</p>}
          {attendanceRows.slice(0, 8).map((a) => (
            <div key={a.id} className="flex justify-between border-b border-slate-100 py-1 text-sm">
              <span>{a.attendance_date}</span>
              <span className="font-medium">
                {a.status} {a.status === 'late' && a.late_minutes > 0 ? `(${a.late_minutes} min)` : ''}
              </span>
            </div>
          ))}

          {justifiableAttendance.length > 0 && (
            <form action={submitAbsenceJustification} className="space-y-2 border-t pt-3 text-xs">
              <p className="font-semibold text-slate-800">Déposer un justificatif (PDF/Image, max 5 Mo)</p>
              <input type="hidden" name="school_id" value={child.school_id} />
              <input type="hidden" name="student_id" value={child.id} />
              <select name="attendance_record_id" required className="w-full rounded border px-2 py-1.5">
                <option value="">Choisir l&apos;absence / retard…</option>
                {justifiableAttendance.map((a) => (
                  <option key={a.id} value={a.id}>
                    {a.attendance_date} ({a.status})
                  </option>
                ))}
              </select>
              <input name="reason" required minLength={3} placeholder="Motif (ex: Certificat médical)" className="w-full rounded border px-2 py-1.5" />
              <input type="file" name="attachment" accept=".pdf,image/jpeg,image/png,image/webp" className="w-full text-xs" />
              <button type="submit" className="rounded bg-[#087F78] px-3 py-1.5 font-semibold text-white">
                Soumettre le justificatif
              </button>
            </form>
          )}

          {justificationRows.length > 0 && (
            <div className="space-y-1 border-t pt-2 text-xs">
              {justificationRows.map((j) => (
                <div key={j.id} className="flex items-center justify-between gap-2">
                  <span>{j.reason} ({j.status})</span>
                  {signedUrls.get(j.id) && (
                    <a href={signedUrls.get(j.id)} target="_blank" rel="noreferrer" className="text-teal-700 underline">
                      Pièce jointe
                    </a>
                  )}
                </div>
              ))}
            </div>
          )}
        </section>
      </div>

      {/* Finance détaillée (Factures & Reçus) */}
      <section className="grid gap-6 lg:grid-cols-2">
        <div className="space-y-2 rounded-xl border bg-white p-5">
          <h2 className="font-semibold text-slate-900">Factures ({invoiceRows.length})</h2>
          {invoiceRows.length === 0 && <p className="text-sm text-slate-400">Aucune facture.</p>}
          {unpaidInvoices.length > 0 && (
            <p className="text-xs text-amber-800">{unpaidInvoices.length} facture(s) impayée(s).</p>
          )}
          {invoiceRows.map((inv) => {
            const net = Math.max(0, (inv.total_cents ?? 0) - (inv.credit_cents ?? 0));
            return (
              <div key={inv.id} className="flex justify-between border-b border-slate-100 py-2 text-sm">
                <div>
                  <p className="font-medium">{inv.invoice_number} {inv.label ? `· ${inv.label}` : ''}</p>
                  <p className="text-xs text-slate-500">Échéance {inv.due_date} · {inv.status}</p>
                </div>
                <div className="text-end">
                  <p className="font-semibold">{formatMoneyCents(net)}</p>
                  <p className="text-xs text-emerald-700">Payé {formatMoneyCents(inv.paid_cents ?? 0)}</p>
                </div>
              </div>
            );
          })}
        </div>

        <div className="space-y-2 rounded-xl border bg-white p-5">
          <h2 className="font-semibold text-slate-900">Paiements &amp; Reçus ({childPayments.length})</h2>
          {childPayments.length === 0 && <p className="text-sm text-slate-400">Aucun paiement enregistré.</p>}
          {childPayments.map((p) => (
            <div key={p.id} className="flex justify-between border-b border-slate-100 py-2 text-sm">
              <div>
                <p className="font-medium">{formatMoneyCents(p.amount_cents)} · {p.method}</p>
                <p className="text-xs text-slate-500">{p.reference ? `Réf. ${p.reference}` : 'Reçu enregistré'}</p>
              </div>
              <span className="text-xs text-slate-400">{p.paid_at ? new Date(p.paid_at).toLocaleDateString('fr-FR') : ''}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Autorisations & Messagerie parent-école */}
      <div className="grid gap-6 lg:grid-cols-2">
        <section className="space-y-3 rounded-xl border bg-white p-5">
          <h2 className="font-semibold text-slate-900">Autorisations parentales ({authorizationRows.length})</h2>
          <form action={submitAuthorizationRequest} className="grid gap-2 text-xs">
            <input type="hidden" name="school_id" value={child.school_id} />
            <input type="hidden" name="student_id" value={child.id} />
            <select name="authorization_type" className="rounded border px-2 py-1.5">
              <option value="exit">Autorisation de sortie</option>
              <option value="pickup">Personne autorisée à récupérer l&apos;enfant</option>
              <option value="trip">Sortie scolaire</option>
              <option value="medical">Autorisation médicale</option>
              <option value="other">Autre</option>
            </select>
            <input name="title" required minLength={2} placeholder="Objet" className="rounded border px-2 py-1.5" />
            <textarea name="details" required minLength={3} rows={2} placeholder="Détails…" className="rounded border px-2 py-1.5" />
            <button className="rounded bg-slate-800 px-3 py-1.5 font-semibold text-white">Soumettre l&apos;autorisation</button>
          </form>
          {authorizationRows.map((a) => (
            <div key={a.id} className="flex justify-between border-t pt-2 text-xs">
              <span>{a.title}</span>
              <span className="rounded bg-slate-100 px-2 py-0.5">{a.status}</span>
            </div>
          ))}
        </section>

        <section className="space-y-3 rounded-xl border bg-white p-5">
          <h2 className="font-semibold text-slate-900">Messagerie avec l&apos;établissement</h2>
          <form action={sendParentMessage} className="grid gap-2 text-xs">
            <input type="hidden" name="school_id" value={child.school_id} />
            <input type="hidden" name="student_id" value={child.id} />
            <input name="subject" required minLength={2} placeholder="Objet" className="rounded border px-2 py-1.5" />
            <textarea name="body" required minLength={2} rows={2} placeholder="Votre message à l’école…" className="rounded border px-2 py-1.5" />
            <button className="rounded bg-[#087F78] px-3 py-1.5 font-semibold text-white">Envoyer</button>
          </form>
          <div className="divide-y pt-2">
            {messageRows.length === 0 && <p className="text-xs text-slate-400">Aucun message.</p>}
            {messageRows.map((m) => (
              <div key={m.id} className="py-2 text-xs">
                <p className="font-semibold text-slate-800">{m.subject}</p>
                <p className="text-slate-600">{m.body}</p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}
