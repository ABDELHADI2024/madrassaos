import { FEATURE_CATALOG, isFeatureEnabled } from '@sms-pro/types';
import { requireSchoolContext } from '@/lib/school-context';

export const dynamic = 'force-dynamic';

/**
 * SF003-L04 : catalogue central des fonctionnalités (325 entrées).
 * L'activation affichée découle des interrupteurs M01–M14 de l'abonnement
 * (schools.enabled_modules), déjà appliqués côté serveur (middleware/module-guard).
 * La désactivation d'un module masque ses interfaces et bloque ses actions,
 * sans jamais supprimer les données existantes.
 */
export default async function GovernanceFeaturesPage({
  searchParams,
}: {
  searchParams: Promise<{ school?: string }>;
}) {
  const q = await searchParams;
  const ctx = await requireSchoolContext(q.school, undefined, 'read');
  if (!ctx.school) return <p className="p-6">Aucun établissement accessible.</p>;

  const { data: schoolRow } = await ctx.db
    .from('schools')
    .select('enabled_modules')
    .eq('id', ctx.school.id)
    .maybeSingle();
  const enabledModules: string[] = Array.isArray(schoolRow?.enabled_modules) ? schoolRow.enabled_modules : [];

  const { data: groupRows } = await ctx.db
    .from('role_feature_groups')
    .select('feature_group_code, school_roles!inner(code)')
    .eq('school_id', ctx.school.id);
  const groupsByRole = new Map<string, string[]>();
  for (const r of groupRows ?? []) {
    const raw = r.school_roles as unknown as { code: string } | { code: string }[] | null;
    const code = Array.isArray(raw) ? raw[0]?.code : raw?.code;
    if (!code) continue;
    groupsByRole.set(code, [...(groupsByRole.get(code) ?? []), r.feature_group_code]);
  }

  const enabledCount = FEATURE_CATALOG.filter((f) => isFeatureEnabled(f, enabledModules)).length;

  return (
    <main className="mx-auto max-w-7xl space-y-6">
      <header>
        <p className="text-sm font-semibold text-teal-700">MadrassaOS Horizon · Gouvernance</p>
        <h1 className="mt-1 text-3xl font-bold">Catalogue &amp; fonctionnalités</h1>
        <p className="mt-1 text-sm text-slate-500">
          {ctx.school.commercial_name ?? ctx.school.name} — {enabledCount}/{FEATURE_CATALOG.length} fonctionnalités actives
          selon les modules souscrits ({enabledModules.join(', ') || 'M01, M02 par défaut'}). La désactivation d&apos;un module
          masque ses interfaces et bloque ses actions, sans supprimer les données.
        </p>
      </header>

      <section className="rounded-xl border bg-white p-5">
        <h2 className="font-semibold">Groupes de contenus par rôle (SF003-L05)</h2>
        {groupsByRole.size === 0 ? (
          <p className="mt-2 text-sm text-slate-500">Aucun groupe configuré — repli sur les sections par défaut du rôle.</p>
        ) : (
          <ul className="mt-3 space-y-1 text-sm">
            {[...groupsByRole.entries()].sort().map(([role, groups]) => (
              <li key={role}><strong>{role}</strong> : {[...new Set(groups)].sort().join(', ')}</li>
            ))}
          </ul>
        )}
      </section>

      <section className="space-y-3">
        {FEATURE_CATALOG.map((f) => {
          const enabled = isFeatureEnabled(f, enabledModules);
          return (
            <div key={f.id} className="flex flex-wrap items-center justify-between gap-3 rounded-xl border bg-white p-4 text-sm">
              <div>
                <p className="font-semibold">{f.labelFr} <span className="font-mono text-xs text-slate-500">{f.id}</span></p>
                <p className="text-xs text-slate-500">
                  Module {f.moduleCode}
                  {f.platformModules.length ? ` · Interrupteurs ${f.platformModules.join(', ')}` : ' · Sans interrupteur'}
                  {f.route ? ` · ${f.route}` : ' · Sans page propre'}
                  {` · ${f.source === 'historique-244' ? 'Historique' : 'Nouvelle cible SF003'}`}
                </p>
              </div>
              <span className={`rounded-full px-2.5 py-0.5 text-xs font-medium ${enabled ? 'bg-green-100 text-green-800' : 'bg-slate-100 text-slate-600'}`}>
                {enabled ? 'Active' : 'Inactive (abonnement)'}
              </span>
            </div>
          );
        })}
      </section>
    </main>
  );
}
