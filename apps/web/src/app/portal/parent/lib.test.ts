import {it,expect,vi} from 'vitest';
import {getParentPortalContext} from './lib';
vi.mock('@/lib/supabase/server',()=>({
 createSupabaseServerClient: async()=>({
  auth:{getUser:async()=>({data:{user:{id:'parent'}}})},
  from:(table:string)=>({select:()=>table==='guardians'?
    {eq:async()=>({data:[{id:'ga',school_id:'A'},{id:'gb',school_id:'B'}]})}:
    {in:async()=>({data:['a','b','c','d','e'].map(id=>{
       const school=id==='a'?'A':'B';
       return {guardian_id:['a','c'].includes(id)?'ga':'gb',school_id:id==='d'?'A':school,
        students:{id,school_id:school,is_active:id!=='e',first_name:id,last_name:id}};
    })})}})
 })
}));
it('choisit le dossier de la deuxième école et écarte les liens incohérents ou inactifs',async()=>{
 const ctx=await getParentPortalContext(undefined,'B');
 expect(ctx.children.map(c=>c.id)).toEqual(['a','b']);
 expect(ctx.selectedChild?.id).toBe('b');
});
it.each([['a','B'],['b','A'],['x',undefined],[undefined,'C']])('aucun repli pour %s dans %s',async(id,school)=>{
 expect((await getParentPortalContext(id,school)).selectedChild).toBeNull();
});
