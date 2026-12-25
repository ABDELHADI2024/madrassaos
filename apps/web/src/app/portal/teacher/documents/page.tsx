import Link from 'next/link';
import { getTeacherPortalContext } from '../lib';
import { isOwnSchoolPath } from './path';

export default async function TeacherDocuments({searchParams}:{
  searchParams: Promise<{school?:string; year?:string; search?:string; page?:string}>
}) {
  const q = await searchParams;
  const ctx = await getTeacherPortalContext(q.school,q.year);
  if (!ctx.school || !ctx.authorized) return <main className="p-6">Accès refusé.</main>;
  const school = ctx.school.id;
  const params = new URLSearchParams({school});
  if (ctx.activeYear) params.set('year',ctx.activeYear.id);
  const page = Math.min(100000,Math.max(1,Number.parseInt(q.page ?? '',10)||1));
  const search = q.search?.trim().slice(0,100) ?? '';
  let query = ctx.db.from('school_documents')
    .select('id,file_name,created_at,size_bytes,storage_path')
    .eq('school_id',school).eq('uploaded_by',ctx.user.id).eq('storage_bucket','school-documents');
  if (search) query = query.ilike('file_name','%'+search.replace(/[\\%_]/g,'\\$&')+'%');
  const {data,error} = await query.order('created_at',{ascending:false}).order('id').range((page-1)*20,page*20);
  const docs = await Promise.all((data??[]).slice(0,20).map(async doc=>{
    if (!isOwnSchoolPath(school,doc.storage_path)) return {...doc,url:null};
    const {data:file} = await ctx.db.storage.from('school-documents')
      .createSignedUrl(doc.storage_path,300,{download:true});
    return {...doc,url:file?.signedUrl};
  }));
  const link = (n:number)=>'?'+new URLSearchParams({...Object.fromEntries(params),search,page:String(n)});
  return <main className="mx-auto max-w-4xl space-y-5 p-5">
    <Link href={'/portal/teacher?'+params} className="text-teal-700 underline">Retour au portail enseignant</Link>
    <h1 className="text-2xl font-bold">Mes documents déposés</h1>
    <p>{ctx.school.name} · Toutes les années scolaires. Les liens expirent après cinq minutes. Actualisez la page pour les renouveler.</p>
    <form className="flex flex-wrap gap-3">
      {Array.from(params).map(([key,value])=><input type="hidden" name={key} value={value} key={key}/>)}
      <input aria-label="Nom du fichier" name="search" placeholder="Nom du fichier" defaultValue={search} maxLength={100} className="rounded border p-2"/>
      <button className="rounded bg-teal-700 p-2 text-white">Rechercher</button>
    </form>
    {error ? <p role="alert">Impossible de charger les documents.</p> :
      !docs.length ? <p>Aucun fichier trouvé.</p> :
      <ul className="divide-y rounded-lg border bg-white">{docs.map(d=>
        <li key={d.id} className="flex flex-wrap justify-between gap-2 p-4">
          <div className="min-w-0 break-words">{d.file_name}<br/>
            <small>{new Date(d.created_at).toLocaleDateString('fr-FR')} · {Math.ceil(d.size_bytes/1024)} Ko</small>
          </div>
          {d.url ? <a className="text-teal-700 underline" referrerPolicy="no-referrer" href={d.url}>Télécharger</a> : <span>Fichier indisponible</span>}
        </li>)}</ul>}
    <nav className="flex gap-4 text-teal-700 underline">
      {page>1 && <Link href={link(page-1)}>Précédent</Link>}
      {(data?.length??0)>20 && <Link href={link(page+1)}>Suivant</Link>}
    </nav>
  </main>;
}
