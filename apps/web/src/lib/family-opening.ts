import type { createSupabaseServerClient } from '@/lib/supabase/server';

export async function isFamilyPortalOpen(
  db: Awaited<ReturnType<typeof createSupabaseServerClient>>,
  schoolId: string,
): Promise<boolean> {
  const { data, error } = await db.rpc('school_families_available', { p_school: schoolId });
  return !error && data === true;
}
