import { requireSchoolPermission,hasEffectivePermission } from '@/lib/rbac';
import { requireSchoolModule } from '@/lib/module-guard';
import { Card,CardHeader,CardTitle,CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { importMassar } from './actions';
export const dynamic='force-dynamic';
export default async function MassarPage({searchParams}:{searchParams:Promise<{school?:string;year?:string;batch?:string;error?:string}>}){
 const q=await searchParams;
 const {db,school,effectivePermissions}=await requireSchoolPermission(q.school,'students.read','read');
 await requireSchoolModule('M11',school.id);
 const canWrite=hasEffectivePermission(effectivePermissions,'students.write');
 const years=await db.from('academic_years').select('id,name,status').eq('school_id',school.id).order('starts_on',{ascending:false});
 const selected=(years.data??[]).find(y=>y.id===q.year);
 const batches=await db.from('massar_import_batches').select('id,status,total_rows,valid_rows,rejected_rows,created_at').eq('school_id',school.id).order('created_at',{ascending:false}).limit(50);
 return <div className="mx-auto max-w-6xl space-y-6"><h1 className="text-2xl font-bold text-slate-900">Import / Export Massar</h1>
 {q.error&&<p role="alert">Import refusé. Aucune ligne importée.</p>}{q.batch&&<p role="status">Lot enregistré : {q.batch}</p>}
 {years.error&&<p role="alert">Années indisponibles.</p>}
 <Card><CardHeader><CardTitle>Année scolaire</CardTitle></CardHeader><CardContent><form method="get"><input type="hidden" name="school" value={school.id}/><select name="year" required defaultValue={selected?.id??''}><option value="">Choisir</option>{(years.data??[]).map(y=><option key={y.id} value={y.id}>{y.name}</option>)}</select><Button type="submit">Sélectionner</Button></form></CardContent></Card>
 {selected&&<Card><CardHeader><CardTitle>Export XLSX minimisé</CardTitle></CardHeader><CardContent><a className="underline" href={'/school/massar/export?school='+school.id+'&year='+selected.id}>Télécharger les inscriptions de l’année</a></CardContent></Card>}
 {selected&&canWrite&&selected.status!=='closed'&&<Card><CardHeader><CardTitle>Import CSV strict</CardTitle></CardHeader><CardContent className="space-y-3"><p>Colonnes : massarCode, firstName, lastName, classCode (nom exact de la classe). Maximum 1000 lignes, 750 Ko. Les identités existantes sont refusées. Aucun rattachement familial automatique.</p><form action={importMassar} className="space-y-3"><input type="hidden" name="school" value={school.id}/><input type="hidden" name="year" value={selected.id}/><input type="file" name="file" accept=".csv" required/><label className="block"><input type="checkbox" required/> Je confirme la création des élèves et inscriptions.</label><Button type="submit">Importer</Button></form></CardContent></Card>}
 <Card><CardHeader><CardTitle>Derniers lots</CardTitle></CardHeader><CardContent>{batches.error?<p role="alert">Historique indisponible.</p>:(batches.data??[]).map(b=><p key={b.id}>{b.created_at} · {b.status} · {b.valid_rows}/{b.total_rows}</p>)}</CardContent></Card></div>;
}



