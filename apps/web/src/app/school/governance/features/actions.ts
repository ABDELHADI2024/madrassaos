'use server';
import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';
import { FEATURE_CATALOG, featureDependenciesOf } from '@sms-pro/types';
import { requireSchoolPermission } from '@/lib/rbac';

const field = (f: FormData, k: string) => String(f.get(k) ?? '').trim();

/** SF003-L04 : activation/désactivation persistée d'une fonctionnalité (contrôle serveur settings.write). */
export async function toggleFeature(formData: FormData) {
  const school_id = field(formData, 'school_id');
  const feature_id = field(formData, 'feature_id');
  const enabled = field(formData, 'enabled') === 'true';
  const feature = FEATURE_CATALOG.find((f) => f.id === feature_id);
  if (!feature) redirect(`/school/governance/features?school=${encodeURIComponent(school_id)}&error=unknown_feature`);
  const { db, user } = await requireSchoolPermission(school_id, 'settings.write', 'mutation');

  // Dépendances explicites : activation refusée sans prérequis, désactivation refusée si des fonctionnalités actives en dépendent.
  const { data: settings } = await db.from('school_feature_settings').select('feature_id, enabled').eq('school_id', school_id);
  const disabled = new Set((settings ?? []).filter((s) => !s.enabled).map((s) => s.feature_id));
  if (enabled) {
    const missing = featureDependenciesOf(feature_id).filter((dep) => disabled.has(dep));
    if (missing.length > 0) redirect(`/school/governance/features?school=${encodeURIComponent(school_id)}&error=dependency_missing:${missing.join(',')}`);
  } else {
    const dependents = FEATURE_CATALOG
      .filter((f) => featureDependenciesOf(f.id).includes(feature_id))
      .map((f) => f.id)
      .filter((id) => !disabled.has(id));
    if (dependents.length > 0) redirect(`/school/governance/features?school=${encodeURIComponent(school_id)}&error=dependency_conflict:${dependents.join(',')}`);
  }
  const { error } = await db.from('school_feature_settings').upsert(
    { school_id, feature_id, enabled, updated_by: user.id, updated_at: new Date().toISOString() },
    { onConflict: 'school_id,feature_id' },
  );
  revalidatePath('/school/governance/features');
  redirect(`/school/governance/features?school=${encodeURIComponent(school_id)}${error ? '&error=toggle_failed' : '&saved=1'}`);
}
