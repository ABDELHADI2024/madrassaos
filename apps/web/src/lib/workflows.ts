import type { SupabaseClient } from '@supabase/supabase-js';

/**
 * Déclenchement automatique des circuits métier (SF003-L06 suite).
 * Appelé par les actions métier existantes après leur écriture principale :
 * - crée une instance du circuit configuré (définition active la plus récente),
 * - notifie l'exécutant de l'étape 1 via notifications_log (idempotent par clé).
 * Échec silencieux : un circuit ne doit jamais faire échouer l'action métier.
 */
export async function startCircuitInstance(
  db: SupabaseClient,
  schoolId: string,
  code: string,
  subject: string,
  startedBy: string | null,
  context: Record<string, unknown> = {},
  options: { completed?: boolean } = {},
): Promise<string | null> {
  try {
    const { data: def } = await db
      .from('workflow_definitions')
      .select('id, version')
      .eq('school_id', schoolId)
      .eq('code', code)
      .eq('is_active', true)
      .order('version', { ascending: false })
      .limit(1)
      .maybeSingle();
    if (!def) return null;
    const { data: inst, error } = await db
      .from('workflow_instances')
      .insert({
        school_id: schoolId, definition_id: def.id, definition_version: def.version, started_by: startedBy ?? (await db.auth.getUser()).data.user?.id, subject, context,
        ...(options.completed ? { status: 'completed', completed_at: new Date().toISOString() } : {}),
      })
      .select('id')
      .single();
    if (error || !inst) return null;
    const { data: step } = await db
      .from('workflow_steps')
      .select('executor_user_id, notify_channels')
      .eq('definition_id', def.id)
      .eq('step_order', 1)
      .maybeSingle();
    if (step?.executor_user_id) {
      await db.from('notifications_log').insert({
        school_id: schoolId,
        type: 'info',
        channel: step.notify_channels?.[0] ?? 'in_app',
        delivery_status: 'queued',
        recipient_user_id: step.executor_user_id,
        message: `Circuit ${code} démarré : ${subject}`,
        idempotency_key: `wf-start-${inst.id}`,
      });
    }
    return inst.id;
  } catch {
    return null;
  }
}
