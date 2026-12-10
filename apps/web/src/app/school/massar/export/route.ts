import * as XLSX from 'xlsx';
import { requireSchoolPermission } from '@/lib/rbac';
import { requireSchoolModule } from '@/lib/module-guard';
import { neutralizeSpreadsheetCell } from '@sms-pro/domain';
export async function GET(request:Request){
 const q=new URL(request.url).searchParams;
 const {db,school}=await requireSchoolPermission(q.get('school')??undefined,'students.read','read');
 await requireSchoolModule('M11',school.id);
 const year=q.get('year');
 const y=await db.from('academic_years').select('id,name').eq('school_id',school.id).eq('id',year).single();
 if(y.error||!y.data)return new Response('Année invalide',{status:400});
 const rows:Record<string,string>[]=[];
 for(let offset=0;;offset+=200){
 const r=await db.from('enrollments').select('student_id,class_id,status,students!inner(id,school_id,external_id,massar_code,first_name,last_name)').eq('school_id',school.id).eq('academic_year_id',year).eq('students.school_id',school.id).order('id').range(offset,offset+199);
 if(r.error)return new Response('Export indisponible',{status:500});
 for(const e of r.data??[]){
 const s=Array.isArray(e.students)?e.students[0]:e.students;
 if(!s)continue;
 const values={studentId:s.id,studentExternalId:s.external_id,massar:s.massar_code,name:s.first_name+' '+s.last_name,academicYear:y.data.name,classId:e.class_id,enrollmentStatus:e.status};
 rows.push(Object.fromEntries(Object.entries(values).map(([k,v])=>[k,neutralizeSpreadsheetCell(String(v??''))])));
 }
 if((r.data??[]).length<200)break;
 }
 const wb=XLSX.utils.book_new(); XLSX.utils.book_append_sheet(wb,XLSX.utils.json_to_sheet(rows),'Effectifs');
 return new Response(new Uint8Array(XLSX.write(wb,{type:'array',bookType:'xlsx'})),{headers:{'Content-Type':'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet','Content-Disposition':'attachment; filename="MadrassaOS-Massar.xlsx"','Cache-Control':'no-store'}});
}
