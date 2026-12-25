import Link from 'next/link';
import {FEATURE_CATALOG, SUBMODULE_CATALOG, isFeatureEnabled} from '@sms-pro/types';
import {requireSchoolContext} from '@/lib/school-context';

const labels={implemented:'Implémenté',partial:'Partiel',planned:'Planifié'};
const historic=FEATURE_CATALOG.filter(f=>f.source==='historique-244');
export default async function Catalogue({searchParams}:{searchParams:Promise<{school?:string;q?:string;status?:string;pole?:string}>}){
  const q=await searchParams;
  const {school,db}=await requireSchoolContext(q.school,undefined,'read');
  if (!school) return <main>Aucun établissement accessible.</main>;
  const {data:disabled,error}=await db.from('school_feature_settings').select('feature_id').eq('school_id',school.id).eq('enabled',false);
  const off=new Set((disabled??[]).map(x=>x.feature_id));
  const needle=(q.q??'').trim().toLocaleLowerCase('fr');
  const filtered=historic.filter(f=>(!q.status || q.status===f.status) &&
    (!q.pole || f.id.startsWith(q.pole+'-')) && (f.id+' '+f.labelFr).toLocaleLowerCase('fr').includes(needle));
  return <main className="mx-auto max-w-6xl space-y-5 p-5">
    <h1 className="text-3xl font-bold">Catalogue · {school.commercial_name||school.name}</h1>
    <p>{filtered.length} sur {historic.length} sous-modules. Les états décrivent le développement déclaré. La validation métier reste distincte.</p>
    <form className="flex flex-wrap gap-3">
      <input type="hidden" name="school" value={school.id}/>
      <input className="rounded border p-2" aria-label="Recherche" name="q" defaultValue={q.q} placeholder="Code ou fonctionnalité"/>
      <select className="rounded border p-2" aria-label="Pôle" name="pole" defaultValue={q.pole}>
        <option value="">Tous les pôles</option>{Array.from(new Set(SUBMODULE_CATALOG.map(s=>s.pole))).map(p=><option key={p}>{p}</option>)}
      </select>
      <select className="rounded border p-2" aria-label="État" name="status" defaultValue={q.status}>
        <option value="">Tous les états</option>{Object.entries(labels).map(([id,label])=><option key={id} value={id}>{label}</option>)}
      </select>
      <button className="rounded bg-teal-700 px-4 py-2 text-white">Filtrer</button>
      <Link className="p-2 underline" href={'/school/catalog?school='+school.id}>Réinitialiser</Link>
    </form>
    {error && <p role="alert">État des activations indisponible.</p>}
    <ul className="divide-y rounded-xl border bg-white">{filtered.map(f=>{
      const enabled=!error&&!off.has(f.id)&&isFeatureEnabled(f,school.enabled_modules??[]);
      return <li key={f.id} className="flex flex-wrap items-center justify-between gap-2 p-4">
        <div><span className="font-mono text-xs text-slate-500">{f.id} · {labels[f.status]}</span><h2 className="font-semibold">{f.labelFr}</h2></div>
        {f.route && enabled ? <Link prefetch={false} className="font-semibold text-teal-800 underline" href={f.route+'?school='+school.id}>Ouvrir</Link> :
          <span className="text-sm text-slate-600">{!f.route?'Écran à réaliser':error?'À vérifier':'Désactivé'}</span>}
      </li>;
    })}</ul>
  </main>;
}
