'use server';
import { requireSchoolPermission } from '@/lib/rbac';
import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';
import { z } from 'zod';
const field=(f:FormData,k:string)=>String(f.get(k)??'').trim();
const uuid=z.string().uuid();
export async function saveBudget(f:FormData){
 const schoolId=uuid.parse(field(f,'school_id'));
 const {db,school}=await requireSchoolPermission(schoolId,'finance.write','mutation');
 if(school.id!==schoolId)throw new Error('SCHOOL_MISMATCH');
 const year=uuid.parse(field(f,'year')); const category=z.string().min(1).max(100).parse(field(f,'category')); const raw=field(f,'amount'); if(!/^\d{1,7}(\.\d{1,2})?$/.test(raw))throw new Error('INVALID_AMOUNT'); const [whole,decimal='']=raw.split('.'); const planned_cents=Number(whole)*100+Number(decimal.padEnd(2,'0')); const result=await db.from('school_budget_lines').upsert({school_id:schoolId,academic_year_id:year,category,planned_cents},{onConflict:'school_id,academic_year_id,category'}).select('id').single();
 revalidatePath('/school/finance/budgets');
 redirect('/school/finance/budgets?school='+schoolId+ '&year='+year+(result.error||!result.data?'&error=SAVE':'&saved=1'));
}
