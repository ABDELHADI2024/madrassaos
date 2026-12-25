import { requireSchoolPermission,hasEffectivePermission } from '@/lib/rbac';
import { Card,CardHeader,CardTitle,CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { createExam,createExamSession,generateExamSeating } from './actions';
export const dynamic='force-dynamic';
export default async function ExamsPage({searchParams}:{searchParams:Promise<{school?:string;saved?:string;error?:string}>}){
 const q=await searchParams;
 const {db,school,effectivePermissions}=await requireSchoolPermission(q.school,'academics.read','read');
 const manage=hasEffectivePermission(effectivePermissions,'academics.manage');
 const [years,sessions,classes,subjects,rooms,exams,summons,seating]=await Promise.all([
 db.from('academic_years').select('id,name').eq('school_id',school.id),
 db.from('exam_sessions').select('id,name,status,starts_on,ends_on').eq('school_id',school.id),
 db.from('classes').select('id,name').eq('school_id',school.id),
 db.from('subjects').select('id,name').eq('school_id',school.id),
 db.from('rooms').select('id,name').eq('school_id',school.id),
 db.from('exams').select('id,title,exam_date,start_time,end_time,status,room_id').eq('school_id',school.id).order('exam_date'),
 db.from('exam_summons').select('id,exam_id,student_id,seat_number,status').eq('school_id',school.id),
 db.from('exam_seating').select('id,exam_id,room_id,capacity,assigned,status').eq('school_id',school.id)]);
 if([years,sessions,classes,subjects,rooms,exams,summons,seating].some(r=>r.error))return <p role="alert">Impossible de charger les examens.</p>;
 const input='w-full rounded border px-3 py-2';
 const options=(rows: {id:string;name:string}[])=>rows.map(x=><option key={x.id} value={x.id}>{x.name}</option>);
 return <div className="mx-auto max-w-6xl space-y-6"><h1 className="text-2xl font-bold text-slate-900">Examens — Calendrier et convocations</h1>
 {q.saved&&<p role="status">Enregistrement effectué.</p>}{q.error&&<p role="alert">Enregistrement refusé.</p>}
 {manage&&<Card><CardHeader><CardTitle>Nouvelle session</CardTitle></CardHeader><CardContent><form action={createExamSession} className="grid gap-3 md:grid-cols-2"><input type="hidden" name="school_id" value={school.id}/>
 <label>Année<select name="year" required className={input}>{options(years.data??[])}</select></label><label>Nom<input name="name" required className={input}/></label>
 <label>Type<select name="type" className={input}><option value="midterm">Intermédiaire</option><option value="final">Final</option><option value="mock">Blanc</option><option value="standardized">Standardisé</option></select></label>
 <label>Niveau<input name="level" required className={input}/></label><label>Début<input type="date" name="start" required className={input}/></label><label>Fin<input type="date" name="end" required className={input}/></label><Button type="submit">Créer la session</Button></form></CardContent></Card>}
 {manage&&<Card><CardHeader><CardTitle>Nouvelle épreuve</CardTitle></CardHeader><CardContent><form action={createExam} className="grid gap-3 md:grid-cols-2"><input type="hidden" name="school_id" value={school.id}/>
 <label>Session<select name="session" required className={input}>{options((sessions.data??[]).filter(x=>x.status==='planned'))}</select></label>
 <label>Classe<select name="class" required className={input}>{options(classes.data??[])}</select></label><label>Matière<select name="subject" required className={input}>{options(subjects.data??[])}</select></label><label>Salle<select name="room" required className={input}>{options(rooms.data??[])}</select></label>
 <label>Titre<input name="title" required className={input}/></label><label>Date<input type="date" name="date" required className={input}/></label><label>Début<input type="time" name="start" required className={input}/></label><label>Fin<input type="time" name="end" required className={input}/></label><Button type="submit">Planifier</Button></form></CardContent></Card>}
 <Card><CardHeader><CardTitle>Sessions</CardTitle></CardHeader><CardContent>{(sessions.data??[]).map(x=><p key={x.id}>{x.name} · {x.starts_on} — {x.ends_on} · {x.status}</p>)}</CardContent></Card>
 <Card><CardHeader><CardTitle>Calendrier</CardTitle></CardHeader><CardContent>{(exams.data??[]).map(x=><div key={x.id} className="space-y-2 border-b py-2"><p>{x.title} · {x.exam_date} · {x.start_time} — {x.end_time} · {x.status}</p>{manage&&x.status==='planned'&&x.room_id&&!(seating.data??[]).some(s=>s.exam_id===x.id)&&<form action={generateExamSeating}><input type="hidden" name="school_id" value={school.id}/><input type="hidden" name="exam_id" value={x.id}/><Button type="submit">Générer les convocations et places</Button></form>}</div>)}</CardContent></Card>
 <Card><CardHeader><CardTitle>Convocations enregistrées</CardTitle></CardHeader><CardContent>{(summons.data??[]).map(x=><p key={x.id}>{x.student_id} · {x.exam_id} · {x.seat_number??'Non placée'} · {x.status}</p>)}</CardContent></Card>
 <Card><CardHeader><CardTitle>Placements enregistrés</CardTitle></CardHeader><CardContent>{(seating.data??[]).map(x=><p key={x.id}>{x.exam_id} · {x.room_id} · {x.assigned}/{x.capacity} · {x.status}</p>)}</CardContent></Card>
 <p>Les convocations générées sont des brouillons non envoyés. Anonymat, diffusion et procès-verbaux restent à compléter.</p></div>;
}



