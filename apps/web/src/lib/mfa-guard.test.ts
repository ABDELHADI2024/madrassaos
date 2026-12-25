import {expect,it} from 'vitest';
import {needsMfaChallenge} from './mfa-guard';
it.each([[null,true],['aal1',true],['aal2',false]] as const)('MFA with unresolved permissions and assurance %s',async(level,expected)=>{
 const client={auth:{mfa:{getAuthenticatorAssuranceLevel:async()=>({data:level?{currentLevel:level}:null})}},rpc:async()=>({error:{message:'unavailable'},data:null})};
 expect(await needsMfaChallenge(client as unknown as Parameters<typeof needsMfaChallenge>[0],'test')).toBe(expected);
});

it.each([
  ['schools', true], ['school_groups', true], ['group_memberships', true],
  ['unavailable', true], ['none', false],
] as const)('checks direct ownership and group mandates before exemption (%s)',async (source,expected)=>{
  const client = {
    auth:{mfa:{getAuthenticatorAssuranceLevel:async()=>({data:{currentLevel:'aal1',nextLevel:'aal1'}})}},
    rpc:async()=>({data:false}),
    from:(name:string)=>({
      select(){return this;},eq(){return this;},in(){return this;},limit(){return this;},
      data: name===source ? [{id:'test'}] : [],
      error: source==='unavailable' && name==='schools' ? new Error('offline') : null,
    }),
  };
  expect(await needsMfaChallenge(client as unknown as Parameters<typeof needsMfaChallenge>[0],'test')).toBe(expected);
});
