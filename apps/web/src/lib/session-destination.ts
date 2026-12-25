// Only use identifiers resolved by the server from active affiliations.
export function sessionDestination(session: {
  code:string; schoolId:string|null; groupId:string|null; landingRoute:string|null
}):string|null {
  const {code,schoolId,groupId,landingRoute}=session;
  if(code==='unknown') return null;
  if(code==='platform') return '/platform';
  if(code.startsWith('group_')) return groupId ? '/group?group='+encodeURIComponent(groupId) : '/group';
  const suffix=schoolId ? '?school='+encodeURIComponent(schoolId) : '';
  if(['teacher','student','parent'].includes(code)) return '/portal/'+code+suffix;
  // Never follow a saved login URL, root alias or external destination.
  const path=landingRoute?.split(/[?#]/)[0];
  const safe=path && /^\/school\/[a-zA-Z0-9_-]+(?:\/[a-zA-Z0-9_-]+)*$/.test(path);
  return (safe ? path : '/school/dashboard')+suffix;
}
