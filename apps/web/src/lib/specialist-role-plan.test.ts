import {describe,it,expect} from 'vitest';
import {SPECIALIST_ROLE_PLAN} from './specialist-role-plan';
import {ROLES_WITHOUT_BASE_GRANTS} from './role-reference-catalog';
describe('specialist provisioning plan',()=>{it('covers every missing profile',()=>{expect(SPECIALIST_ROLE_PLAN.map(r=>r.code).sort()).toEqual([...ROLES_WITHOUT_BASE_GRANTS].sort());});it('does not propose broad logistics or wildcard grants',()=>{for(const r of SPECIALIST_ROLE_PLAN){expect([...r.read,...r.write]).not.toContain('*');expect([...r.read,...r.write]).not.toContain('logistics.manage');expect(r.blockedBy.length).toBeGreaterThan(0);}});});
