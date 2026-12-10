'use server';
import { requireSchoolPermission } from '@/lib/rbac';
import { redirect } from 'next/navigation';
import { revalidatePath } from 'next/cache';
import { z } from 'zod';
const field=(f:FormData,k:string)=>String(f.get(k)??'').trim();
const uuid=z.string().uuid();
export async function saveMaintenance(f:FormData){
 const schoolId=uuid.parse(field(f,'school_id'));
 const {db,school}=await requireSchoolPermission(schoolId,'logistics.manage');
 if(school.id!==schoolId)throw new Error('SCHOOL_MISMATCH');
 const id=field(f,'id');
 const result=id?await db.from('facility_maintenance_requests').update({status:z.enum(['in_progress','resolved']).parse(field(f,'status'))}).eq('school_id',schoolId).eq('id',uuid.parse(id)).select('id').single():await db.from('facility_maintenance_requests').insert({school_id:schoolId,facility_id:uuid.parse(field(f,'facility_id')),description:z.string().min(5).max(2000).parse(field(f,'description')),priority:z.enum(['normal','urgent']).parse(field(f,'priority'))}).select('id').single();
 revalidatePath('/school/logistics/facilities');
 redirect('/school/logistics/facilities?school='+schoolId+(result.error||!result.data?'&error=MAINTENANCE':'&saved=1'));
}
