import Link from 'next/link';
import { RoleWorkspace } from '@/components/role-workspace';
import { dashboardRole, availableDashboardRoles, ROLE_WORKSPACES } from '@/lib/role-workspaces';
import { FEATURE_CATALOG } from '@sms-pro/types';
import { getEffectivePermissionsForUser, hasEffectivePermission } from '@/lib/rbac';
import { Users, ClipboardList, CalendarCheck, Wallet } from 'lucide-react';
import { requireSchoolContext } from '@/lib/school-context';
import { formatMoneyCents } from '@sms-pro/ui';
import { submitOpening, confirmOpening, enableFamiliesOpening } from '@/app/school/opening-actions';
import { KpiCard } from '@sms-pro/ui';

export const dynamic = 'force-dynamic';

export default async function SchoolDashboardPage({
  searchParams,
}: {
  searchParams: Promise<{ school?: string; year?: string; workspace?: string; saved?: string; error?: string }>;
}) {
  const q = await searchParams;
  const { db, user, schools, school, activeYear, isPlatformAdmin, isOwner } = await requireSchoolContext(q.school, q.year, 'read');

  if (!school) {
    return (
      <div className="mx-auto max-w-4xl rounded-xl border border-[#DCE4ED] bg-white p-8 text-center">
        <h1 className="text-xl font-bold text-[#10243A]">Aucun établissement accessible</h1>
        <p className="mt-2 text-sm text-slate-500">Demandez une affectation ou créez un établissement depuis la console SaaS.</p>
      </div>
    );
  }

  const effective=await getEffectivePermissionsForUser(db,school.id,user.id,isPlatformAdmin,isOwner);
  const allowed=(p:string)=>hasEffectivePermission(effective,p);
  const year=activeYear?.id;
  const unavailable={count:null,error:true};
  const [students,classes,evals,justif,audit,openingReqRes,openingVerRes]=await Promise.all([
    year&&allowed('students.read')?db.from('enrollments').select('id',{count:'exact',head:true}).eq('school_id',school.id).eq('academic_year_id',year).eq('status','enrolled'):unavailable,
    year&&allowed('academics.read')?db.from('classes').select('id',{count:'exact',head:true}).eq('school_id',school.id).eq('academic_year_id',year):unavailable,
    year&&allowed('academics.read')?db.from('evaluations').select('id',{count:'exact',head:true}).eq('school_id',school.id).eq('academic_year_id',year):unavailable,
    allowed('attendance.read')?db.from('attendance_justifications').select('id',{count:'exact',head:true}).eq('school_id',school.id).eq('status','pending'):unavailable,
    allowed('governance.read')?db.from('audit_logs').select('id,action_code,entity_type,created_at').eq('school_id',school.id).order('created_at',{ascending:false}).limit(5):{data:null,error:true},
    db.from('school_opening_requests').select('*').eq('school_id',school.id).maybeSingle(),
    db.from('school_opening_versions').select('*').eq('school_id',school.id).order('version',{ascending:false}).limit(1).maybeSingle(),
  ]);
  const openingReq = openingReqRes.data as any;
  const openingVersion = openingVerRes.data as any;
  const canSubmitOpening = isOwner || effective.roleCodes.includes('director');
  let totalCollectedCents=0,totalInvoicedCents=0,financeError=!year||!allowed('finance.read');
  if(year&&!financeError){
    for(let offset=0;;offset+=200){
      const r=await db.from('school_invoices').select('total_cents,paid_cents,credit_cents,status').eq('school_id',school.id).eq('academic_year_id',year).order('id').range(offset,offset+199);
      if(r.error){financeError=true;break;}
      for(const i of r.data??[]){if(i.status==='cancelled')continue;totalCollectedCents+=i.paid_cents??0;totalInvoicedCents+=Math.max(0,(i.total_cents??0)-(i.credit_cents??0));}
      if((r.data??[]).length<200)break;
    }
  }
  const {data:auditLogs,error:auditError}=audit;

  const cnt = (r: { count: number | null; error: unknown }) => r.error ? '—' : String(r.count ?? 0);
  // SF003 : indicateurs métier du rôle principal (contenu réel, filtré par permissions effectives)
  const primaryRole = effective.roleCodes.find((c) => !['super_admin', 'owner'].includes(c)) ?? (effective.isPrivileged ? 'director' : 'staff');
  const todayIso = new Intl.DateTimeFormat('sv-SE', { timeZone: 'Africa/Casablanca', year: 'numeric', month: '2-digit', day: '2-digit' }).format(new Date());
  const roleQueries: Record<string, { label: string; value: string; href: string }[]> = {};
  const rolePanel: { title: string; items: { label: string; value: string; href: string }[] } = { title: '', items: [] };
  if (primaryRole === 'finance') {
    const overdue = allowed('finance.read') && year ? await db.from('school_invoices').select('id', { count: 'exact', head: true }).eq('school_id', school.id).eq('academic_year_id', year).in('status', ['issued', 'partial', 'overdue']).lt('due_date', todayIso) : unavailable;
    rolePanel.title = 'Espace Finance';
    rolePanel.items = [
      { label: 'Factures échues impayées', value: cnt(overdue), href: `/school/finance/invoices?school=${school.id}` },
      { label: 'Recouvrement', value: financeError ? '—' : formatMoneyCents(totalCollectedCents), href: `/school/finance/payments?school=${school.id}` },
    ];
  } else if (primaryRole === 'pedagogic_director') {
    const drafts = allowed('academics.read') && year ? await db.from('evaluations').select('id', { count: 'exact', head: true }).eq('school_id', school.id).eq('academic_year_id', year).eq('status', 'draft') : unavailable;
    const absences = allowed('attendance.read') ? await db.from('attendance_records').select('id', { count: 'exact', head: true }).eq('school_id', school.id).eq('attendance_date', todayIso).eq('status', 'absent') : unavailable;
    rolePanel.title = 'Espace Pédagogique';
    rolePanel.items = [
      { label: 'Évaluations en brouillon', value: cnt(drafts), href: `/school/academics/evaluations?school=${school.id}` },
      { label: 'Absences du jour', value: cnt(absences), href: `/school/attendance?school=${school.id}` },
    ];
  } else if (primaryRole === 'secretary' || primaryRole === 'admissions') {
    const pendingAdm = allowed('admissions.read') && year ? await db.from('admissions').select('id', { count: 'exact', head: true }).eq('school_id', school.id).eq('target_academic_year_id', year).eq('stage', 'submitted') : unavailable;
    rolePanel.title = 'Espace Admissions & Secrétariat';
    rolePanel.items = [
      { label: 'Candidatures à examiner', value: cnt(pendingAdm), href: `/school/admissions?school=${school.id}` },
      { label: 'Justificatifs en attente', value: cnt(justif), href: `/school/attendance?school=${school.id}` },
    ];
  } else if (primaryRole === 'hr') {
    const pendingLeaves = allowed('hr.read') ? await db.from('hr_leaves').select('id', { count: 'exact', head: true }).eq('school_id', school.id).eq('status', 'pending') : unavailable;
    rolePanel.title = 'Espace Ressources Humaines';
    rolePanel.items = [{ label: 'Congés en attente', value: cnt(pendingLeaves), href: `/school/hr?school=${school.id}` }];
  } else if (primaryRole === 'surveillant' || primaryRole === 'surveillant_general') {
    const absences = allowed('attendance.read') ? await db.from('attendance_records').select('id', { count: 'exact', head: true }).eq('school_id', school.id).eq('attendance_date', todayIso).in('status', ['absent', 'late']) : unavailable;
    rolePanel.title = 'Espace Surveillance';
    rolePanel.items = [
      { label: 'Absences/retards du jour', value: cnt(absences), href: `/school/attendance?school=${school.id}` },
      { label: 'Justificatifs en attente', value: cnt(justif), href: `/school/attendance?school=${school.id}` },
    ];
  } else if (primaryRole === 'librarian') {
    const activeLoans = allowed('library.read') ? await db.from('library_loans').select('id', { count: 'exact', head: true }).eq('school_id', school.id).is('returned_at', null) : unavailable;
    rolePanel.title = 'Espace Bibliothèque';
    rolePanel.items = [{ label: 'Emprunts en cours', value: cnt(activeLoans), href: `/school/logistics/library?school=${school.id}` }];
  } else if (primaryRole === 'transport_manager') {
    const enrollments = allowed('transport.read') ? await db.from('transport_enrollments').select('id', { count: 'exact', head: true }).eq('school_id', school.id).eq('active', true) : unavailable;
    rolePanel.title = 'Espace Transport';
    rolePanel.items = [{ label: 'Élèves transportés (actifs)', value: cnt(enrollments), href: `/school/logistics/transport?school=${school.id}` }];
  } else if (primaryRole === 'canteen_manager') {
    const todayReservations = allowed('canteen.read') ? await db.from('canteen_reservations').select('id', { count: 'exact', head: true }).eq('school_id', school.id).eq('service_date', todayIso) : unavailable;
    rolePanel.title = 'Espace Cantine';
    rolePanel.items = [{ label: 'Réservations du jour', value: cnt(todayReservations), href: `/school/logistics/canteen?school=${school.id}` }];
  } else if (primaryRole === 'nurse') {
    const visitsToday = allowed('health.read') ? await db.from('logistics_infirmary').select('id', { count: 'exact', head: true }).eq('school_id', school.id).eq('visit_date', todayIso) : unavailable;
    rolePanel.title = 'Espace Santé scolaire';
    rolePanel.items = [{ label: 'Passages du jour', value: cnt(visitsToday), href: `/school/logistics/infirmary?school=${school.id}` }];
  } else if (primaryRole === 'communication') {
    const unread = allowed('communication.read') ? await db.from('messages').select('id', { count: 'exact', head: true }).eq('school_id', school.id).eq('recipient_user_id', user.id).is('read_at', null) : unavailable;
    rolePanel.title = 'Espace Communication';
    rolePanel.items = [{ label: 'Messages non lus', value: cnt(unread), href: `/school/communication/messages?school=${school.id}` }];
  }
  void roleQueries;
  const referenceRole=dashboardRole(effective.roleCodes,q.workspace);
  const availableWorkspaces=availableDashboardRoles(effective.roleCodes);
  const {data: disabledFeatures,error: disabledError}=await db.from('school_feature_settings').select('feature_id').eq('school_id',school.id).eq('enabled',false);
  const disabledIds=new Set((disabledFeatures??[]).map(f=>f.feature_id));
  const disabledRoutes=FEATURE_CATALOG.filter(f=>disabledIds.has(f.id)&&f.route).map(f=>f.route as string);
  const absenceToday=referenceRole==='surveillance'&&allowed('attendance.read')&&year?await db.from('attendance_records').select('id',{count:'exact',head:true}).eq('school_id',school.id).eq('academic_year_id',year).eq('attendance_date',todayIso).eq('status','absent'):unavailable;
  const lateToday=referenceRole==='surveillance'&&allowed('attendance.read')&&year?await db.from('attendance_records').select('id',{count:'exact',head:true}).eq('school_id',school.id).eq('academic_year_id',year).eq('attendance_date',todayIso).eq('status','late'):unavailable;
  const referenceOverdue=referenceRole==='finance'&&allowed('finance.read')&&year?await db.from('school_invoices').select('id',{count:'exact',head:true}).eq('school_id',school.id).eq('academic_year_id',year).in('status',['issued','partial','overdue']).lt('due_date',todayIso):unavailable;
  const referenceMetrics=referenceRole==='finance'?[
    {label:'Encaissements',value:financeError?'—':formatMoneyCents(totalCollectedCents),permission:'finance.read',href:'/school/finance/payments'},
    {label:'Reste à recouvrer',value:financeError?'—':formatMoneyCents(Math.max(0,totalInvoicedCents-totalCollectedCents)),permission:'finance.read',href:'/school/finance/invoices'},
    {label:'Factures échues impayées',value:cnt(referenceOverdue),permission:'finance.read',href:'/school/finance/invoices'},
  ]:referenceRole==='surveillance'?[
    {label:'Absences du jour (enregistrements)',value:cnt(absenceToday),permission:'attendance.read',href:'/school/attendance'},
    {label:'Retards du jour (enregistrements)',value:cnt(lateToday),permission:'attendance.read',href:'/school/attendance'},
    {label:'Justificatifs en attente',value:cnt(justif),permission:'attendance.read',href:'/school/attendance'},
  ]:[
    {label:'Élèves inscrits',value:cnt(students),permission:'students.read',href:'/school/students'},
    {label:'Classes',value:cnt(classes),permission:'academics.read',href:'/school/academics/classes'},
    {label:'Justificatifs en attente',value:cnt(justif),permission:'attendance.read',href:'/school/attendance'},
    {label:'Recouvrement',value:financeError?'—':formatMoneyCents(totalCollectedCents),permission:'finance.read',href:'/school/finance/payments'},
  ];
  const count=(r:{count:number|null;error:unknown})=>r.error?'—':String(r.count??0);
  const kpis=[
    {icon:Users,label:'Élèves inscrits',value:count(students),badge:classes.error?'Classes indisponibles':count(classes)+' classes'},
    {icon:ClipboardList,label:'Évaluations',value:count(evals),badge:'Année sélectionnée'},
    {icon:CalendarCheck,label:'Justificatifs en attente',value:count(justif),badge:'Toutes années'},
    {icon:Wallet,label:'Recouvrement scolaire',value:financeError?'—':formatMoneyCents(totalCollectedCents),badge:financeError?'Indisponible':'sur '+formatMoneyCents(totalInvoicedCents)},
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

      <nav aria-label="Mes demandes" className="flex flex-wrap gap-4 text-teal-800 underline">
        {school.enabled_modules?.includes("M12") && <Link href={"/school/hr/leaves/personal?school="+school.id}>Mes congés</Link>}
        {school.enabled_modules?.includes("M05") && <Link href={"/school/finance/expenses/personal?school="+school.id}>Mes dépenses</Link>}
      </nav>
      {isOwner && !activeYear && <section className="rounded-2xl border border-teal-200 bg-white p-6 shadow-sm"><p className="text-xs font-semibold uppercase tracking-widest text-teal-700">Premiers pas</p><h2 className="mt-2 text-xl font-bold">Bienvenue dans votre établissement</h2><p className="mt-2 text-sm text-slate-600">Configurez votre année scolaire avant de créer les classes et les inscriptions.</p><div className="mt-5 grid gap-3 md:grid-cols-3">{[{title:'01 · Année scolaire',href:'/school/academics/years'},{title:'02 · Classes et groupes',href:'/school/academics/classes'},{title:'03 · Admissions',href:'/school/admissions'}].map(step=><Link key={step.href} href={`${step.href}?school=${school.id}`} className="rounded-xl border border-slate-200 p-4 font-semibold text-teal-800 hover:bg-teal-50">{step.title} →</Link>)}</div></section>}
      {availableWorkspaces.length > 1 && <nav aria-label="Espaces métier disponibles" className="flex flex-wrap gap-2">{availableWorkspaces.map(role => <Link key={role} aria-current={referenceRole===role?'page':undefined} href={'?'+new URLSearchParams({school:school.id,...(year?{year}:{}),workspace:role}).toString()} className={referenceRole===role?'rounded-lg bg-[#087F78] px-3 py-2 text-white':'rounded-lg border bg-white px-3 py-2'}>{ROLE_WORKSPACES[role].title}</Link>)}</nav>}
      {referenceRole ? (disabledError ? <p role="alert">Configuration des fonctionnalités indisponible.</p> : <RoleWorkspace role={referenceRole} schoolId={school.id} yearId={year} permissions={[...effective.permissions].filter(p=>allowed(p))} disabledRoutes={disabledRoutes} metrics={referenceMetrics}/>) : <>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {kpis.map((k) => (
          <KpiCard
            key={k.label}
            icon={k.icon}
            label={k.label}
            value={k.value}
            badge={k.badge}
          />
        ))}
      </div>

      {rolePanel.items.length > 0 && (
        <section className="rounded-xl border border-[#DCE4ED] bg-white p-5 space-y-3" aria-label={rolePanel.title}>
          <h2 className="text-base font-semibold text-[#10243A]">{rolePanel.title}</h2>
          <div className="grid gap-2 sm:grid-cols-2 text-sm">
            {rolePanel.items.map((item) => (
              <Link key={item.label} href={item.href} className="flex items-center justify-between rounded-lg border border-[#DCE4ED] p-3 hover:bg-[#F4F7FB]">
                <span>{item.label}</span><strong>{item.value}</strong>
              </Link>
            ))}
          </div>
        </section>
      )}

      {q.saved && <p role="status" className="rounded-lg border border-emerald-200 bg-emerald-50 p-3 text-sm font-medium text-emerald-900">Opération enregistrée ({q.saved}).</p>}
      {q.error && <p role="alert" className="rounded-lg border border-red-200 bg-red-50 p-3 text-sm font-medium text-red-800">Erreur : {q.error}</p>}

      {(school.opening_review_required || openingReq) && (
        <section className="rounded-xl border border-[#DCE4ED] bg-white p-5 space-y-3" aria-label="Ouverture de l'établissement">
          <h2 className="text-base font-semibold text-[#10243A]">Ouverture de l&apos;établissement</h2>
          {!openingReq && (
            <div className="space-y-2">
              <p className="text-sm text-slate-600">Aucune demande soumise. Préparez l&apos;école (année, classes, tarifs) puis soumettez la demande — l&apos;examen Super Admin suit.</p>
              {canSubmitOpening && school.status === 'draft' && (
                <form action={submitOpening}>
                  <input type="hidden" name="school_id" value={school.id} />
                  <button type="submit" className="rounded bg-[#087F78] px-3 py-2 text-sm font-semibold text-white">Soumettre la demande d&apos;ouverture</button>
                </form>
              )}
            </div>
          )}
          {openingReq && (
            <div className="space-y-2 text-sm text-slate-600">
              <p>Demande V{openingReq.version} · Statut : <strong>{openingReq.status}</strong> · Accès familles : <strong>{openingReq.families_open ? 'ouverts' : 'fermés'}</strong></p>
              {openingReq.status === 'needs_more_info' && openingVersion?.complement && (
                <p>Complément demandé ({openingVersion.complement.category}) : {openingVersion.complement.item} — {openingVersion.complement.correction}</p>
              )}
              {openingReq.status === 'needs_more_info' && canSubmitOpening && (
                <form action={submitOpening}>
                  <input type="hidden" name="school_id" value={school.id} />
                  <button type="submit" className="rounded bg-[#087F78] px-3 py-2 text-sm font-semibold text-white">Soumettre une nouvelle version</button>
                </form>
              )}
              {openingReq.status === 'under_review' && isOwner && !openingVersion?.confirmed_by && (
                <form action={confirmOpening}>
                  <input type="hidden" name="school_id" value={school.id} />
                  <input type="hidden" name="version" value={openingReq.version} />
                  <button type="submit" className="rounded bg-[#10243A] px-3 py-2 text-sm font-semibold text-white">Confirmer la demande</button>
                </form>
              )}
              {openingReq.status === 'approved' && !openingReq.families_open && isOwner && (
                <form action={enableFamiliesOpening}>
                  <input type="hidden" name="school_id" value={school.id} />
                  <button type="submit" className="rounded bg-[#087F78] px-3 py-2 text-sm font-semibold text-white">Ouvrir les accès familles</button>
                </form>
              )}
              {openingReq.status === 'approved' && openingReq.families_open && (
                <p className="text-emerald-800">Établissement ouvert — accès familles actifs.</p>
              )}
            </div>
          )}
        </section>
      )}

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
      </>}
    </div>
  );
}



