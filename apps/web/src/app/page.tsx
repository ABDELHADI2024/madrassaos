import Link from 'next/link';
import { createSupabaseServerClient } from '@/lib/supabase/server';
import { submitPublicProspect } from './actions';
import { PLATFORM_SWITCHES } from '@sms-pro/types';
import { CheckCircle2, ShieldCheck, GraduationCap, CreditCard, Building2, Globe2, ArrowUpRight, ArrowRight, BookOpen, Users, CalendarDays } from 'lucide-react';

export const dynamic = 'force-dynamic';

export default async function Home({
  searchParams,
}: {
  searchParams: Promise<{ prospect_saved?: string; prospect_error?: string }>;
}) {
  const q = await searchParams;
  // DEV01 : base indisponible/non configurée → page publique dégradée
  // (plansError géré ci-dessous), jamais de 500 ni de repli silencieux.
  const supabaseConfigured = Boolean(process.env.NEXT_PUBLIC_SUPABASE_URL && process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY);
  const { data: plans, error: plansError } = supabaseConfigured
    ? await (await createSupabaseServerClient())
        .from('saas_plans')
        .select('id, code, name, price_cents, billing_cycle_months, included_modules, max_students, is_trial_plan')
        .eq('is_active', true)
        .order('price_cents')
    : { data: null, error: { message: 'SUPABASE_NOT_CONFIGURED' } as never };

  return (
    <main className="mx-auto max-w-7xl space-y-16 py-4 px-4 sm:px-6">
      <header className="flex flex-wrap items-center justify-between gap-4 py-4">
        <Link href="/" className="flex items-center gap-3 text-xl font-bold tracking-tight"><span className="premium-mark"><GraduationCap size={24}/></span>Madrassa<span className="-ml-3 text-[#087F78]">OS</span></Link>
        <nav aria-label="Navigation commerciale" className="flex flex-wrap items-center gap-5 text-sm font-semibold"><a href="#solutions">Solutions</a><a href="#plans">Offres</a><Link href="/auth/login" className="premium-cta">Connexion <ArrowUpRight size={16}/></Link></nav>
      </header>
      <section className="premium-hero">
        <div className="relative z-10 space-y-7">
          <span className="premium-eyebrow"><span className="premium-dot"/> LE SYSTÈME DE GESTION SCOLAIRE</span>
          <h1 className="text-4xl font-semibold leading-[1.06] tracking-tight sm:text-6xl">Votre école.<br/>Une vision <span className="text-[#91e4d3]">plus claire.</span></h1>
          <p className="max-w-lg text-lg leading-relaxed text-slate-200">Réunissez la direction, les équipes pédagogiques et les familles dans un espace de travail conçu pour les établissements scolaires.</p>
          <div className="flex flex-wrap gap-3"><a href="#demo" className="premium-cta premium-cta-light">Demander une démonstration <ArrowRight size={18}/></a><a href="#solutions" className="premium-cta premium-cta-outline">Explorer les solutions</a></div>
          <p className="text-sm text-slate-300">Écoles indépendantes · Groupes scolaires · Instituts</p>
        </div>
        <div className="premium-preview" aria-label="Présentation illustrative des espaces du produit">
          <div className="flex items-center justify-between border-b border-slate-200 pb-4"><span className="font-bold text-[#10243A]">Espace établissement</span><span className="text-xs text-slate-500">Aperçu conceptuel</span></div>
          <div className="mt-6 text-2xl font-semibold tracking-tight">Tout votre quotidien, réuni.</div>
          <div className="mt-5 grid grid-cols-2 gap-3">{[{icon:Users,label:'Admissions',desc:'Dossiers & familles'},{icon:BookOpen,label:'Pédagogie',desc:'Classes & devoirs'},{icon:CalendarDays,label:'Vie scolaire',desc:'Présences & suivi'},{icon:CreditCard,label:'Finance',desc:'Factures & règlements'}].map(({icon:Icon,label,desc})=><div key={label} className="rounded-xl border border-slate-200 bg-white p-4"><Icon className="mb-4 text-[#087F78]" size={23}/><p className="font-semibold">{label}</p><p className="mt-1 text-xs text-slate-500">{desc}</p></div>)}</div>
          <div className="mt-5 flex items-center gap-3 rounded-xl bg-[#e8f5f1] p-4 text-sm font-medium text-[#075b56]"><ShieldCheck size={22}/> Un espace distinct pour chaque établissement</div>
        </div>
      </section>
      <section className="grid grid-cols-3 divide-x divide-slate-200 text-center">{[['9','Pôles de gestion'],['56','Modules métier'],['14','Activations commerciales']].map(([value,label])=><div key={label} className="px-2 py-4"><p className="text-3xl font-semibold tracking-tight text-[#087F78]">{value}</p><p className="mt-1 text-xs text-slate-600 sm:text-sm">{label}</p></div>)}</section>
      <section id="solutions" className="space-y-3"><p className="premium-section-label">UNE PLATEFORME, PLUSIEURS MÉTIERS</p><h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">L'essentiel pour piloter votre établissement.</h2><p className="max-w-2xl text-slate-600">Des espaces dédiés à la gestion, à l'enseignement et au suivi des familles.</p></section>

      {/* Value Pillars */}
      <section className="grid gap-5 md:grid-cols-3">
        {[
          {
            icon: Building2,
            title: 'Pilotez vos établissements',
            desc: 'Organisez les responsabilités, les validations et le suivi des décisions dans un espace dédié.',
          },
          {
            icon: GraduationCap,
            title: 'Accompagnez la réussite scolaire',
            desc: 'Retrouvez les présences, les évaluations, les bulletins et les exports Massar dans un même espace.',
          },
          {
            icon: CreditCard,
            title: 'Gardez la maîtrise des finances',
            desc: 'Suivez les échéances, les règlements et les dépenses de votre établissement.',
          },
        ].map((item) => {
          const Icon = item.icon;
          return (
            <div key={item.title} className="rounded-xl border border-[#DCE4ED] bg-white p-6 shadow-sm">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#087F78]/10 text-[#087F78]">
                <Icon className="h-5 w-5" />
              </div>
              <h2 className="mt-4 text-lg font-semibold text-[#10243A]">{item.title}</h2>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">{item.desc}</p>
            </div>
          );
        })}
      </section>

      {/* M01-M14 Modules */}
      <section className="rounded-xl border border-[#DCE4ED] bg-white p-6 sm:p-8">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2 className="text-xl font-bold text-[#10243A]">Une plateforme qui s’adapte à votre école</h2>
            <p className="text-sm text-slate-500">Architecture modulaire activable par établissement selon votre abonnement.</p>
          </div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#F4F7FB] px-3 py-1 text-xs font-medium text-[#10243A]">
            <Globe2 className="h-3.5 w-3.5 text-[#087F78]" /> i18n FR · AR RTL · EN
          </span>
        </div>
        <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {PLATFORM_SWITCHES.map((m) => (
            <div key={m.code} className="rounded-lg border border-[#DCE4ED] bg-[#F4F7FB] p-3">
              <p className="text-xs font-bold text-[#087F78]">{m.code}</p>
              <p className="mt-0.5 text-sm font-semibold text-[#10243A]">{m.labelFr}</p>
            </div>
          ))}
        </div>
      </section>

      {/* SaaS Pricing Plans from Supabase */}
      <section id="plans" className="space-y-6">
        <div>
          <h2 className="text-2xl font-bold text-[#10243A]">Offres &amp; Abonnements SaaS</h2>
          <p className="text-sm text-slate-500">Découvrez les offres disponibles pour votre établissement.</p>
        </div>
        {plansError ? <p role="status" className="rounded-xl bg-white p-5 text-slate-600">Les offres sont temporairement indisponibles. Contactez-nous pour en savoir plus.</p> : !plans?.length && <p className="rounded-xl bg-white p-5 text-slate-600">Contactez-nous pour une offre adaptée à votre établissement.</p>}
        <div className="grid gap-5 md:grid-cols-3">
          {(plans ?? []).map((plan) => (
            <div key={plan.id} className="flex flex-col justify-between rounded-xl border border-[#DCE4ED] bg-white p-6 shadow-sm">
              <div>
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold uppercase tracking-wider text-[#087F78]">{plan.code}</span>
                  {plan.is_trial_plan && (
                    <span className="rounded-full bg-teal-50 px-2.5 py-0.5 text-xs font-semibold text-[#087F78]">
                      Essai inclus
                    </span>
                  )}
                </div>
                <h3 className="mt-2 text-xl font-bold text-[#10243A]">{plan.name}</h3>
                <p className="mt-3 text-3xl font-bold text-[#10243A]">
                  {new Intl.NumberFormat('fr-MA', { style: 'currency', currency: 'MAD' }).format(plan.price_cents / 100)}
                  <span className="text-xs font-normal text-slate-500"> / {plan.billing_cycle_months} mois</span>
                </p>
                <ul className="mt-4 space-y-2 text-sm text-slate-600">
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 text-[#087F78]" /> Jusqu&apos;à {plan.max_students} élèves
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 text-[#087F78]" /> Modules : {(plan.included_modules ?? []).join(', ')}
                  </li>
                </ul>
              </div>
              <a
                href="#demo"
                className="mt-6 block rounded-lg bg-[#10243A] py-2.5 text-center text-sm font-semibold text-white hover:bg-[#087F78]"
              >
                Choisir {plan.name}
              </a>
            </div>
          ))}
        </div>
      </section>

      {/* Prospect Lead Form */}
      <section id="demo" className="rounded-xl border border-[#DCE4ED] bg-white p-6 shadow-sm sm:p-8">
        <h2 className="text-2xl font-bold text-[#10243A]">Demander une démonstration ou activer votre établissement</h2>
        <p className="mt-1 text-sm text-slate-500">
          Notre équipe vous accompagne dans le déploiement et la reprise de vos données scolaires.
        </p>

        {q.prospect_saved && (
          <div role="status" className="mt-4 rounded-lg border border-emerald-200 bg-emerald-50 p-3 text-sm font-medium text-emerald-900">
            Demande enregistrée avec succès ! Merci pour votre intérêt.
          </div>
        )}
        {q.prospect_error && (
          <div role="alert" className="mt-4 rounded-lg border border-red-200 bg-red-50 p-3 text-sm font-medium text-red-800">
            La demande n’a pas pu être enregistrée. Veuillez réessayer.
          </div>
        )}

        <form action={submitPublicProspect} className="mt-6 grid gap-4 sm:grid-cols-2">
          <label className="block text-sm font-medium text-[#10243A]">
            Nom de l&apos;établissement *
            <input required name="school_name" className="mt-1 w-full rounded-lg border border-[#DCE4ED] px-3 py-2 text-sm" placeholder="Ex: Groupe Scolaire Al Amal" />
          </label>
          <label className="block text-sm font-medium text-[#10243A]">
            Nom du responsable *
            <input required name="contact_name" className="mt-1 w-full rounded-lg border border-[#DCE4ED] px-3 py-2 text-sm" placeholder="Ex: Karim Bennani" />
          </label>
          <label className="block text-sm font-medium text-[#10243A]">
            Email professionnel *
            <input required type="email" name="contact_email" className="mt-1 w-full rounded-lg border border-[#DCE4ED] px-3 py-2 text-sm" placeholder="direction@ecole.ma" />
          </label>
          <label className="block text-sm font-medium text-[#10243A]">
            Téléphone
            <input name="contact_phone" className="mt-1 w-full rounded-lg border border-[#DCE4ED] px-3 py-2 text-sm" placeholder="06 00 00 00 00" />
          </label>
          <label className="block text-sm font-medium text-[#10243A]">
            Ville
            <input name="city" className="mt-1 w-full rounded-lg border border-[#DCE4ED] px-3 py-2 text-sm" placeholder="Casablanca, Rabat, Tanger..." />
          </label>
          <label className="block text-sm font-medium text-[#10243A]">
            Effectif estimé / besoins
            <input name="notes" className="mt-1 w-full rounded-lg border border-[#DCE4ED] px-3 py-2 text-sm" placeholder="Ex: 450 élèves, transport + cantine" />
          </label>
          <div className="sm:col-span-2">
            <button type="submit" className="rounded-lg bg-[#087F78] px-6 py-2.5 text-sm font-semibold text-white hover:bg-[#10243A]">
              Envoyer ma demande
            </button>
          </div>
        </form>
      </section>
      <footer className="flex flex-wrap justify-between gap-4 border-t border-slate-200 py-8 text-sm text-slate-500"><span>© MadrassaOS · Horizon</span><Link href="/auth/login">Espace établissement</Link></footer>
    </main>
  );
}



