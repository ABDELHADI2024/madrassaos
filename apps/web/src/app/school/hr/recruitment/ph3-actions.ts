'use server';
import { requireSchoolPermission } from '@/lib/rbac';
import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';
import { z } from 'zod';
const field=(f:FormData,k:string)=>String(f.get(k)??'').trim();
const uuid=z.string().uuid();
export async function saveCandidate(f:FormData){
 const schoolId=uuid.parse(field(f,'school_id'));
 const {db,school}=await requireSchoolPermission(schoolId,'hr.manage','mutation');
 if(school.id!==schoolId)throw new Error('SCHOOL_MISMATCH');
 const id=field(f,'id'); const result=id?await db.from('hr_recruitment_candidates').update({status:z.enum(['interview','accepted','rejected']).parse(field(f,'status'))}).eq('school_id',schoolId).eq('id',uuid.parse(id)).select('id').single():await db.from('hr_recruitment_candidates').insert({school_id:schoolId,offer_id:uuid.parse(field(f,'offer_id')),full_name:z.string().min(2).max(160).parse(field(f,'full_name'))}).select('id').single();
 revalidatePath('/school/hr/recruitment');
 redirect('/school/hr/recruitment?school='+schoolId+(result.error||!result.data?'&error=SAVE':'&saved=1'));
}
