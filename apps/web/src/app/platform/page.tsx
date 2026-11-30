import { createSupabaseServerClient } from '@/lib/supabase/server';
import { redirect } from 'next/navigation';
import { PLATFORM_SWITCHES } from '@sms-pro/types';
import { formatMoneyCents } from '@sms-pro/ui';
import {
  createPlatformSchool,
  togglePlatformSchoolStatus,
  updateSchoolEnabledModules,
  createSaasSubscription,
  recordSaasPayment,
  updateProspectStage,
} from './actions';

export const dynamic = 'force-dynamic';

export default async function PlatformPage({
  searchParams,
}: {
  searchParams: Promise<{ saved?: string; error?: string }>;
}) {
  const q = await searchParams;
  const db = await createSupabaseServerClient();
  const { data: { user } } = await db.auth.getUser();
  if (!user) redirect('/auth/login');
  const admin = await db.rpc('is_platform_admin');
  if (admin.error || admin.data !== true) redirect('/school/dashboard');

  const [{ data: schools }, { data: plans }, { data: subscriptions }, { data: invoices }, { data: prospects }, { data: tickets }] =
    await Promise.all([
      db.from('schools').select('id, name, commercial_name, code, city, status, is_active, enabled_modules, created_at').order('created_at', { ascending: false }),
      db.from('saas_plans').select('id, code, name, price_cents, is_trial_plan').order('price_cents'),
      db.from('saas_subscriptions').select('id, school_id, plan_id, status, starts_on, ends_on').order('created_at', { ascending: false }),
      db.from('saas_invoices').select('id, school_id, invoice_number, amount_cents, paid_cents, status, period_start, period_end').order('created_at', { ascending: false }),
      db.from('saas_prospects').select('id, school_name, contact_name, contact_email, city, stage, created_at').order('created_at', { ascending: false }),
      db.from('saas_support_tickets').select('id, subject, priority, status, created_at').order('created_at', { ascending: false }),
    ]);

  const activeSchools = (schools ?? []).filter((s) => s.status === 'active' || s.is_active).length;
  const trialSubs = (subscriptions ?? []).filter((s) => s.status === 'trial').length;
  const totalSaasPaidCents = (invoices ?? []).reduce((sum, inv) => sum + (inv.paid_cents ?? 0), 0);
  const openTickets = (tickets ?? []).filter((t) => t.status === 'open' || t.status === 'in_progress').length;
  const schoolNameMap = new Map((schools ?? []).map((s) => [s.id, s.commercial_name ?? s.name]));

  const input = 'w-full rounded-lg border border-[#DCE4ED] px-3 py-2 text-sm';

  return (
    <div className="mx-auto max-w-7xl space-y-6">
      <header className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="text-xs font-bold uppercase tracking-wider text-[#087F78]">Super Administration SaaS · MadrassaOS</p>
          <h1 className="text-2xl font-bold text-[#10243A]">Console Opérateur Plateforme</h1>
          <p className="text-sm text-slate-500">
            Gestion multi-établissements, activations M01–M14, abonnements &amp; facturation SaaS (strictement isolée de la finance scolaire).
          </p>
        </div>
      </header>

      {q.saved && (
        <p role="status" className="rounded-lg border border-emerald-200 bg-emerald-50 p-3 text-sm font-medium text-emerald-900">
          Opération enregistrée ({q.saved}).
        </p>
      )}
      {q.error && (
        <p role="alert" className="rounded-lg border border-red-200 bg-red-50 p-3 text-sm font-medium text-red-800">
          Erreur : {q.error}
        </p>
      )}

      {/* KPIs */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-xl border border-[#DCE4ED] bg-white p-5">
          <p className="text-xs font-medium text-slate-500">Établissements actifs</p>
          <p className="mt-1 text-2xl font-bold text-[#10243A]">{activeSchools} / {schools?.length ?? 0}</p>
        </div>
        <div className="rounded-xl border border-[#DCE4ED] bg-white p-5">
          <p className="text-xs font-medium text-slate-500">Abonnements en essai</p>
          <p className="mt-1 text-2xl font-bold text-[#087F78]">{trialSubs}</p>
        </div>
        <div className="rounded-xl border border-[#DCE4ED] bg-white p-5">
          <p className="text-xs font-medium text-slate-500">Encaissements SaaS</p>
          <p className="mt-1 text-2xl font-bold text-[#10243A]">{formatMoneyCents(totalSaasPaidCents)}</p>
        </div>
        <div className="rounded-xl border border-[#DCE4ED] bg-white p-5">
          <p className="text-xs font-medium text-slate-500">Tickets support ouverts</p>
          <p className="mt-1 text-2xl font-bold text-[#10243A]">{openTickets}</p>
        </div>
      </div>

      {/* Create School & Create Subscription */}
      <div className="grid gap-6 lg:grid-cols-2">
        <form action={createPlatformSchool} className="space-y-3 rounded-xl border border-[#DCE4ED] bg-white p-5">
          <h2 className="text-lg font-semibold text-[#10243A]">Nouvel Établissement</h2>
          <div className="grid gap-3 sm:grid-cols-2">
            <label className="block text-xs font-medium">Nom<input required name="name" className={input} placeholder="École Horizon" /></label>
            <label className="block text-xs font-medium">Code (slug)<input required name="code" className={input} placeholder="ecole-horizon" /></label>
            <label className="block text-xs font-medium">Ville<input name="city" className={input} placeholder="Casablanca" /></label>
            <label className="block text-xs font-medium">Email<input type="email" name="email" className={input} placeholder="contact@horizon.ma" /></label>
          </div>
          <button type="submit" className="rounded-lg bg-[#087F78] px-4 py-2 text-sm font-semibold text-white hover:bg-[#10243A]">
            Créer l&apos;établissement
          </button>
        </form>

        <form action={createSaasSubscription} className="space-y-3 rounded-xl border border-[#DCE4ED] bg-white p-5">
          <h2 className="text-lg font-semibold text-[#10243A]">Nouvel Abonnement SaaS</h2>
          <div className="grid gap-3 sm:grid-cols-2">
            <label className="block text-xs font-medium">
              Établissement
              <select required name="school_id" className={input}>
                {(schools ?? []).map((s) => (
                  <option key={s.id} value={s.id}>{s.commercial_name ?? s.name}</option>
                ))}
              </select>
            </label>
            <label className="block text-xs font-medium">
              Offre SaaS
              <select required name="plan_id" className={input}>
                {(plans ?? []).map((p) => (
                  <option key={p.id} value={p.id}>{p.name} ({formatMoneyCents(p.price_cents)})</option>
                ))}
              </select>
            </label>
            <label className="block text-xs font-medium">Début<input required type="date" name="starts_on" className={input} defaultValue="2026-09-01" /></label>
            <label className="block text-xs font-medium">Fin<input required type="date" name="ends_on" className={input} defaultValue="2027-08-31" /></label>
          </div>
          <button type="submit" className="rounded-lg bg-[#10243A] px-4 py-2 text-sm font-semibold text-white hover:bg-[#087F78]">
            Activer l&apos;abonnement &amp; Facturer
          </button>
        </form>
      </div>

      {/* Schools & M01-M14 Switches */}
      <section className="space-y-4 rounded-xl border border-[#DCE4ED] bg-white p-5">
        <h2 className="text-lg font-semibold text-[#10243A]">Établissements &amp; Activations M01–M14</h2>
        <div className="space-y-4">
          {(schools ?? []).map((s) => {
            const mods = new Set(s.enabled_modules ?? ['M01', 'M02']);
            return (
              <div key={s.id} className="rounded-lg border border-[#DCE4ED] bg-[#F4F7FB] p-4 space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <p className="font-semibold text-[#10243A]">{s.commercial_name ?? s.name} <span className="text-xs text-slate-500">({s.code})</span></p>
                    <p className="text-xs text-slate-500">{s.city ?? '—'} · Statut : <span className="font-semibold">{s.status}</span></p>
                  </div>
                  <form action={togglePlatformSchoolStatus} className="flex gap-2">
                    <input type="hidden" name="school_id" value={s.id} />
                    <input type="hidden" name="next_status" value={s.status === 'active' ? 'suspended' : 'active'} />
                    <button type="submit" className="rounded border border-[#DCE4ED] bg-white px-3 py-1 text-xs font-semibold text-[#10243A] hover:bg-slate-100">
                      {s.status === 'active' ? 'Suspendre' : 'Activer'}
                    </button>
                  </form>
                </div>

                <form action={updateSchoolEnabledModules} className="space-y-2">
                  <input type="hidden" name="school_id" value={s.id} />
                  <div className="grid gap-1.5 sm:grid-cols-3 lg:grid-cols-5">
                    {PLATFORM_SWITCHES.map((sw) => (
                      <label key={sw.code} className="flex items-center gap-1.5 rounded bg-white px-2 py-1 text-xs border border-[#DCE4ED]">
                        <input type="checkbox" name="modules" value={sw.code} defaultChecked={mods.has(sw.code)} />
                        <span className="font-semibold text-[#087F78]">{sw.code}</span>
                        <span className="truncate text-slate-700">{sw.labelFr}</span>
                      </label>
                    ))}
                  </div>
                  <button type="submit" className="rounded bg-[#087F78] px-3 py-1.5 text-xs font-semibold text-white">
                    Enregistrer modules M01–M14
                  </button>
                </form>
              </div>
            );
          })}
        </div>
      </section>

      {/* SaaS Invoices & Prospects */}
      <div className="grid gap-6 lg:grid-cols-2">
        <section className="rounded-xl border border-[#DCE4ED] bg-white p-5 space-y-3">
          <h2 className="text-lg font-semibold text-[#10243A]">Factures SaaS</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="border-b border-[#DCE4ED] uppercase text-slate-500">
                <tr><th className="py-2">N°</th><th>École</th><th>Montant</th><th>Payé</th><th>Action</th></tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {(invoices ?? []).map((inv) => (
                  <tr key={inv.id}>
                    <td className="py-2 font-medium">{inv.invoice_number}</td>
                    <td>{schoolNameMap.get(inv.school_id) ?? '—'}</td>
                    <td>{formatMoneyCents(inv.amount_cents)}</td>
                    <td>{formatMoneyCents(inv.paid_cents)} ({inv.status})</td>
                    <td>
                      {inv.status !== 'paid' && inv.amount_cents > inv.paid_cents && (
                        <form action={recordSaasPayment} className="inline-flex gap-1">
                          <input type="hidden" name="saas_invoice_id" value={inv.id} />
                          <input type="hidden" name="amount_cents" value={inv.amount_cents - inv.paid_cents} />
                          <button type="submit" className="rounded bg-[#087F78] px-2 py-1 text-[11px] text-white">Solder</button>
                        </form>
                      )}
                    </td>
                  </tr>
                ))}
                {(invoices ?? []).length === 0 && (
                  <tr><td colSpan={5} className="py-4 text-center text-slate-400">Aucune facture SaaS.</td></tr>
                )}
              </tbody>
            </table>
          </div>
        </section>

        <section className="rounded-xl border border-[#DCE4ED] bg-white p-5 space-y-3">
          <h2 className="text-lg font-semibold text-[#10243A]">Prospects Commerciaux ({prospects?.length ?? 0})</h2>
          <div className="space-y-2">
            {(prospects ?? []).map((p) => (
              <div key={p.id} className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-[#DCE4ED] p-3 text-xs">
                <div>
                  <p className="font-semibold text-[#10243A]">{p.school_name} ({p.city ?? '—'})</p>
                  <p className="text-slate-500">{p.contact_name} · {p.contact_email}</p>
                </div>
                <form action={updateProspectStage} className="flex items-center gap-1.5">
                  <input type="hidden" name="id" value={p.id} />
                  <select name="stage" defaultValue={p.stage} className="rounded border border-[#DCE4ED] px-2 py-1 text-xs">
                    {['lead', 'qualified', 'proposal', 'won', 'lost'].map((st) => (
                      <option key={st} value={st}>{st}</option>
                    ))}
                  </select>
                  <button type="submit" className="rounded bg-[#10243A] px-2 py-1 text-white">OK</button>
                </form>
              </div>
            ))}
            {(prospects ?? []).length === 0 && (
              <p className="py-4 text-center text-xs text-slate-400">Aucun prospect enregistré.</p>
            )}
          </div>
        </section>
      </div>
    </div>
  );
}
