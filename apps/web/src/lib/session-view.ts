import { createSupabaseServerClient } from '@/lib/supabase/server';
export async function getSessionView() {
  if (!process.env.NEXT_PUBLIC_SUPABASE_URL || !process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY) return null;
  const db = await createSupabaseServerClient();
  const { data: { user } } = await db.auth.getUser();
  if (!user) return null;
  const [admin, profile, schools, memberships] = await Promise.all([
    db.rpc('is_platform_admin'),
    db.from('profiles').select('full_name,role').eq('id',user.id).maybeSingle(),
    db.from('schools').select('id,name,commercial_name,owner_user_id').order('name'),
    db.from('memberships').select('school_id,school_roles(code,label)').eq('user_id',user.id).eq('status','active'),
  ]);
  const school = schools.data?.[0];
  const membership = memberships.data?.find(m=>m.school_id===school?.id);
  const raw = membership?.school_roles as unknown as {code:string;label:string}|{code:string;label:string}[]|null;
  const role = Array.isArray(raw)?raw[0]:raw;
  const isAdmin = !admin.error && admin.data === true;
  const code = isAdmin?'platform':school?.owner_user_id===user.id?'owner':role?.code??'unknown';
  return { name:profile.data?.full_name || user.email || 'Compte', schoolName:school?.commercial_name || school?.name || 'MadrassaOS', code, label:isAdmin?'Super Admin SaaS':code==='owner'?'Propriétaire / Fondateur':role?.label??'Affectation à vérifier' };
}
export type SessionView = Awaited<ReturnType<typeof getSessionView>>;
