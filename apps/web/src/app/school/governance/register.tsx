import Link from 'next/link';
import { redirect } from 'next/navigation';
import { requireSchoolPermission } from '@/lib/rbac';
import { z } from 'zod';

const views = {
  privacy: {title:'Confidentialité',path:'/school/governance/privacy', kinds:{
    classification:'Classification',consent:'Consentement',withdrawal:'Retrait de consentement',
    retention:'Durée de conservation',erasure:'Suppression documentée',rights:'Demande d’exercice de droits'}},
  security:{title:'Sécurité',path:'/school/governance/security',kinds:{
    alert:'Alerte',access:'Revue des accès sensibles',incident:'Incident'}},
  backup:{title:'Continuité de service',path:'/school/settings/backup',kinds:{
    backup:'Sauvegarde documentée',restore:'Essai de restauration',continuity:'Plan de continuité',incident:'Incident'}},
  reports:{title:'Rapports de pilotage',path:'/school/reports',kinds:{
    objective:'Objectif',quality:'Contrôle qualité',risk:'Risque',report:'Rapport'}},
};
type View=keyof typeof views;
export type Query = Promise<{school?:string; kind?:string; q?:string; page?:string; result?:string}>;
const schema=z.object({school:z.string().uuid(),request:z.string().uuid(),kind:z.string().min(1),
  title:z.string().trim().min(1).max(140),evidence:z.string().trim().min(1).max(300)});
async function register(view:View,form:FormData) {
  'use server';
  const config=views[view];
  const parsed=schema.safeParse(Object.fromEntries(form));
  if(!parsed.success || !Object.hasOwn(config.kinds,parsed.data.kind)) throw Error('Entrée non valide');
  const {school,request,kind,title,evidence}=parsed.data;
  const ctx=await requireSchoolPermission(school,'settings.write','mutation');
  const {error}=await ctx.db.from('school_governance_register').insert({
    school_id:ctx.school.id,request_id:request,kind,title,evidence
  });
  redirect(config.path+'?school='+school+'&result='+(error ? error.code==='23505'?'duplicate':'failed':'saved'));
}

export async function Register({view,searchParams}:{view:View;searchParams:Query}){
  const q=await searchParams;
  const {school,db}=await requireSchoolPermission(q.school,'settings.write','read');
  const {title,path,kinds}=views[view];
  const labels:Record<string,string>=kinds;
  const filter=q.kind && Object.hasOwn(kinds,q.kind)?q.kind:'';
  const query=(q.q??'').trim().slice(0,100);
  const page=Math.min(100000,Math.max(1,Number.parseInt(q.page??'',10)||1));
  let rows=db.from('school_governance_register').select('id,kind,title,evidence,created_at',{count:'exact'})
    .eq('school_id',school.id).in('kind',filter?[filter]:Object.keys(kinds));
  if(query) rows=rows.ilike('title','%'+query.replace(/[\\%_]/g,'\\$&')+'%');
  const {data,error,count}=await rows.order('created_at',{ascending:false}).order('id').range((page-1)*25,page*25-1);
  const link=(n:number)=>path+'?'+new URLSearchParams({school:school.id,kind:filter,q:query,page:String(n)});
  const options=Object.entries(kinds).map(([id,label])=><option key={id} value={id}>{label}</option>);
  const input='rounded-lg border border-slate-300 p-2';
  return <main className="mx-auto max-w-5xl space-y-5 p-5">
    <nav className="flex flex-wrap gap-4 print:hidden">{Object.values(views).map(v=>
      <Link className="text-teal-800 underline" key={v.path} href={v.path+'?school='+school.id}>{v.title}</Link>)}</nav>
    <h1 className="text-2xl font-bold">{title} · {school.commercial_name||school.name}</h1>
    <p>Ce registre consigne les opérations et leurs justificatifs. Les sauvegardes, restaurations et suppressions se font dans les outils concernés. Utilisez des références internes sans données personnelles ni secrets.</p>
    {error ? <p role="alert">Registre indisponible. Faites vérifier les autorisations et la migration de la base.</p> : <>
      {q.result && <p role="status">{q.result==='saved'?'Entrée enregistrée.':q.result==='duplicate'?'Entrée déjà enregistrée.':'Enregistrement refusé.'}</p>}
      <details className="rounded-xl border bg-white p-4 print:hidden">
        <summary className="cursor-pointer font-semibold">Ajouter une entrée</summary>
        <form action={register.bind(null,view)} className="mt-3 grid gap-3">
          <input type="hidden" name="school" value={school.id}/>
          <input type="hidden" name="request" value={crypto.randomUUID()}/>
          <label className="grid">Catégorie<select className={input} name="kind" defaultValue={filter||Object.keys(kinds)[0]}>{options}</select></label>
          <label className="grid">Objet<input name="title" className={input} required maxLength={140}/></label>
          <label className="grid">Référence du justificatif et résultat<textarea className={input} name="evidence" required maxLength={300}/></label>
          <button className="rounded-lg bg-teal-700 p-2 text-white">Enregistrer définitivement</button>
        </form>
      </details>
      <form className="flex flex-wrap gap-3 print:hidden">
        <input type="hidden" name="school" value={school.id}/>
        <select className={input} name="kind" aria-label="Catégorie" defaultValue={filter}><option value="">Toutes les catégories</option>{options}</select>
        <input className={input} name="q" defaultValue={query} placeholder="Rechercher un objet" aria-label="Objet"/>
        <button className="rounded-lg bg-teal-700 px-4 py-2 text-white">Filtrer</button>
      </form>
      <p>{count??0} entrée(s) · Page {page} · Impression de la page avec Ctrl + P</p>
      <ol className="divide-y rounded-xl border bg-white">{data?.map(r=>
        <li key={r.id} className="break-words p-4">
          <small>{new Date(r.created_at).toLocaleString('fr-FR',{timeZone:'Africa/Casablanca'})} · {labels[r.kind]}</small>
          <h2 className="font-bold">{r.title}</h2><p>{r.evidence}</p>
        </li>)}</ol>
      <nav className="flex gap-5 underline print:hidden">{page>1&&<Link href={link(page-1)}>Précédent</Link>}
      {(count??0)>page*25&&<Link href={link(page+1)}>Suivant</Link>}</nav>
    </>}
  </main>;
}
