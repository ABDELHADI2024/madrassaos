'use server';
import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';
import { FEATURE_CATALOG } from '@sms-pro/types';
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
  const { error } = await db.from('school_feature_settings').upsert(
    { school_id, feature_id, enabled, updated_by: user.id, updated_at: new Date().toISOString() },
    { onConflict: 'school_id,feature_id' },
  );
  revalidatePath('/school/governance/features');
  redirect(`/school/governance/features?school=${encodeURIComponent(school_id)}${error ? '&error=toggle_failed' : '&saved=1'}`);
}
