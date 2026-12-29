import Link from 'next/link';
import { requireSchoolContext } from '@/lib/school-context';
import { getEffectivePermissionsForUser, hasEffectivePermission } from '@/lib/rbac';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

export const dynamic = 'force-dynamic';

export default async function GovernancePrivacyPage({
  searchParams,
}: {
  searchParams: Promise<{ school?: string }>;
}) {
  const q = await searchParams;
  const ctx = await requireSchoolContext(q.school, undefined, 'read');
  if (!ctx.school) return <p className="p-6">Aucun établissement accessible.</p>;

  const effective = await getEffectivePermissionsForUser(
    ctx.db,
    ctx.school.id,
    ctx.user.id,
    ctx.isPlatformAdmin,
    ctx.isOwner
  );
  const canReadGovernance =
    hasEffectivePermission(effective, 'governance.read') || hasEffectivePermission(effective, 'audit.read');

  if (!canReadGovernance) {
    return (
      <main className="mx-auto max-w-5xl p-6">
        <p className="rounded-lg border border-amber-200 bg-amber-50 p-6 text-sm text-amber-900" role="alert">
          Accès refusé : permission governance.read ou audit.read requise.
        </p>
      </main>
    );
  }

  const schoolName = ctx.school.commercial_name ?? ctx.school.name;
  const schoolQuery = `school=${encodeURIComponent(ctx.school.id)}`;

  const [
    { count: studentCount, error: studentsError },
    { count: guardianCount, error: guardiansError },
    { count: enrollmentCount, error: enrollmentsError },
  ] = await Promise.all([
    ctx.db.from('students').select('id', { count: 'exact', head: true }).eq('school_id', ctx.school.id),
    ctx.db.from('guardians').select('id', { count: 'exact', head: true }).eq('school_id', ctx.school.id),
    ctx.db.from('enrollments').select('id', { count: 'exact', head: true }).eq('school_id', ctx.school.id),
  ]);

  return (
    <div className="mx-auto max-w-6xl space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">Confidentialité</h1>
        <p className="text-sm text-slate-500">
          Inventaire réel des dossiers personnels de {schoolName}. Aucune politique de rétention, aucun consentement
          fictif et aucune attestation de conformité ne sont affichés.
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Modules confidentialité — en construction</CardTitle>
          <CardDescription>
            Les tables `privacy_*` n’existent pas dans `supabase/migrations`. Les scripts `scripts/sql-cto` ne font pas
            partie du schéma appliqué par le dépôt. SEC-PRV-03 et SEC-PRV-04 restent planifiés.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-2 text-sm text-slate-600">
          <p>Non disponibles ici : classification persistée, consentements, calendrier de rétention, journal d’effacement, droits des personnes.</p>
          <p>
            Les dossiers élèves restent gérés dans{' '}
            <Link className="text-teal-700 underline" href={`/school/students?${schoolQuery}`}>
              /school/students
            </Link>
            . Les permissions se consultent dans{' '}
            <Link className="text-teal-700 underline" href={`/school/governance/permissions?${schoolQuery}`}>
              /school/governance/permissions
            </Link>
            .
          </p>
        </CardContent>
      </Card>

      <div className="grid gap-4 md:grid-cols-3">
        <Card>
          <CardHeader>
            <CardTitle>Élèves</CardTitle>
            <CardDescription>Comptage `students` de l’établissement</CardDescription>
          </CardHeader>
          <CardContent className="text-2xl font-semibold">
            {studentsError ? 'Lecture impossible' : (studentCount ?? 0)}
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Responsables</CardTitle>
            <CardDescription>Comptage `guardians` de l’établissement</CardDescription>
          </CardHeader>
          <CardContent className="text-2xl font-semibold">
            {guardiansError ? 'Lecture impossible' : (guardianCount ?? 0)}
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Inscriptions</CardTitle>
            <CardDescription>Comptage `enrollments` de l’établissement</CardDescription>
          </CardHeader>
          <CardContent className="text-2xl font-semibold">
            {enrollmentsError ? 'Lecture impossible' : (enrollmentCount ?? 0)}
          </CardContent>
        </Card>
      </div>

      {(studentsError || guardiansError || enrollmentsError) && (
        <p className="rounded-lg border border-amber-200 bg-amber-50 p-4 text-sm text-amber-900" role="alert">
          Au moins un comptage a été refusé ou a échoué. Le chiffre n’est pas remplacé par une donnée fictive.
          {studentsError ? ` Élèves : ${studentsError.message}.` : ''}
          {guardiansError ? ` Responsables : ${guardiansError.message}.` : ''}
          {enrollmentsError ? ` Inscriptions : ${enrollmentsError.message}.` : ''}
        </p>
      )}
    </div>
  );
}
