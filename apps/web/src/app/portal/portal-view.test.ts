import {describe,expect,it,vi} from 'vitest';
import {PortalView} from './portal-view';
import {requireSchoolContext} from '@/lib/school-context';
import {getParentPortalContext} from './parent/lib';
vi.mock('@/lib/school-context',()=>({requireSchoolContext:vi.fn()}));
vi.mock('./parent/lib',()=>({getParentPortalContext:vi.fn()}));
describe('Access to portal sections',()=>{
  it('does not read data for an unauthorized child',async()=>{
    const from=vi.fn();
    vi.mocked(getParentPortalContext).mockResolvedValue({db:{from},unauthorizedRequest:true,selectedChild:{id:'fallback'}} as unknown as Awaited<ReturnType<typeof getParentPortalContext>>);
    await PortalView({role:'parent',view:'documents',query:{student:'other'}});
    expect(from).not.toHaveBeenCalled();
  });
  it('rejects a different school before reading records',async()=>{
    const from=vi.fn();
    vi.mocked(requireSchoolContext).mockResolvedValue({db:{from},school:{id:'a'}} as unknown as Awaited<ReturnType<typeof requireSchoolContext>>);
    await PortalView({role:'student',view:'grades',query:{school:'b'}});
    expect(from).not.toHaveBeenCalled();
  });
  it('restricts notifications to the selected school and child',async()=>{
    const q={select:vi.fn().mockReturnThis(),eq:vi.fn().mockReturnThis(),order:vi.fn().mockReturnThis(),limit:vi.fn().mockResolvedValue({data:[]})};
    const from=vi.fn().mockReturnValue(q);
    vi.mocked(getParentPortalContext).mockResolvedValue({db:{from},selectedChild:{id:'child',school_id:'school'}} as unknown as Awaited<ReturnType<typeof getParentPortalContext>>);
    await PortalView({role:'parent',view:'notifications',query:{student:'child'}});
    expect(q.eq).toHaveBeenCalledWith('school_id','school');
    expect(q.eq).toHaveBeenCalledWith('student_id','child');
  });
});
