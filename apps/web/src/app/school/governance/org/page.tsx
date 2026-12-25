import { requireSchoolPermission, hasEffectivePermission } from '@/lib/rbac';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { savePosition, saveAssignment } from './actions';
export const dynamic='force-dynamic';
export default async function OrgPage({searchParams}:{searchParams:Promise<{school?:string;saved?:string;error?:string}>}){
 const q=await searchParams;
 const {db,school,effectivePermissions}=await requireSchoolPermission(q.school,'governance.read','read');
 const canManage=hasEffectivePermission(effectivePermissions,'hr.manage');
 const [p,a,e]=await Promise.all([
 db.from('school_org_positions').select('*').eq('school_id',school.id).order('name'),
 db.from('school_org_assignments').select('*').eq('school_id',school.id).order('starts_on',{ascending:false}),
 db.from('hr_employees').select('id,full_name').eq('school_id',school.id).order('full_name')
 ]);
 if(p.error||a.error||e.error)return <p role="alert">Impossible de charger l’organigramme.</p>;
 const positions=p.data??[], assignments=a.data??[], employees=e.data??[];
 const names=new Map(positions.map(x=>[x.id,x.name]));
 const people=new Map(employees.map(x=>[x.id,x.full_name]));
 const input='w-full rounded-md border border-slate-300 px-3 py-2';
 return <div className="mx-auto max-w-6xl space-y-6">
 <h1 className="text-2xl font-bold text-slate-900">Organigramme — Postes et Services</h1>
 {q.saved&&<p role="status">Enregistrement effectué.</p>}{q.error&&<p role="alert">Enregistrement refusé.</p>}
 {canManage&&<Card><CardHeader><CardTitle>Nouveau poste</CardTitle></CardHeader><CardContent>
 <form action={savePosition} className="grid gap-3 md:grid-cols-2">
 <input type="hidden" name="school_id" value={school.id}/><input type="hidden" name="active" value="true"/>
 <label>Code<input className={input} name="code" required maxLength={50}/></label>
 <label>Nom<input className={input} name="name" required maxLength={120}/></label>
 <label>Service<input className={input} name="department" required maxLength={120}/></label>
 <label>Responsable hiérarchique<select className={input} name="parent_id"><option value="">Aucun</option>{positions.map(x=><option key={x.id} value={x.id}>{x.name}</option>)}</select></label>
 <label>Description<input className={input} name="description" maxLength={2000}/></label><Button type="submit">Créer</Button>
 </form></CardContent></Card>}
 <Card><CardHeader><CardTitle>Postes et rattachements</CardTitle></CardHeader><CardContent className="space-y-4">
 {positions.length===0&&<p>Aucun poste enregistré.</p>}
 {positions.map(x=><div key={x.id} className="rounded border p-3">
 <p className="font-medium">{x.name} — {x.department}</p><p>{x.code} · {x.active?'Actif':'Inactif'} · {names.get(x.parent_id)??'Racine'}</p>
 {canManage&&<form action={savePosition} className="grid gap-2 md:grid-cols-2">
 <input type="hidden" name="school_id" value={school.id}/><input type="hidden" name="id" value={x.id}/>
 <label>Nom<input className={input} name="name" defaultValue={x.name} required/></label>
 <label>Service<input className={input} name="department" defaultValue={x.department} required/></label>
 <label>Description<input className={input} name="description" defaultValue={x.description}/></label>
 <label>Rattachement<select className={input} name="parent_id" defaultValue={x.parent_id??''}><option value="">Aucun</option>{positions.filter(y=>y.id!==x.id).map(y=><option key={y.id} value={y.id}>{y.name}</option>)}</select></label>
 <label>Statut<select className={input} name="active" defaultValue={String(x.active)}><option value="true">Actif</option><option value="false">Inactif</option></select></label><Button type="submit">Enregistrer</Button>
 </form>}</div>)}</CardContent></Card>
 {canManage&&<Card><CardHeader><CardTitle>Nouvelle affectation</CardTitle></CardHeader><CardContent><form action={saveAssignment} className="grid gap-3 md:grid-cols-2">
 <input type="hidden" name="school_id" value={school.id}/>
 <label>Poste<select className={input} name="position_id" required>{positions.filter(x=>x.active).map(x=><option key={x.id} value={x.id}>{x.name}</option>)}</select></label>
 <label>Employé<select className={input} name="employee_id" required>{employees.map(x=><option key={x.id} value={x.id}>{x.full_name}</option>)}</select></label>
 <label>Début<input className={input} type="date" name="starts_on" required/></label><label>Fin<input className={input} type="date" name="ends_on"/></label><Button type="submit">Affecter</Button>
 </form></CardContent></Card>}
 <Card><CardHeader><CardTitle>Historique des affectations</CardTitle></CardHeader><CardContent className="space-y-3">
 {assignments.length===0&&<p>Aucune affectation enregistrée.</p>}
 {assignments.map(x=><div key={x.id} className="rounded border p-3"><p>{people.get(x.employee_id)??x.employee_id} — {names.get(x.position_id)??x.position_id}</p><p>{x.starts_on} → {x.ends_on??'Sans fin'}</p>
 {canManage&&<form action={saveAssignment} className="flex gap-2"><input type="hidden" name="school_id" value={school.id}/><input type="hidden" name="id" value={x.id}/><label>Fin<input type="date" name="ends_on" required defaultValue={x.ends_on??''}/></label><Button type="submit">Enregistrer la fin</Button></form>}</div>)}
 </CardContent></Card></div>;
}



