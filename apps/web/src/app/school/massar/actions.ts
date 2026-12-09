'use server';
import * as XLSX from 'xlsx';
import { requireSchoolPermission } from '@/lib/rbac';
import { requireSchoolModule } from '@/lib/module-guard';
import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';
import { z } from 'zod';
export async function importMassar(form:FormData){
 const schoolId=z.string().uuid().parse(form.get('school'));
 const year=z.string().uuid().parse(form.get('year'));
 const {db,school}=await requireSchoolPermission(schoolId,'students.write');
 if(school.id!==schoolId)throw new Error('SCHOOL_SCOPE');
 await requireSchoolModule('M11',schoolId);
 const file=form.get('file');
 if(!(file instanceof File)||file.size===0||file.size>750000||!file.name.toLowerCase().endsWith('.csv'))throw new Error('CSV_REQUIRED_MAX_750KB');
 const wb=XLSX.read(await file.text(),{type:'string',raw:true,sheetRows:1002});
 const sheet=wb.Sheets[wb.SheetNames[0]??''];
 if(!sheet)throw new Error('EMPTY_FILE');
 const rows=XLSX.utils.sheet_to_json<Record<string,unknown>>(sheet,{defval:'',raw:false});
 if(rows.length<1||rows.length>1000)throw new Error('INVALID_ROW_COUNT');
 const schema=z.object({massarCode:z.string(),firstName:z.string(),lastName:z.string(),classCode:z.string()});
 const payload=rows.map(r=>schema.parse(r));
 const {data,error}=await db.rpc('ph3_massar_import',{p_school:schoolId,p_year:year,p_rows:payload,p_preview:false});
 revalidatePath('/school/massar');
 redirect('/school/massar?school='+schoolId+'&year='+year+(error?'&error=IMPORT':'&batch='+encodeURIComponent(String(data?.batch??''))));
}
