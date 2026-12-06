import Link from 'next/link';
import { Users, ClipboardList, CalendarCheck, Wallet } from 'lucide-react';
import { requireSchoolContext } from '@/lib/school-context';
import { formatMoneyCents } from '@sms-pro/ui';

export const dynamic = 'force-dynamic';

export default async function SchoolDashboardPage({
  searchParams,
}: {
  searchParams: Promise<{ school?: string }>;
}) {
  const q = await searchParams;
  const { db, schools, school, activeYear, isPlatformAdmin, isOwner } = await requireSchoolContext(q.school, undefined, 'read');

  if (!school) {
    return (
      <div className="mx-auto max-w-4xl rounded-xl border border-[#DCE4ED] bg-white p-8 text-center">
        <h1 className="text-xl font-bold text-[#10243A]">Aucun établissement accessible</h1>
        <p className="mt-2 text-sm text-slate-500">Demandez une affectation ou créez un établissement depuis la console SaaS.</p>
      </div>
    );
  }

  const [
    { count: studentsCount, error: studentsError },
    { count: classesCount, error: classesError },
    { count: evalsCount, error: evalsError },
    { count: pendingJustifCount, error: justifError },
    { data: invoices, error: invoicesError },
    { data: auditLogs, error: auditError },
  ] = await Promise.all([
    db.from('students').select('*', { count: 'exact', head: true }).eq('school_id', school.id),
    db.from('classes').select('*', { count: 'exact', head: true }).eq('school_id', school.id),
    db.from('evaluations').select('*', { count: 'exact', head: true }).eq('school_id', school.id),
    db.from('attendance_justifications').select('*', { count: 'exact', head: true }).eq('school_id', school.id).eq('status', 'pending'),
    db.from('school_invoices').select('total_cents, paid_cents').eq('school_id', school.id),
    db.from('audit_logs').select('id, action_code, entity_type, created_at').eq('school_id', school.id).order('created_at', { ascending: false }).limit(5),
  ]);

  const totalCollectedCents = (invoices ?? []).reduce((acc, i) => acc + (i.paid_cents ?? 0), 0);
  const totalInvoicedCents = (invoices ?? []).reduce((acc, i) => acc + (i.total_cents ?? 0), 0);

  const kpis = [
    { icon: Users, label: 'Élèves inscrits', value: studentsError ? '—' : String(studentsCount ?? 0), badge: classesError ? 'Classes indisponibles' : `${classesCount ?? 0} classes` },
    { icon: ClipboardList, label: 'Évaluations', value: evalsError ? '—' : String(evalsCount ?? 0), badge: 'Barème C05' },
    { icon: CalendarCheck, label: 'Justificatifs en attente', value: justifError ? '—' : String(pendingJustifCount ?? 0), badge: 'Vie scolaire' },
    { icon: Wallet, label: 'Recouvrement scolaire', value: invoicesError ? '—' : formatMoneyCents(totalCollectedCents), badge: invoicesError ? 'Indisponible' : `sur ${formatMoneyCents(totalInvoicedCents)}` },
  ];

  return (
    <div className="mx-auto max-w-6xl space-y-6">
      <div className="premium-dashboard-banner flex flex-wrap items-center justify-between gap-5">
        <div>
          <h1 className="text-3xl font-semibold text-white">
            Tableau de bord · {school.commercial_name ?? school.name}
          </h1>
          <p className="mt-2 text-sm text-slate-200">
            Vue établissement · données accessibles selon vos droits.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          {activeYear && (
            <span className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-[#087F78] border border-emerald-200">
              Année : {activeYear.label ?? activeYear.name} ({activeYear.status})
            </span>
          )}
          {isPlatformAdmin && (
            <Link href="/platform" className="rounded-lg bg-[#10243A] px-3 py-1.5 text-xs font-semibold text-white">
              Console Super Admin
            </Link>
          )}
        </div>
      </div>

      <nav className="flex flex-wrap gap-2">
        {schools.map((s) => (
          <Link
            key={s.id}
            href={`?school=${s.id}`}
            className={`rounded-lg border px-3 py-1.5 text-xs font-semibold ${
              s.id === school.id ? 'border-[#087F78] bg-[#087F78] text-white' : 'border-[#DCE4ED] bg-white text-[#10243A]'
            }`}
          >
            {s.commercial_name ?? s.name}
          </Link>
        ))}
      </nav>

      {isOwner && !activeYear && <section className="rounded-2xl border border-teal-200 bg-white p-6 shadow-sm"><p className="text-xs font-semibold uppercase tracking-widest text-teal-700">Premiers pas</p><h2 className="mt-2 text-xl font-bold">Bienvenue dans votre établissement</h2><p className="mt-2 text-sm text-slate-600">Configurez votre année scolaire avant de créer les classes et les inscriptions.</p><div className="mt-5 grid gap-3 md:grid-cols-3">{[{title:'01 · Année scolaire',href:'/school/academics/years'},{title:'02 · Classes et groupes',href:'/school/academics/classes'},{title:'03 · Admissions',href:'/school/admissions'}].map(step=><Link key={step.href} href={`${step.href}?school=${school.id}`} className="rounded-xl border border-slate-200 p-4 font-semibold text-teal-800 hover:bg-teal-50">{step.title} →</Link>)}</div></section>}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {kpis.map((k) => (
          <div key={k.label} className="premium-kpi rounded-2xl border border-[#DCE4ED] bg-white p-5 shadow-sm">
            <div className="mb-4 inline-flex rounded-xl bg-teal-50 p-3 text-[#087F78]"><k.icon size={22}/></div><p className="text-sm font-medium text-slate-500">{k.label}</p>
            <div className="mt-2 flex flex-wrap items-baseline justify-between gap-2">
              <p className="text-2xl font-bold text-[#10243A]">{k.value}</p>
              <span className="rounded-full bg-[#F4F7FB] px-2 py-0.5 text-[11px] font-medium text-[#087F78]">{k.badge}</span>
            </div>
          </div>
        ))}
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        <div className="rounded-xl border border-[#DCE4ED] bg-white p-5 space-y-3">
          <h2 className="text-base font-semibold text-[#10243A]">Accès rapides</h2>
          <div className="grid gap-2 sm:grid-cols-2 text-sm">
            <Link href={`/school/academics/classes?school=${school.id}`} className="rounded-lg border border-[#DCE4ED] p-3 hover:bg-[#F4F7FB]">Classes &amp; Matières</Link>
            <Link href={`/school/admissions?school=${school.id}`} className="rounded-lg border border-[#DCE4ED] p-3 hover:bg-[#F4F7FB]">Admissions &amp; Inscriptions</Link>
            <Link href={`/school/attendance?school=${school.id}`} className="rounded-lg border border-[#DCE4ED] p-3 hover:bg-[#F4F7FB]">Présences &amp; Justificatifs</Link>
            <Link href={`/school/grades?school=${school.id}`} className="rounded-lg border border-[#DCE4ED] p-3 hover:bg-[#F4F7FB]">Notes &amp; Bulletins</Link>
            <Link href={`/school/finance/invoices?school=${school.id}`} className="rounded-lg border border-[#DCE4ED] p-3 hover:bg-[#F4F7FB]">Facturation Scolaire</Link>
            <Link href={`/school/massar?school=${school.id}`} className="rounded-lg border border-[#DCE4ED] p-3 hover:bg-[#F4F7FB]">Export Massar</Link>
          </div>
        </div>

        <div className="rounded-xl border border-[#DCE4ED] bg-white p-5 space-y-3">
          <h2 className="text-base font-semibold text-[#10243A]">Journal d&apos;audit récent</h2>
          <div className="space-y-2 text-xs">
            {(auditLogs ?? []).map((log) => (
              <div key={log.id} className="flex flex-wrap items-center justify-between gap-1 rounded-lg border border-[#DCE4ED] p-2.5">
                <span className="font-semibold text-[#10243A]">{log.action_code} ({log.entity_type})</span>
                <span className="text-slate-500">{new Date(log.created_at).toLocaleString('fr-FR')}</span>
              </div>
            ))}
            {auditError && <p role="status">Journal indisponible.</p>}
            {!auditError && (auditLogs ?? []).length === 0 && (
              <p className="text-slate-400">Aucun événement d&apos;audit enregistré pour cet établissement.</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
