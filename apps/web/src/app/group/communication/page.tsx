import Link from 'next/link';
import { getGroupKpis, GROUP_DOMAIN_LINKS } from '../kpi';

export const dynamic = 'force-dynamic';

/** Chantier 1 (PR #23) : communication — établissements joignables via le groupe. */
export default async function GroupCommunicationPage() {
  const { groupName, rows, error } = await getGroupKpis();
  return (
    <div className="mx-auto max-w-6xl space-y-6 p-4 md:p-6">
      <header>
        <p className="text-sm font-semibold text-teal-700">Gouvernance de Groupe Scolaire</p>
        <h1 className="mt-1 text-2xl font-bold text-slate-900">Communication — vue groupe</h1>
        <p className="text-sm text-slate-500">Groupe : {groupName ?? 'aucun'} · les annonces et messages restent émis par chaque établissement</p>
        <nav className="mt-3 flex flex-wrap gap-2 text-sm">
          <Link href="/group" className="rounded-lg border bg-white px-3 py-1.5 hover:bg-slate-50">Tableau de bord groupe</Link>
          {GROUP_DOMAIN_LINKS.map((l) => <Link key={l.href} href={l.href} className="rounded-lg border bg-white px-3 py-1.5 hover:bg-slate-50">{l.label}</Link>)}
        </nav>
      </header>
      {error && <p role="alert" className="rounded-lg border border-amber-200 bg-amber-50 p-3 text-sm text-amber-900">Consolidation indisponible : les indicateurs ne sont pas certifiés.</p>}
      <section className="rounded-xl border bg-white p-5">
        <table className="w-full text-sm"><thead><tr className="text-left text-xs uppercase text-slate-500"><th className="py-2">Établissement</th><th>Statut</th><th>Élèves concernés</th></tr></thead>
        <tbody>{rows.length === 0 ? <tr><td colSpan={3} className="py-3 text-slate-500">Aucun établissement rattaché à ce groupe.</td></tr> : rows.map((r) => <tr key={r.schoolId} className="border-t"><td className="py-2 font-medium">{r.schoolName}</td><td>{r.schoolStatus}</td><td>{r.studentCount}</td></tr>)}</tbody></table>
      </section>
    </div>
  );
}
