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
  const definition = field(formData,'definition_id');
  const substitute = field(formData,'substitute_user_id');
  const fail = () => redirect('/school/governance/workflows?school='+encodeURIComponent(school_id)+'&error=invalid_assignment');
  const {data:owned} = await db.from('workflow_definitions').select('id').eq('id',definition).eq('school_id',school_id).maybeSingle();
  if (!owned) return fail();
  const roleIds = [...new Set([executor_role_id,validator_role_id].filter(Boolean))];
  if (roleIds.length) {
    const {data:local} = await db.from('school_roles').select('id').eq('school_id',school_id).in('id',roleIds);
    if (local?.length!==roleIds.length) return fail();
  }
  if (substitute) {
    const {data:active} = await db.from('memberships').select('user_id').eq('school_id',school_id)
      .eq('user_id',substitute).eq('status','active').limit(1).maybeSingle();
    if (!active) return fail();
  }
  const uuidOrNull = (v: string) => (z.string().uuid().safeParse(v).success ? v : null);
  const delayRaw = field(formData, 'delay_hours');
  const delay_hours = delayRaw === '' ? null : Math.max(0, Math.min(24 * 30, parseInt(delayRaw, 10) || 0));
  const { data:updated,error } = await db
    .from('workflow_steps')
    .update({
      executor_role_id: uuidOrNull(executor_role_id),
      validator_role_id: uuidOrNull(validator_role_id),
      substitute_user_id: uuidOrNull(field(formData, 'substitute_user_id')),
      delay_hours,
    })
    .eq('id', step_id).eq('definition_id',definition).select('id').maybeSingle();
  revalidatePath('/school/governance/workflows');
  redirect(`/school/governance/workflows?school=${encodeURIComponent(school_id)}${error || !updated ? '&error=update_failed' : '&saved=1'}`);
}

/**
 * SF003-L06 : exécution d'un circuit.
 * Démarre une instance sur l'étape 1 de la définition (version active la plus récente),
 * puis avance étape par étape ; chaque transition écrit une ligne notifications_log
 * pour l'exécutant de l'étape suivante. Aucun rôle n'est codé en dur : les responsables
 * viennent de la définition configurée par l'école.
 */
export async function startWorkflowInstance(formData: FormData) {
  const school_id = field(formData, 'school_id');
  const definition_id = field(formData, 'definition_id');
  const subject = field(formData, 'subject');
  const { db, user } = await requireSchoolPermission(school_id, 'settings.write', 'mutation');
  const { data: def } = await db
    .from('workflow_definitions')
    .select('id, version, label')
    .eq('id', definition_id)
    .eq('is_active',true)
    .eq('school_id', school_id)
    .maybeSingle();
  if (!def) redirect(`/school/governance/workflows?school=${encodeURIComponent(school_id)}&error=definition_not_found`);
  const {data:first} = await db.from('workflow_steps').select('id').eq('definition_id',def.id).eq('step_order',1).maybeSingle();
  if (!first) redirect('/school/governance/workflows?school='+encodeURIComponent(school_id)+'&error=missing_step');
  const { data: inst, error } = await db
    .from('workflow_instances')
    .insert({ school_id, definition_id: def.id, definition_version: def.version, started_by: user.id, subject: subject || def.label })
    .select('id')
    .single();
  if (error || !inst) redirect(`/school/governance/workflows?school=${encodeURIComponent(school_id)}&error=start_failed`);
  await notifyStep(db, school_id, def.id, 1, `Circuit démarré : ${subject || def.label}`);
  revalidatePath('/school/governance/workflows');
  redirect(`/school/governance/workflows?school=${encodeURIComponent(school_id)}&saved=instance_started`);
}

export async function advanceWorkflowInstance(formData: FormData) {
  const school_id = field(formData, 'school_id');
  const instance_id = field(formData, 'instance_id');
  const { db, user } = await requireSchoolPermission(school_id, 'settings.write', 'mutation');
  const { data: inst } = await db
    .from('workflow_instances')
    .select('id, definition_id, current_step_order, status, subject')
    .eq('id', instance_id)
    .eq('school_id', school_id)
    .maybeSingle();
  if (!inst || inst.status !== 'running' || String(inst.current_step_order)!==field(formData,'expected_step')) redirect(`/school/governance/workflows?school=${encodeURIComponent(school_id)}&error=instance_not_running`);
  const { data: steps, error:stepError } = await db
    .from('workflow_steps')
    .select('step_order')
    .eq('definition_id', inst.definition_id)
    .order('step_order');
  const orders = (steps ?? []).map((s) => s.step_order);
  if (stepError || !orders.includes(inst.current_step_order)) redirect('/school/governance/workflows?school='+encodeURIComponent(school_id)+'&error=missing_step');
  const next = orders.find((o) => o > inst.current_step_order);
  const patch = next
    ? { current_step_order: next, updated_at: new Date().toISOString() }
    : { status: 'completed', completed_at: new Date().toISOString(), updated_at: new Date().toISOString() };
  const { data:changed,error } = await db.from('workflow_instances').update(patch)
    .eq('id', instance_id).eq('school_id', school_id).eq('status','running')
    .eq('current_step_order',inst.current_step_order).select('id').maybeSingle();
  if (!error && changed) {
    await notifyStep(db, school_id, inst.definition_id, next ?? inst.current_step_order, next ? `Étape ${next} : ${inst.subject ?? ''}` : `Circuit terminé : ${inst.subject ?? ''}`);
    void user;
  }
  revalidatePath('/school/governance/workflows');
  redirect(`/school/governance/workflows?school=${encodeURIComponent(school_id)}${error || !changed ? '&error=advance_failed' : '&saved=step_advanced'}`);
}

async function notifyStep(db: Awaited<ReturnType<typeof requireSchoolPermission>>['db'], school_id: string, definition_id: string, step_order: number, message: string) {
  const { data: step } = await db
    .from('workflow_steps')
    .select('executor_user_id, executor_role_id, notify_channels')
    .eq('definition_id', definition_id)
    .eq('step_order', step_order)
    .maybeSingle();
  const recipient = step?.executor_user_id ?? null;
  if (!recipient) return;
  await db.from('notifications_log').insert({
    school_id,
    type: 'info',
    channel: step?.notify_channels?.[0] ?? 'in_app',
    delivery_status: 'queued',
    recipient_user_id: recipient,
    message,
    idempotency_key: `wf-${definition_id}-${step_order}-${Date.now()}`,
  });
}
