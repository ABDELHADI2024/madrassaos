import { createClient } from '@supabase/supabase-js';
import { timingSafeEqual } from 'node:crypto';
import { isQuietHour } from '@sms-pro/domain';
export const runtime='nodejs';
export async function POST(request: Request) {
 const secret=process.env.PH4_SANDBOX_WORKER_SECRET;
 const url=process.env.NEXT_PUBLIC_SUPABASE_URL;
 const key=process.env.SUPABASE_SERVICE_ROLE_KEY;
 if(process.env.PH4_NOTIFICATION_SANDBOX!=='true'||!secret||secret.length<32||url!=='https://jnqxiggbzpbrbuydvlwf.supabase.co'||!key) return new Response(null,{status:503});
 const actual=Buffer.from(request.headers.get('authorization')??'');
 const expected=Buffer.from('Bearer '+secret);
 if(actual.length!==expected.length||!timingSafeEqual(actual,expected)) return new Response(null,{status:401});
 const db=createClient(url,key,{auth:{persistSession:false,autoRefreshToken:false}});
 const rows=await db.from('ph4_notification_outbox').select('id,school_id,recipient_user_id').eq('status','pending').lte('available_at',new Date().toISOString()).order('available_at').limit(50);
 if(rows.error) return Response.json({error:'QUEUE_READ_FAILED'},{status:500});
 const counts:Record<string,number>={};
 for(const row of rows.data??[]){
 const pref=await db.from('mobile_notification_preferences').select('quiet_hours_start,quiet_hours_end').eq('school_id',row.school_id).eq('user_id',row.recipient_user_id).maybeSingle();
 if(pref.error){counts.error=(counts.error??0)+1;continue;}
 const now=new Intl.DateTimeFormat('en-GB',{timeZone:'Africa/Casablanca',hour:'2-digit',minute:'2-digit',hourCycle:'h23'}).format(new Date());
 const result=await db.rpc('ph4_sandbox_process',{p_id:row.id,p_quiet:isQuietHour(now,pref.data?.quiet_hours_start??null,pref.data?.quiet_hours_end??null)});
 const outcome=result.error?'error':String(result.data);
 counts[outcome]=(counts[outcome]??0)+1;
 }
 return Response.json({sandbox:true,counts},{status:counts.error?500:200});
}
