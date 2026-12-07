import { requireSchoolContext } from '@/lib/school-context';
import { getEffectivePermissionsForUser, hasEffectivePermission, requireSchoolPermission } from '@/lib/rbac';
import { requireSchoolModule } from '@/lib/module-guard';
import { redirect } from 'next/navigation';

import * as React from 'react';
import * as XLSX from 'xlsx';
import { formatMinimizedStudentExport, previewMassarImport, neutralizeSpreadsheetCell } from '@sms-pro/domain';
import type { Enrollment, Student } from '@sms-pro/types';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';

export const dynamic = 'force-dynamic';

export default async function MassarPage({
  searchParams,
}: {
  searchParams: Promise<{ school?: string }>;
}) {
  const q = await searchParams;
  const { db, user, school, isPlatformAdmin, isOwner } = await requireSchoolContext(q.school, undefined, 'read');
  if (!school) return <p className="p-6">Aucun établissement accessible.</p>;

  await requireSchoolModule('M11', q.school);

  const effective = await getEffectivePermissionsForUser(db, school.id, user.id, isPlatformAdmin, isOwner);
  const canReadStudents = hasEffectivePermission(effective, 'students.read');

  if (!canReadStudents) {
    return <p className="p-6 text-red-800">Accès refusé : permission students.read requise.</p>;
  }

  const [studentsResult, enrollmentsResult] = await Promise.all([
    db.from('students').select('*').eq('school_id', school.id).order('student_number', { ascending: true }).limit(200),
    db.from('enrollments').select('*').eq('school_id', school.id).limit(200),
  ]);

  const students: Student[] = (studentsResult.data ?? []) as Student[];
  const enrollments: Enrollment[] = (enrollmentsResult.data ?? []) as Enrollment[];

  const [exportStatus, setExportStatus] = React.useState<string | null>(null);
  const [loading, setLoading] = React.useState(false);
  const [preview, setPreview] = React.useState<{
    validRows: number;
    errors: number;
    canCommit: boolean;
    errorList: { rowNumber: number; code: string; message: string }[];
  } | null>(null);

  const handleExportXlsx = async () => {
    if (students.length === 0) {
      setExportStatus('Aucune donnée élève à exporter.');
      return;
    }
    setLoading(true);
    try {
      const rows = formatMinimizedStudentExport(students, enrollments, 'y-2026', '2026-2027');
      const ws = XLSX.utils.json_to_sheet(rows);
      const wb = XLSX.utils.book_new();
      XLSX.utils.book_append_sheet(wb, ws, 'Effectifs_2026_2027');
      XLSX.writeFile(wb, 'MadrassaOS-Export-v1-2026-2027.xlsx');
      setExportStatus(`Export XLSX généré (${rows.length} lignes, 7 colonnes minimisées, formules neutralisées).`);
    } finally {
      setLoading(false);
    }
  };

  const handlePreviewImport = () => {
    const demoRows = [
      { rowNumber: 2, externalId: 'EXT-00142', massarCode: 'M130459812', firstName: 'Youssef', lastName: 'Alami', classCode: '6A', parentRef: 'PAR-01' },
      { rowNumber: 3, externalId: '', massarCode: '', firstName: 'Inconnu', lastName: 'Test', classCode: '6A', parentRef: 'PAR-02' },
    ];
    const existing = new Map(
      students
        .map((s) => [s.externalId ?? '', { parentRef: null as string | null }] as const)
        .filter(([extId]) => extId.length > 0)
    );
    const result = previewMassarImport(demoRows, existing, 'partial');
    setPreview({
      validRows: result.validRows.length,
      errors: result.errors.length,
      canCommit: result.canCommit,
      errorList: result.errors,
    });
  };

  return (
    <div className="mx-auto max-w-6xl space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">Import / Export Massar &amp; Excel Natif (M11)</h1>
        <p className="text-sm text-slate-500">
          Modèle `MadrassaOS-Export-v1` (7 colonnes minimisées, typage texte `@`, neutralisation `=+-@`). Aucune API Massar supposée.
        </p>
      </div>

      <Card>
        <CardHeader>
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <CardTitle>Export XLSX natif minimisé (C06-2C V2)</CardTitle>
              <CardDescription>Exclut emails, téléphones, dates de naissance, santé, finances et notes.</CardDescription>
            </div>
            <Button onClick={handleExportXlsx} disabled={loading}>
              {loading ? 'Génération…' : 'Télécharger XLSX natif'}
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          {exportStatus && (
            <p className="mb-3 rounded-lg bg-emerald-50 p-2.5 text-xs font-medium text-emerald-800">{exportStatus}</p>
          )}
          <div className="text-xs text-slate-600">
            Colonnes autorisées : <code>studentId, studentExternalId, massar, name, academicYear, classId, enrollmentStatus</code>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Aperçu d&apos;importation Massar (Mode Partiel / Strict)</CardTitle>
          <CardDescription>Identifiant externe obligatoire · Blocage automatique des parents divergents</CardDescription>
        </CardHeader>
        <CardContent className="space-y-3 text-sm">
          <div className="flex gap-2">
            <Button variant="outline" size="sm" onClick={handlePreviewImport}>
              Recharger l’aperçu démo
            </Button>
            {preview && (
              <>
                <Badge variant="success">Valides : {preview.validRows}</Badge>
                <Badge variant="danger">Rejetées : {preview.errors}</Badge>
                <Badge variant={preview.canCommit ? 'success' : 'outline'}>
                  Commit partiel : {preview.canCommit ? 'Autorisé' : 'Bloqué'}
                </Badge>
              </>
            )}
          </div>
          {preview && preview.errorList.length > 0 && (
            <div className="space-y-1">
              {preview.errorList.map((err) => (
                <div key={err.rowNumber} className="rounded-lg border border-rose-200 bg-rose-50 p-2.5 text-xs text-rose-900">
                  Ligne {err.rowNumber} [{err.code}] : {err.message}
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
