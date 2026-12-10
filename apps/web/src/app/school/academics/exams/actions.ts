'use server';
import { requireSchoolPermission } from '@/lib/rbac';
import { redirect } from 'next/navigation';
import { revalidatePath } from 'next/cache';
import { z } from 'zod';
const field=(f:FormData,k:string)=>String(f.get(k)??'').trim();
const uuid=z.string().uuid();
export async function createExamSession(f:FormData){
 const schoolId=uuid.parse(field(f,'school_id'));
 const {db,school}=await requireSchoolPermission(schoolId,'academics.manage');
 if(school.id!==schoolId)throw new Error('SCHOOL_MISMATCH');
 const {error}=await db.rpc('ph3_create_exam_session',{p_school:schoolId,p_year:uuid.parse(field(f,'year')),p_name:field(f,'name'),p_type:field(f,'type'),p_level:field(f,'level'),p_start:field(f,'start'),p_end:field(f,'end')});
 revalidatePath('/school/academics/exams');
 redirect('/school/academics/exams?school='+schoolId+(error?'&error=SESSION':'&saved=1'));
}
export async function createExam(f:FormData){
 const schoolId=uuid.parse(field(f,'school_id'));
 const {db,school}=await requireSchoolPermission(schoolId,'academics.manage');
 if(school.id!==schoolId)throw new Error('SCHOOL_MISMATCH');
 const {error}=await db.rpc('ph3_create_exam',{p_school:schoolId,p_session:uuid.parse(field(f,'session')),p_class:uuid.parse(field(f,'class')),p_subject:uuid.parse(field(f,'subject')),p_room:uuid.parse(field(f,'room')),p_title:field(f,'title'),p_date:field(f,'date'),p_start:field(f,'start'),p_end:field(f,'end')});
 revalidatePath('/school/academics/exams');
 redirect('/school/academics/exams?school='+schoolId+(error?'&error=EXAM':'&saved=1'));
}

export async function generateExamSeating(f:FormData){
 const schoolId=uuid.parse(field(f,'school_id'));
 const {db,school}=await requireSchoolPermission(schoolId,'academics.manage');
 if(school.id!==schoolId)throw new Error('SCHOOL_MISMATCH');
 const {error}=await db.rpc('ph3_generate_exam_seating',{p_school:schoolId,p_exam:uuid.parse(field(f,'exam_id'))});
 revalidatePath('/school/academics/exams');
 redirect('/school/academics/exams?school='+schoolId+(error?'&error=SEATING':'&saved=1'));
}
