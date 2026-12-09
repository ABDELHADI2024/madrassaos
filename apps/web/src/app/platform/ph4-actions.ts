'use server';
import { createSupabaseServerClient } from '@/lib/supabase/server';
import { redirect } from 'next/navigation';
import { revalidatePath } from 'next/cache';
import { z } from 'zod';
export async function manageSaasLifecycle(form: FormData) {
 const db=await createSupabaseServerClient();
 const {data:{user}}=await db.auth.getUser();
 const admin=await db.rpc('is_platform_admin');
 if(!user||admin.error||admin.data!==true) redirect('/auth/login');
 const id=z.string().uuid().parse(form.get('subscription_id'));
 const op=z.enum(['renew','suspend']).parse(form.get('operation'));
 const result=op==='renew'?await db.rpc('ph4_saas_renew',{p_subscription:id,p_agreement:z.string().uuid().parse(form.get('agreement_id'))}):await db.rpc('ph4_saas_suspend_overdue',{p_subscription:id});
 revalidatePath('/platform');
 redirect('/platform?'+(result.error?'error=PH4_LIFECYCLE':'saved=PH4_LIFECYCLE'));
}
