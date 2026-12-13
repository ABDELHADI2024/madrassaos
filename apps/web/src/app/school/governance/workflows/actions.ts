'use server';
import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';
import { z } from 'zod';
import { requireSchoolPermission } from '@/lib/rbac';

const field = (f: FormData, k: string) => String(f.get(k) ?? '').trim();

/** SF003-L06 : le propriétaire choisit l'exécutant/validateur de chaque étape (rôle ou personne). */
export async function updateWorkflowStep(formData: FormData) {
  const school_id = field(formData, 'school_id');
  const step_id = field(formData, 'step_id');
  const executor_role_id = field(formData, 'executor_role_id');
  const validator_role_id = field(formData, 'validator_role_id');
  if (!z.string().uuid().safeParse(step_id).success) {
    redirect(`/school/governance/workflows?school=${encodeURIComponent(school_id)}&error=invalid_step`);
  }
  const { db } = await requireSchoolPermission(school_id, 'settings.write', 'mutation');
  const uuidOrNull = (v: string) => (z.string().uuid().safeParse(v).success ? v : null);
  const { error } = await db
    .from('workflow_steps')
    .update({
      executor_role_id: uuidOrNull(executor_role_id),
      validator_role_id: uuidOrNull(validator_role_id),
    })
    .eq('id', step_id);
  revalidatePath('/school/governance/workflows');
  redirect(`/school/governance/workflows?school=${encodeURIComponent(school_id)}${error ? '&error=update_failed' : '&saved=1'}`);
}
