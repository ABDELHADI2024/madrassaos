import Link from 'next/link';
import { redirect } from 'next/navigation';
import { requireSchoolContext } from '@/lib/school-context';
import { getParentPortalContext } from './parent/lib';

export type PortalSearch = {student?:string; school?:string};
type Role = 'parent'|'student';
const labels = {
  attendance:'Assiduité', authorizations:'Autorisations', calendar:'Calendrier', children:'Mes enfants',
  discipline:'Vie scolaire', documents:'Documents', finance:'Factures et paiements', grades:'Résultats',
  health:'Santé', homework:'Devoirs', messages:'Messages', notifications:'Notifications',
  profile:'Profil', resources:'Ressources', timetable:'Emploi du temps', assignments:'Travaux à rendre',
  cantine:'Cantine', bulletins:'Bulletins', canteen:'Cantine', evaluations:'Évaluations', requests:'Demandes',
  library:'Bibliothèque', subjects:'Matières', transport:'Transport'
};
type View = keyof typeof labels;
const menus:Record<Role,View[]> = {
  parent:['children','profile','bulletins','cantine','transport','calendar','grades','attendance','finance','authorizations','messages','notifications','documents','discipline','health','homework','resources','timetable'],
  student:['library','profile','calendar','grades','bulletins','attendance','requests','messages','notifications','homework','resources','subjects','discipline','canteen','transport']
};
export function PortalNav({role,id}:{role:Role;id:string}) {
  return <nav aria-label="Rubriques" className="flex flex-wrap gap-2">{menus[role].map(key=>
    <Link key={key} className="rounded-lg border bg-white px-3 py-2 text-sm text-teal-800 hover:bg-teal-50"
      href={`/portal/${role}/${key}?${role==='parent'?'student':'school'}=${encodeURIComponent(id)}`}>{labels[key]}</Link>)}</nav>;
}

async function context(role:Role,q:PortalSearch) {
  if(role==='parent'){
    const p=await getParentPortalContext(q.student,q.school);
    if(p.unauthorizedRequest || !p.selectedChild) return null;
    return {db:p.db,user:p.user,student:p.selectedChild,children:p.children};
  }
  const c=await requireSchoolContext(q.school,undefined,'read');
  if(!c.school || (q.school && q.school!==c.school.id)) return null;
  const {data}=await c.db.from('students').select('id,first_name,last_name,school_id,student_number')
    .eq('school_id',c.school.id).eq('user_id',c.user.id).eq('is_active',true).maybeSingle();
  return data ? {db:c.db,user:c.user,student:data,children:[]} : null;
}

export async function PortalView({role,view,query}:{role:Role;view:View;query:PortalSearch}){
  const ctx=await context(role,query);
  if(!ctx) return <main className="p-6">Dossier inaccessible. <Link href={'/portal/'+role}>Retour au portail</Link></main>;
  const {student:s,db,user}=ctx;
  const home='/portal/'+role+'?'+(role==='parent'?'student='+encodeURIComponent(s.id):'school='+encodeURIComponent(s.school_id));
  const anchor=view==='assignments'?'homework':view==='evaluations'?'grades':view;
  if(['grades','attendance','homework','finance','requests','authorizations','timetable'].includes(anchor) ||
    (role==='parent' && view==='messages')) redirect(home+'#'+anchor);

  async function rows(){
    switch(view){
      case 'children': return ctx!.children.map(c=><Link className="text-teal-800 underline" key={c.id} href={'/portal/parent?student='+c.id}>{c.first_name} {c.last_name} · {c.school_name}</Link>);
      case 'profile':return [s.first_name+' '+s.last_name, 'Matricule '+(s.student_number || 'non renseigné')];
      case 'notifications': case 'health':{
        let q=db.from('notifications_log').select('type,message,created_at').eq('school_id',s.school_id).eq('student_id',s.id);
        if(view==='health') q=q.in('type',['health','infirmary']);
        const r=await q.order('created_at',{ascending:false}).limit(40);
        return r.data?.map(x=>x.created_at.slice(0,10)+' · '+x.message);
      }
      case 'messages':{
        const r=await db.from('messages').select('subject,body').eq('school_id',s.school_id).eq('recipient_user_id',user.id).order('created_at',{ascending:false}).limit(40);
        return r.data?.map(x=>x.subject+' · '+x.body);
      }
      case 'bulletins':{
        const r=await db.from('report_card_snapshots').select('term,general_average,version').eq('school_id',s.school_id).eq('student_id',s.id).eq('is_published_to_family',true).order('created_at',{ascending:false});
        return r.data?.map(x=>x.term+' · Moyenne '+(x.general_average??'—')+' · Version '+x.version);
      }
      case 'canteen':{
        const r=await db.from('canteen_reservations').select('service_date,status').eq('school_id',s.school_id).eq('student_id',s.id).order('service_date',{ascending:false}).limit(40);
        return r.data?.map(x=>x.service_date+' · '+x.status);
      }
      case 'transport':{
        const r=await db.from('transport_enrollments').select('stop_name').eq('school_id',s.school_id).eq('student_id',s.id).eq('active',true);
        return r.data?.map(x=>'Arrêt · '+(x.stop_name??'À préciser'));
      }
      case 'discipline':{
        const r=await db.from('discipline_events').select('event_type,occurred_at').eq('school_id',s.school_id).eq('student_id',s.id).order('occurred_at',{ascending:false}).limit(30);
        return r.data?.map(x=>x.occurred_at.slice(0,10)+' · '+x.event_type);
      }
      case 'documents':{
        const r=await db.from('school_documents').select('file_name').eq('school_id',s.school_id).eq('owner_entity_type','student').eq('owner_entity_id',s.id).limit(50);
        return r.data?.map(x=>x.file_name);
      }
      case 'calendar':case 'subjects':case 'resources':{
        const e=await db.from('enrollments').select('class_id,academic_year_id').eq('school_id',s.school_id).eq('student_id',s.id).in('status',['active','enrolled']).order('enrolled_at',{ascending:false}).limit(1).maybeSingle();
        if(e.error)return undefined;
        if(!e.data)return [];
        if(view==='calendar'){
          const r=await db.from('homework_assignments').select('title,due_at').eq('school_id',s.school_id).eq('class_id',e.data.class_id).eq('academic_year_id',e.data.academic_year_id).eq('is_published',true).gte('due_at',new Date().toISOString()).order('due_at').limit(60);
          return r.data?.map(x=>new Date(x.due_at).toLocaleDateString('fr-FR',{timeZone:'Africa/Casablanca'})+' · '+x.title);
        }
        if(view==='subjects'){
          const r=await db.from('class_subjects').select('subjects(name)').eq('school_id',s.school_id).eq('class_id',e.data.class_id);
          return r.data?.flatMap(x=>[x.subjects].flat().map(y=>y?.name).filter(Boolean));
        }
        const r=await db.from('homework_assignments').select('title,instructions').eq('school_id',s.school_id).eq('class_id',e.data.class_id).eq('academic_year_id',e.data.academic_year_id).eq('is_published',true).order('due_at',{ascending:false}).limit(40);
        return r.data?.map(x=>x.title+' · '+x.instructions);
      }
    }
  }
  const items=await rows();
  return <main className="mx-auto max-w-3xl space-y-4 p-5 text-slate-900">
    <Link className="text-teal-800 underline" href={home}>← Mon portail</Link>
    <h1 className="text-2xl font-bold">{labels[view]}</h1>
    <p>{s.first_name} {s.last_name}</p>
    {view==='calendar' && <p>Échéances des devoirs publiés</p>}
    {view==='resources' && <p>Consignes des devoirs publiés</p>}
    {view==='health' && <p>Notifications de santé communiquées à la famille</p>}
    {!items ? <p role="alert">Consultation indisponible.</p> : !items.length ? <p>Aucun élément visible.</p> :
    <ul className="space-y-2">{items.map((item,i)=><li key={i} className="whitespace-pre-wrap break-words rounded-xl border bg-white p-4">{item}</li>)}</ul>}
  </main>;
}
