'use server';
import { startCircuitInstance } from '@/lib/workflows';

import { requireSchoolPermission } from '@/lib/rbac';
import { computeNetSalaryCents, hasLeaveOverlap, parseMadToCents, validateLeaveDates } from '@sms-pro/domain';
import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';
import { z } from 'zod';

const field = (f: FormData, k: string) => String(f.get(k) ?? '').trim();

function assertModuleM12(enabledModules: string[] | null | undefined) {
  if (Array.isArray(enabledModules) && !enabledModules.includes('M12')) {
    throw new Error('MODULE_DISABLED:M12');
  }
}

function redirectHr(path: string, schoolId: string, extra: { saved?: string; error?: string }): never {
  const sp = new URLSearchParams();
  if (schoolId) sp.set('school', schoolId);
  if (extra.saved) sp.set('saved', extra.saved);
  if (extra.error) sp.set('error', extra.error);
  redirect(`${path}?${sp.toString()}`);
}

const employeeSchema = z.object({
  user_id: z.string().uuid().nullable().optional(),
  employee_code: z.string().min(1).max(30),
  full_name: z.string().min(2).max(100),
  job_title: z.string().min(2).max(100),
  contract_type: z.enum(['CDI', 'CDD', 'Vacataire', 'Stage']).default('CDI'),
  hired_on: z.string().date().optional(),
});

export async function createEmployee(formData: FormData) {
  const school_id = field(formData, 'school_id');
  const { db, school } = await requireSchoolPermission(school_id, 'hr.manage', 'mutation');
  assertModuleM12(school.enabled_modules);

  const parsed = employeeSchema.safeParse({
    user_id: field(formData, 'user_id') || null,
    employee_code: field(formData, 'employee_code'),
    full_name: field(formData, 'full_name'),
    job_title: field(formData, 'job_title'),
    contract_type: field(formData, 'contract_type') || 'CDI',
    hired_on: field(formData, 'hired_on') || undefined,
  });

  if (!parsed.success) {
    redirectHr('/school/hr', school_id, { error: parsed.error.errors.map((e) => e.message).join(', ') });
  }

  const { error } = await db.from('hr_employees').insert({
    school_id,
    ...parsed.data,
  });

  revalidatePath('/school/hr');
  redirectHr('/school/hr', school_id, error ? { error: error.message } : { saved: '1' });
}

export async function createLeave(formData: FormData) {
  const school_id = field(formData, 'school_id');
  const { db, school } = await requireSchoolPermission(school_id, 'hr.manage', 'mutation');
  assertModuleM12(school.enabled_modules);

  const employee_id = field(formData, 'employee_id');
  const starts_on = field(formData, 'starts_on');
  const ends_on = field(formData, 'ends_on');
  const reason = field(formData, 'reason');

  const dateCheck = validateLeaveDates(starts_on, ends_on);
  if (!dateCheck.valid || !employee_id || reason.length < 2) {
    redirectHr('/school/hr', school_id, { error: dateCheck.reason ?? 'Demande de congé invalide' });
  }

  const { data: existing } = await db
    .from('hr_leaves')
    .select('starts_on, ends_on, status')
    .eq('school_id', school_id)
    .eq('employee_id', employee_id);

  if (hasLeaveOverlap(existing ?? [], starts_on, ends_on)) {
    redirectHr('/school/hr', school_id, { error: 'Chevauchement avec un congé existant' });
  }

  const { error } = await db.from('hr_leaves').insert({
    school_id,
    employee_id,
    starts_on,
    ends_on,
    reason,
    status: 'pending',
  });

  if (!error) {
    await startCircuitInstance(db, school_id, 'rh_conges', `Congé ${starts_on} → ${ends_on} : ${reason.slice(0, 60)}`, null, { employee_id, starts_on, ends_on });
  }

  revalidatePath('/school/hr');
  redirectHr('/school/hr', school_id, error ? { error: error.message } : { saved: '1' });
}

export async function approveLeave(formData: FormData) {
  const school_id = field(formData, 'school_id');
  const id = field(formData, 'id');
  const status = field(formData, 'status');
  if (status !== 'approved' && status !== 'rejected') throw new Error('Décision invalide');
  const { db, user, school } = await requireSchoolPermission(school_id, 'hr.manage', 'mutation');
  assertModuleM12(school.enabled_modules);

  const { error } = await db
    .from('hr_leaves')
    .update({ status, approved_by: user.id })
    .eq('id', id)
    .eq('school_id', school_id)
    .eq('status', 'pending').select('id').single();

  revalidatePath('/school/hr');
  redirectHr('/school/hr', school_id, error ? { error: error.message } : { saved: '1' });
}

export async function createContract(formData: FormData) {
  const school_id = field(formData, 'school_id');
  const { db, user, school } = await requireSchoolPermission(school_id, 'hr.manage', 'mutation');
  assertModuleM12(school.enabled_modules);

  const employee_id = field(formData, 'employee_id');
  const contract_type = field(formData, 'contract_type') as 'CDI' | 'CDD' | 'Vacataire' | 'Stage';
  const starts_on = field(formData, 'starts_on');
  const ends_on = field(formData, 'ends_on') || null;
  let salary_cents = 0;
  try {
    salary_cents = parseMadToCents(field(formData, 'salary_mad'));
  } catch {
    redirectHr('/school/hr/career', school_id, { error: 'Salaire MAD invalide' });
  }

  const { error } = await db.from('hr_contracts').insert({
    school_id,
    employee_id,
    contract_type,
    starts_on,
    ends_on,
    salary_cents,
    currency: 'MAD',
    status: 'active',
    created_by: user.id,
  });

  revalidatePath('/school/hr/career');
  redirectHr('/school/hr/career', school_id, error ? { error: error.message } : { saved: '1' });
}

export async function createPayrollEntry(formData: FormData) {
  const school_id = field(formData, 'school_id');
  const { db, user, school } = await requireSchoolPermission(school_id, 'hr.manage', 'mutation');
  assertModuleM12(school.enabled_modules);

  const employee_id = field(formData, 'employee_id');
  const period_month = Number(field(formData, 'period_month'));
  const period_year = Number(field(formData, 'period_year'));

  let base_salary_cents = 0;
  let allowances_cents = 0;
  let deductions_cents = 0;
  try {
    base_salary_cents = parseMadToCents(field(formData, 'base_salary_mad'));
    allowances_cents = parseMadToCents(field(formData, 'allowances_mad') || '0');
    deductions_cents = parseMadToCents(field(formData, 'deductions_mad') || '0');
  } catch {
    redirectHr('/school/hr/payroll', school_id, { error: 'Montant MAD invalide' });
  }

  const net_salary_cents = computeNetSalaryCents(base_salary_cents, allowances_cents, deductions_cents);

  const { error } = await db.from('hr_payroll').insert({
    school_id,
    employee_id,
    period_month,
    period_year,
    base_salary_cents,
    allowances_cents,
    deductions_cents,
    net_salary_cents,
    status: 'draft',
    created_by: user.id,
  });

  revalidatePath('/school/hr/payroll');
  redirectHr('/school/hr/payroll', school_id, error ? { error: error.message } : { saved: '1' });
}

export async function validatePayrollEntry(formData: FormData) {
  const school_id = field(formData, 'school_id');
  const id = field(formData, 'id');
  const { db, user, school } = await requireSchoolPermission(school_id, 'hr.manage', 'mutation');
  assertModuleM12(school.enabled_modules);

  const { data: row } = await db
    .from('hr_payroll')
    .select('created_by, status')
    .eq('id', id)
    .eq('school_id', school_id)
    .maybeSingle();

  if (!row || row.status !== 'draft') {
    redirectHr('/school/hr/payroll', school_id, { error: 'Bulletin introuvable ou déjà validé' });
  }
  if (row.created_by === user.id) {
    redirectHr('/school/hr/payroll', school_id, { error: 'Auto-validation paie interdite (séparation des tâches)' });
  }

  const { error } = await db
    .from('hr_payroll')
    .update({ status: 'validated', validated_by: user.id, validated_at: new Date().toISOString() })
    .eq('id', id)
    .eq('school_id', school_id)
    .eq('status', 'draft');

  revalidatePath('/school/hr/payroll');
  redirectHr('/school/hr/payroll', school_id, error ? { error: error.message } : { saved: '1' });
}

export async function createQualification(formData: FormData) {
  const school_id = field(formData, 'school_id');
  const { db, user, school } = await requireSchoolPermission(school_id, 'hr.manage', 'mutation');
  assertModuleM12(school.enabled_modules);

  const { error } = await db.from('hr_qualifications').insert({
    school_id,
    employee_id: field(formData, 'employee_id'),
    title: field(formData, 'title'),
    issuer: field(formData, 'issuer'),
    obtained_on: field(formData, 'obtained_on') || null,
    expiry_date: field(formData, 'expiry_date') || null,
    created_by: user.id,
  });

  revalidatePath('/school/hr/qualifications');
  redirectHr('/school/hr/qualifications', school_id, error ? { error: error.message } : { saved: '1' });
}

export async function createRecruitment(formData: FormData) {
  const school_id = field(formData, 'school_id');
  const { db, user, school } = await requireSchoolPermission(school_id, 'hr.manage', 'mutation');
  assertModuleM12(school.enabled_modules);

  const { error } = await db.from('hr_recruitment').insert({
    school_id,
    position_title: field(formData, 'position_title'),
    contract_type: field(formData, 'contract_type') || 'CDI',
    description: field(formData, 'description') || null,
    status: 'open',
    created_by: user.id,
  });

  revalidatePath('/school/hr/recruitment');
  redirectHr('/school/hr/recruitment', school_id, error ? { error: error.message } : { saved: '1' });
}
