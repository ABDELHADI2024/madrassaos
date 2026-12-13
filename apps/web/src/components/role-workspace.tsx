import Link from 'next/link';
import { ROLE_WORKSPACES, workspaceLinks, type DashboardRole } from '@/lib/role-workspaces';
export function RoleWorkspace({role, schoolId, yearId, permissions, disabledRoutes, metrics}: {
  role: DashboardRole; schoolId:string; yearId?:string; permissions:string[]; disabledRoutes:string[];
  metrics: {label:string;value:string;permission:string;href:string}[];
}) {
  const allowed=(p:string)=>permissions.includes('*') || permissions.includes(p);
  const visible=(href:string)=>!disabledRoutes.some(route=>href===route || href.startsWith(route+'/'));
  const links=workspaceLinks(role,allowed,disabledRoutes);
  const qs=new URLSearchParams({school:schoolId,...(yearId?{year:yearId}:{})}).toString();
  const config=ROLE_WORKSPACES[role];
  return <section className="space-y-5" aria-label={config.title}>
    <header><p className="text-xs font-semibold uppercase tracking-wider text-[#087F78]">Espace métier</p><h2 className="mt-1 text-2xl font-semibold text-[#10243A]">{config.title}</h2><p className="mt-1 text-sm text-slate-600">{config.description}</p></header>
    <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
      {metrics.filter(m=>allowed(m.permission)&&visible(m.href)).map(m=><Link key={m.label} href={m.href+'?'+qs} className="rounded-xl border border-[#DCE4ED] bg-white p-5 shadow-sm hover:border-[#087F78]"><p className="text-sm text-slate-600">{m.label}</p><p className="mt-2 text-3xl font-semibold text-[#087F78]">{m.value}</p></Link>)}
    </div>
    <div className="rounded-xl border border-[#DCE4ED] bg-white p-5"><h3 className="font-semibold text-[#10243A]">Accès métier</h3><div className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">{links.map(link=><Link key={link.href} href={link.href+'?'+qs} className="rounded-lg border border-[#DCE4ED] p-3 text-sm font-medium hover:bg-[#F4F7FB]">{link.label} →</Link>)}</div>{links.length===0&&<p className="mt-2 text-sm text-slate-500">Aucun accès métier autorisé.</p>}</div>
  </section>;
}
