import {expect,it} from 'vitest';
import {needsMfaChallenge} from './mfa-guard';
it.each([[null,true],['aal1',true],['aal2',false]] as const)('MFA with unresolved permissions and assurance %s',async(level,expected)=>{
 const client={auth:{mfa:{getAuthenticatorAssuranceLevel:async()=>({data:level?{currentLevel:level}:null})}},rpc:async()=>({error:{message:'unavailable'},data:null})};
 expect(await needsMfaChallenge(client as unknown as Parameters<typeof needsMfaChallenge>[0],'test')).toBe(expected);
});
