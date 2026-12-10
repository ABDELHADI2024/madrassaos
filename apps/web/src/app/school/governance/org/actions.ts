'use server';
import { requireSchoolPermission } from '@/lib/rbac';
import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';
import { z } from 'zod';
const field = (f: FormData, k: string) => String(f.get(k) ?? '').trim();
const uuid = z.string().uuid();
export async function savePosition(f: FormData) {
 const schoolId = uuid.parse(field(f,'school_id'));
 const { db, school } = await requireSchoolPermission(schoolId,'hr.manage');
 if (school.id !== schoolId) throw new Error('SCHOOL_MISMATCH');
 const id = field(f,'id');
 const values = z.object({name:z.string().min(2).max(120),department:z.string().min(1).max(120),description:z.string().max(2000),parent_id:uuid.nullable(),active:z.boolean()}).parse({name:field(f,'name'),department:field(f,'department'),description:field(f,'description'),parent_id:field(f,'parent_id')||null,active:field(f,'active')==='true'});
 const result = id ? await db.from('school_org_positions').update(values).eq('school_id',schoolId).eq('id',uuid.parse(id)).select('id').single() : await db.from('school_org_positions').insert({...values,school_id:schoolId,code:z.string().min(2).max(50).parse(field(f,'code'))}).select('id').single();
 revalidatePath('/school/governance/org');
 redirect('/school/governance/org?school='+schoolId+(result.error||!result.data?'&error=POSITION':'&saved=1'));
}
export async function saveAssignment(f: FormData) {
 const schoolId=uuid.parse(field(f,'school_id'));
 const {db,school}=await requireSchoolPermission(schoolId,'hr.manage');
 if(school.id!==schoolId) throw new Error('SCHOOL_MISMATCH');
 const date=z.string().regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/);
 const id=field(f,'id');
 const ends_on=date.nullable().parse(field(f,'ends_on')||null);
 const result=id?await db.from('school_org_assignments').update({ends_on:date.parse(ends_on)}).eq('school_id',schoolId).eq('id',uuid.parse(id)).select('id').single():await db.from('school_org_assignments').insert({school_id:schoolId,position_id:uuid.parse(field(f,'position_id')),employee_id:uuid.parse(field(f,'employee_id')),starts_on:date.parse(field(f,'starts_on')),ends_on}).select('id').single();
 revalidatePath('/school/governance/org');
 redirect('/school/governance/org?school='+schoolId+(result.error||!result.data?'&error=ASSIGNMENT':'&saved=1'));
}
