import {describe,expect,it,vi} from 'vitest';
import {requireSchoolPermission} from '@/lib/rbac';
import {advanceWorkflowInstance} from './actions';

vi.mock('@/lib/rbac',()=>({requireSchoolPermission:vi.fn()}));
vi.mock('next/navigation',()=>({redirect:(url:string)=>{throw new Error(url);}}));
vi.mock('next/cache',()=>({revalidatePath:vi.fn()}));

describe('Workflow transition guards',()=>{
  it.each([
    ['stale', 'instance_not_running'],['unavailable','missing_step'],
    ['concurrent','advance_failed'],['valid','step_advanced'],
  ])('%s transition',async (scenario,outcome)=>{
    const form=new FormData();
    form.set('school_id','school');
    form.set('instance_id','instance');
    form.set('expected_step',scenario==='stale'?'2':'1');
    const filters:Record<string,unknown>={};
    const update=vi.fn();
    const notify=vi.fn();
    const db={from(table:string){
      let writing=false;
      return {
        select(){return this;},
        eq(key:string,value:unknown){if(writing) filters[key]=value;return this;},
        update(patch:unknown){writing=true;update(patch);return this;},
        insert:notify,
        order:async()=>scenario==='unavailable'?{data:null,error:{}}:{data:[{step_order:1},{step_order:2}]},
        maybeSingle:async()=>{
          if(writing) return {data:scenario==='concurrent'?null:{id:'instance'}};
          if(table==='workflow_steps') return {data:{executor_user_id:'recipient'}};
          return {data:{current_step_order:1,definition_id:'def',status:'running'}};
        },
      };
    }};
    vi.mocked(requireSchoolPermission).mockResolvedValue({db,user:{id:'user'}} as unknown as Awaited<ReturnType<typeof requireSchoolPermission>>);
    await expect(advanceWorkflowInstance(form)).rejects.toThrow(outcome);
    if(['stale','unavailable'].includes(scenario)) expect(update).not.toHaveBeenCalled();
    else {
      expect(filters).toMatchObject({school_id:'school',id:'instance',status:'running',current_step_order:1});
      expect(update).toHaveBeenCalledWith(expect.objectContaining({current_step_order:2}));
    }
    expect(notify).toHaveBeenCalledTimes(scenario==='valid'?1:0);
  });
});
