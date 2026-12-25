'use client';

import * as React from 'react';
import { computeClassRankings, computeSubjectAverage, roundQuarterPoint } from '@sms-pro/domain';
import type { Evaluation, GradeEntry } from '@sms-pro/types';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

export default function AcademicsPage() {
  const evals: Evaluation[] = [
    { id: 'e1', schoolId: 's1', academicYearId: 'y1', classId: 'c1', subjectId: 'math', teacherUserId: 't1', term: 1, title: 'Contrôle 1', maxScore: 20, weight: 1, isFormative: false, status: 'ready' },
    { id: 'e2', schoolId: 's1', academicYearId: 'y1', classId: 'c1', subjectId: 'math', teacherUserId: 't1', term: 1, title: 'Contrôle 2', maxScore: 20, weight: 2, isFormative: false, status: 'ready' },
    { id: 'e3', schoolId: 's1', academicYearId: 'y1', classId: 'c1', subjectId: 'math', teacherUserId: 't1', term: 1, title: 'Quiz formatif', maxScore: 20, weight: 0, isFormative: true, status: 'ready' },
  ];

  const entries: GradeEntry[] = [
    { id: 'g1', evaluationId: 'e1', studentId: 'st1', score: 15, specialStatus: 'numeric', comment: null },
    { id: 'g2', evaluationId: 'e2', studentId: 'st1', score: 17, specialStatus: 'numeric', comment: null },
    { id: 'g3', evaluationId: 'e1', studentId: 'st2', score: 0, specialStatus: 'numeric', comment: 'Zéro réel' },
    { id: 'g4', evaluationId: 'e2', studentId: 'st2', score: null, specialStatus: 'absent', comment: 'Absent justifié' },
  ];

  const avg1 = computeSubjectAverage(entries, evals, 'st1');
  const avg2 = computeSubjectAverage(entries, evals, 'st2');
  const ranks = computeClassRankings([
    { studentId: 'st1', average: avg1 },
    { studentId: 'st2', average: avg2 },
  ]);

  return (
    <div className="mx-auto max-w-6xl space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">Pédagogie, Notes C05 &amp; Bulletins Versionnés</h1>
        <p className="text-sm text-slate-500">
          Barème /20 au quart de point ({roundQuarterPoint(16.33)}), distinction 0 vs Absent/Dispensé, formatif exclu, visa de direction.
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Calcul en direct — Mathématiques (Trimestre 1)</CardTitle>
          <CardDescription>Classement compétition 1224 · Cliché V1 immuable après publication</CardDescription>
        </CardHeader>
        <CardContent>
          <table className="w-full text-left text-sm">
            <thead className="border-b border-slate-200 text-xs uppercase text-slate-500">
              <tr>
                <th className="py-2">Élève</th>
                <th className="py-2">Moyenne (/20)</th>
                <th className="py-2">Rang</th>
                <th className="py-2">Statut Bulletin</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              <tr>
                <td className="py-2.5 font-medium">Youssef Alami</td>
                <td className="py-2.5 font-semibold">{avg1?.toFixed(2)}</td>
                <td className="py-2.5">#{ranks.get('st1')}</td>
                <td className="py-2.5"><Badge variant="success">Publié V1 (Visa DG)</Badge></td>
              </tr>
              <tr>
                <td className="py-2.5 font-medium">Salma Bennani (0 réel + 1 absent)</td>
                <td className="py-2.5 font-semibold">{avg2?.toFixed(2)}</td>
                <td className="py-2.5">#{ranks.get('st2')}</td>
                <td className="py-2.5"><Badge variant="warning">Prêt pour visa</Badge></td>
              </tr>
            </tbody>
          </table>
        </CardContent>
      </Card>
    </div>
  );
}



