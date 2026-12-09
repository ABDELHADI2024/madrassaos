'use server';
import { requireSchoolPermission } from '@/lib/rbac';
import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';
import { z } from 'zod';
const field=(f:FormData,k:string)=>String(f.get(k)??'').trim();
const uuid=z.string().uuid();
export async function saveCalendarEvent(f:FormData){
 const schoolId=uuid.parse(field(f,'school_id'));
 const {db,school}=await requireSchoolPermission(schoolId,'communication.send','mutation');
 if(school.id!==schoolId)throw new Error('SCHOOL_MISMATCH');
 const id=field(f,'id'); const result=id?await db.from('school_calendar_events').update({cancelled:true}).eq('school_id',schoolId).eq('id',uuid.parse(id)).select('id').single():await db.from('school_calendar_events').insert({school_id:schoolId,title:z.string().min(2).max(160).parse(field(f,'title')),event_date:z.string().regex(/^\d{4}-\d{2}-\d{2}$/).parse(field(f,'date')),description:z.string().max(2000).parse(field(f,'description'))}).select('id').single();
 revalidatePath('/school/communication');
 redirect('/school/communication?school='+schoolId+(result.error||!result.data?'&error=SAVE':'&saved=1'));
}
