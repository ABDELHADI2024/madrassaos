'use client';

import * as React from 'react';
import * as XLSX from 'xlsx';
import { formatMinimizedStudentExport, previewMassarImport } from '@sms-pro/domain';
import type { Enrollment, Student } from '@sms-pro/types';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';

export default function MassarPage() {
  const [exportStatus, setExportStatus] = React.useState<string | null>(null);

  const sampleStudents: Student[] = [
    {
      id: 'st-001',
      schoolId: 'sch-1',
      studentNumber: '00142',
      externalId: 'EXT-00142',
      massarCode: 'M130459812',
      firstName: 'Youssef',
      lastName: 'Alami',
      birthDate: '2014-03-12',
      gender: 'M',
      activeClassId: '6A',
      createdAt: '2026-09-01',
    },
    {
      id: 'st-002',
      schoolId: 'sch-1',
      studentNumber: '00143',
      externalId: 'EXT-00143',
      massarCode: 'M130459813',
      firstName: 'Salma',
      lastName: '=SUM(1+1)', // Formula injection test
      birthDate: '2014-07-22',
      gender: 'F',
      activeClassId: '6A',
      createdAt: '2026-09-01',
    },
  ];

  const sampleEnrollments: Enrollment[] = [
    { id: 'e1', schoolId: 'sch-1', studentId: 'st-001', academicYearId: 'y-2026', classId: '6A', status: 'enrolled', decisionNote: null, revision: 1 },
    { id: 'e2', schoolId: 'sch-1', studentId: 'st-002', academicYearId: 'y-2026', classId: '6A', status: 'enrolled', decisionNote: null, revision: 1 },
  ];

  const handleExportXlsx = () => {
    const rows = formatMinimizedStudentExport(sampleStudents, sampleEnrollments, 'y-2026', '2026-2027');
    const ws = XLSX.utils.json_to_sheet(rows);
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, 'Effectifs_2026_2027');
    XLSX.writeFile(wb, 'MadrassaOS-Export-v1-2026-2027.xlsx');
    setExportStatus(`Export XLSX généré (${rows.length} lignes, 7 colonnes minimisées, formules neutralisées).`);
  };

  const previewDemo = previewMassarImport(
    [
      { rowNumber: 2, externalId: 'EXT-00142', massarCode: 'M130459812', firstName: 'Youssef', lastName: 'Alami', classCode: '6A', parentRef: 'PAR-01' },
      { rowNumber: 3, externalId: '', massarCode: '', firstName: 'Inconnu', lastName: 'Test', classCode: '6A', parentRef: 'PAR-02' },
    ],
    new Map([['EXT-00142', { parentRef: 'PAR-01' }]]),
    'partial'
  );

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
            <Button onClick={handleExportXlsx}>Télécharger XLSX natif</Button>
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
            <Badge variant="success">Valides : {previewDemo.validRows.length}</Badge>
            <Badge variant="danger">Rejetées : {previewDemo.errors.length}</Badge>
            <Badge variant="outline">Commit partiel : {previewDemo.canCommit ? 'Autorisé' : 'Bloqué'}</Badge>
          </div>
          {previewDemo.errors.map((err) => (
            <div key={err.rowNumber} className="rounded-lg border border-rose-200 bg-rose-50 p-2.5 text-xs text-rose-900">
              Ligne {err.rowNumber} [{err.code}] : {err.message}
            </div>
          ))}
        </CardContent>
      </Card>
    </div>
  );
}
