import {it,expect} from 'vitest';
import {sessionDestination} from './session-destination';
const sample={schoolId:'school-2',groupId:'group-1',landingRoute:'/'};
const roles=['platform','group_owner','group_director','group_pedagogy','group_finance','group_administration','group_auditor','group_secretary','owner','director','pedagogic_director','finance','school_admin','secretary','admissions','hr','communication','surveillant.general','surveillant','teacher','staff','transport','canteen','librarian','nurse','parent','student'];
roles.forEach((code,i)=>{
  it('R'+String(i+1).padStart(2,'0')+' '+code+' simulated landing',()=>{
    const expected=i===0?'/platform':i<8?'/group?group=group-1':
      ([19,25,26].includes(i)?'/portal/'+code:'/school/dashboard')+'?school=school-2';
    expect(sessionDestination({...sample,code})).toBe(expected);
  });
});
it.each(['/auth/continue','//example.invalid','/school/../auth/login','/school/%2e%2e/auth','/'])('avoids %s',landingRoute=>{
  expect(sessionDestination({...sample,code:'director',landingRoute})).toBe('/school/dashboard?school=school-2');
});
it('keeps current school over a stale URL',()=>{
 expect(sessionDestination({...sample,code:'finance',landingRoute:'/school/finance?school=old'})).toBe('/school/finance?school=school-2');
});
it('retains pending invitation handling',()=>expect(sessionDestination({...sample,code:'unknown'})).toBeNull());
