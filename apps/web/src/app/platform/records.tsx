import Link from 'next/link';
import { notFound,redirect } from 'next/navigation';
import { createSupabaseServerClient } from '@/lib/supabase/server';
import { catalogs,display,type Catalog } from './catalog';

const names:Record<string,string>={
  reference:'Référence',status:'Statut',agreed_amount_cents:'Montant convenu',currency_code:'Devise',
  starts_on:'Début',ends_on:'Fin',amount_cents:'Montant',method:'Mode de paiement',paid_at:'Date du règlement',
  saas_invoice_id:'Facture',invoice_number:'N° de facture',paid_cents:'Réglé',period_start:'Du',period_end:'Au',
  school_id:'Établissement',plan_id:'Offre',auto_renew:'Renouvellement automatique',subject:'Objet',priority:'Priorité',
  updated_at:'Mise à jour',school_name:'École',stage:'Étape',contact_name:'Contact',contact_email:'Courriel',
  contact_phone:'Téléphone',city:'Ville',name:'Libellé',code:'Code',price_cents:'Prix',billing_cycle_months:'Cycle en mois',
  max_students:'Capacité',is_active:'Active'
};
export type Filters={search?:string;status?:string;page?:string};
export async function Records({kind,id,filters={}}:{kind:Catalog;id?:string;filters?:Filters}){
  const db=await createSupabaseServerClient();
  const {data:{user}}=await db.auth.getUser();
  if(!user)redirect('/auth/login');
  const admin=await db.rpc('is_platform_admin');
  if(admin.error || admin.data!==true)redirect('/school/dashboard');
  if(id!==undefined && !/^[a-f0-9]{8}-(?:[a-f0-9]{4}-){3}[a-f0-9]{12}$/i.test(id))notFound();
  const [title,table]=catalogs[kind];
  const fields:string[]=catalogs[kind].slice(2);
  const term=filters.search?.trim().slice(0,100) || '';
  const page=Math.max(1,Math.min(100000,Number.parseInt(filters.page||'1',10)||1));
  const base='/platform/'+kind;
  let query=db.from(table).select(['id',...fields].join(','),{count:'exact'});
  if(id)query=query.eq('id',id);
  else {
    if(term && kind!=='subscriptions')query=query.ilike(fields[0]!,'%'+term+'%');
    if(filters.status && fields.includes('status'))query=query.eq('status',filters.status);
  }
  const {data,error,count}=await query.order(kind==='payments'?'paid_at':'created_at',{ascending:false}).order('id').range((page-1)*20,page*20-1);
  if(id && !error && !data?.length)notFound();
  const rows=(data??[]) as unknown as Array<Record<string,unknown>>;
  const href=(n:number)=>base+'?'+new URLSearchParams({page:String(n),search:term,status:filters.status||''});
  return <main className="mx-auto max-w-5xl space-y-5 p-5 text-[#10243a]">
    <Link className="text-teal-800 underline" href={id?base:'/platform'}>← {id?title:'Console plateforme'}</Link>
    <h1 className="text-2xl font-bold">{title}</h1>
    {!id && <form className="flex flex-wrap gap-3">
      {kind!=='subscriptions' && <input aria-label="Recherche" name="search" defaultValue={term} placeholder={names[fields[0]!]} className="rounded border p-2"/>}
      {fields.includes('status') && <input aria-label="Statut" name="status" defaultValue={filters.status} placeholder="Statut" className="rounded border p-2"/>}
      <button className="rounded bg-teal-700 px-4 py-2 text-white">Filtrer</button><Link href={base}>Réinitialiser</Link>
    </form>}
    {error?<p role="alert">Lecture impossible. Vérifiez les droits et la connexion.</p>:!rows.length?<p>Aucun résultat.</p>:rows.map(row=>
      <article key={String(row.id)} className="rounded-xl border bg-white p-4">
        <dl className="grid gap-3 sm:grid-cols-3">{fields.map(key=><div key={key}><dt className="text-xs text-slate-600">{names[key]}</dt>
          <dd className="break-words font-medium">{display(key,row[key],row.currency_code)}</dd></div>)}</dl>
        {!id && kind!=='payments' && <Link className="mt-3 inline-block text-teal-800 underline" href={base+'/'+row.id}>Voir la fiche</Link>}
        {kind==='payments' && <Link className="text-teal-800 underline" href={'/platform/invoices/'+row.saas_invoice_id}>Voir la facture</Link>}
      </article>)}
    {!id && !error && <nav className="flex gap-4">{page>1 && <Link href={href(page-1)}>Précédent</Link>}<span>{count} résultats</span>
      {page*20<(count??0) && <Link href={href(page+1)}>Suivant</Link>}</nav>}
  </main>;
}
