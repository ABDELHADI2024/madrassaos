import Link from 'next/link';
import {requireSchoolPermission} from '@/lib/rbac';

export default async function Governance({searchParams}:{searchParams:Promise<{school?:string}>}) {
  const {school}=await requireSchoolPermission((await searchParams).school,'settings.write','read');
  const sections={roles:'Rôles et responsabilités',memberships:'Affectations',delegations:'Délégations',permissions:'Permissions',workflows:'Circuits métier',approvals:'Validations',org:'Organisation',security:'Sécurité',privacy:'Confidentialité',audit:'Journal',features:'Fonctionnalités'};
  return <main className="mx-auto max-w-5xl space-y-6 p-6">
    <h1 className="text-2xl font-bold">Gouvernance · {school.commercial_name||school.name}</h1>
    <nav className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">{Object.entries(sections).map(([key,label])=>
      <Link className="rounded-xl border bg-white p-5 font-semibold text-teal-800 hover:bg-teal-50" key={key} href={'/school/governance/'+key+'?school='+school.id}>{label}</Link>)}</nav>
  </main>;
}
