// UI visibility only. Server actions and RLS remain authoritative.
export const NAVIGATION_PERMISSIONS: Readonly<Record<string,string>> = {
 '/school/dashboard':'', '/school/catalog':'settings.read', '/school/workspace':'students.read',
 '/school/admissions':'admissions.read', '/school/students':'students.read',
 '/school/academics':'academics.read', '/school/attendance':'attendance.read',
 '/school/grades':'grades.read', '/school/homework':'homework.read', '/school/discipline':'discipline.read',
 '/school/finance':'finance.read', '/school/logistics/library':'library.read', '/school/logistics/transport':'transport.read', '/school/logistics/canteen':'canteen.read', '/school/logistics/infirmary':'health.read', '/school/logistics':'logistics.read',
 '/school/communication':'communication.read', '/school/hr':'hr.read',
 '/school/documents':'documents.read', '/school/massar':'massar.read',
 '/school/year-transition':'academics.manage', '/school/settings/branding':'settings.read',
 '/school/governance':'governance.read', '/school/governance/roles':'roles.read',
 '/school/governance/memberships':'memberships.read', '/school/governance/delegations':'delegations.read',
 '/school/governance/approvals':'approvals.read', '/school/governance/features':'settings.write',
 '/school/governance/workflows':'settings.write',
};
export function navigationAllowed(href:string, permissions:readonly string[]):boolean {
 if (!href.startsWith('/school/')) return true;
 const prefix=Object.keys(NAVIGATION_PERMISSIONS).filter(p=>href===p||href.startsWith(p+'/')).sort((a,b)=>b.length-a.length)[0];
 if (!prefix) return false;
 const required=NAVIGATION_PERMISSIONS[prefix];
 return required !== undefined && (required === '' || permissions.includes('*') || permissions.includes(required));
}
