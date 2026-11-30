'use server';
import { createSupabaseServerClient } from '@/lib/supabase/server';
import { redirect } from 'next/navigation';
import { revalidatePath } from 'next/cache';
import { z } from 'zod';

const field = (f: FormData, k: string) => String(f.get(k) ?? '').trim();

const employeeSchema = z.object({
  user_id: z.string().uuid().nullable().optional(),
  employee_number: z.string().min(1).max(30),
  full_name: z.string().min(2).max(100),
  contract_type: z.enum(['cdi', 'cdd', 'vacataire', 'stage']).default('cdi'),
  hire_date: z.string().date(),
});

const leaveSchema = z.object({
  employee_id: z.string().uuid(),
  leave_type: z.string().min(1).max(50),
  starts_on: z.string().date(),
  ends_on: z.string().date(),
});

export async function createEmployee(formData: FormData) {
  const db = await createSupabaseServerClient();
  const { data: { user } } = await db.auth.getUser();
  if (!user) redirect('/auth/login');

  const school_id = field(formData, 'school_id');

  const parsed = employeeSchema.safeParse({
    user_id: field(formData, 'user_id') || null,
    employee_number: field(formData, 'employee_number'),
    full_name: field(formData, 'full_name'),
    contract_type: field(formData, 'contract_type') || 'cdi',
    hire_date: field(formData, 'hire_date'),
  });

  if (!parsed.success) {
    redirect('/school/hr/employees?school=' + encodeURIComponent(school_id) + '&error=' + encodeURIComponent(parsed.error.errors.map(e => e.message).join(', ')));
  }

  const { error } = await db
    .from('hr_employees')
    .insert({ school_id, ...parsed.data, status: 'active' });

  revalidatePath('/school/hr/employees');
  redirect('/school/hr/employees?school=' + encodeURIComponent(school_id) + (error ? '&error=1' : '&saved=1'));
}

export async function updateEmployee(formData: FormData) {
  const db = await createSupabaseServerClient();
  const { data: { user } } = await db.auth.getUser();
  if (!user) redirect('/auth/login');

  const school_id = field(formData, 'school_id');
  const id = field(formData, 'id');

  const parsed = employeeSchema.safeParse({
    user_id: field(formData, 'user_id') || null,
    employee_number: field(formData, 'employee_number'),
    full_name: field(formData, 'full_name'),
    contract_type: field(formData, 'contract_type') || 'cdi',
    hire_date: field(formData, 'hire_date'),
  });

  if (!parsed.success) {
    redirect('/school/hr/employees?school=' + encodeURIComponent(school_id) + '&error=' + encodeURIComponent(parsed.error.errors.map(e => e.message).join(', ')));
  }

  const { error } = await db
    .from('hr_employees')
    .update({ ...parsed.data })
    .eq('id', id)
    .eq('school_id', school_id);

  revalidatePath('/school/hr/employees');
  redirect('/school/hr/employees?school=' + encodeURIComponent(school_id) + (error ? '&error=1' : '&saved=1'));
}

export async function createLeave(formData: FormData) {
  const db = await createSupabaseServerClient();
  const { data: { user } } = await db.auth.getUser();
  if (!user) redirect('/auth/login');

  const school_id = field(formData, 'school_id');

  const parsed = leaveSchema.safeParse({
    employee_id: field(formData, 'employee_id'),
    leave_type: field(formData, 'leave_type'),
    starts_on: field(formData, 'starts_on'),
    ends_on: field(formData, 'ends_on'),
  });

  if (!parsed.success) {
    redirect('/school/hr/leaves?school=' + encodeURIComponent(school_id) + '&error=' + encodeURIComponent(parsed.error.errors.map(e => e.message).join(', ')));
  }

  const { error } = await db
    .from('hr_leaves')
    .insert({ school_id, ...parsed.data, status: 'pending' });

  revalidatePath('/school/hr/leaves');
  redirect('/school/hr/leaves?school=' + encodeURIComponent(school_id) + (error ? '&error=1' : '&saved=1'));
}

export async function approveLeave(formData: FormData) {
  const db = await createSupabaseServerClient();
  const { data: { user } } = await db.auth.getUser();
  if (!user) redirect('/auth/login');

  const school_id = field(formData, 'school_id');
  const id = field(formData, 'id');
  const status = field(formData, 'status') as 'approved' | 'rejected';

  const { error } = await db
    .from('hr_leaves')
    .update({ status, approved_by: user.id })
    .eq('id', id)
    .eq('school_id', school_id);

  revalidatePath('/school/hr/leaves');
  redirect('/school/hr/leaves?school=' + encodeURIComponent(school_id) + (error ? '&error=1' : '&saved=1'));
}