'use client';

import * as React from 'react';
import Link from 'next/link';
import { buildSafeDomainCsv, buildSafeGroupExportCsv, type GroupSchoolAggregate } from '@sms-pro/domain';
import { formatMoneyCents } from '@sms-pro/ui';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Download } from 'lucide-react';

export function GroupAggregatesTable({
  groupCode,
  rows,
  showFinance = true,
  canExport = true,
}: {
  groupCode: string;
  rows: GroupSchoolAggregate[];
  showFinance?: boolean;
  canExport?: boolean;
}) {
  const [query, setQuery] = React.useState('');

  const filtered = rows.filter((r) => {
    const q = query.toLowerCase();
    return (
      r.schoolName.toLowerCase().includes(q) ||
      (r.schoolCode ?? '').toLowerCase().includes(q) ||
      r.schoolStatus.toLowerCase().includes(q)
    );
  });

  const handleExport = () => {
    const csv = showFinance
      ? buildSafeGroupExportCsv(filtered)
      : buildSafeDomainCsv(
          ['school_code', 'school_name', 'status', 'student_count', 'active_enrollments', 'attendance_rate_percent'],
          filtered.map((r) => [
            r.schoolCode ?? '',
            r.schoolName,
            r.schoolStatus,
            r.studentCount,
            r.activeEnrollmentCount,
            r.attendanceTotalCount > 0
              ? (Math.round((r.attendancePresentCount / r.attendanceTotalCount) * 1000) / 10).toFixed(1)
              : '',
          ])
        );
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `groupe-${groupCode}-agregats.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-3 rounded-xl border border-[#DCE4ED] bg-white p-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <Input
          placeholder="Filtrer par établissement, code, statut..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          className="max-w-xs"
        />
        {canExport && (
          <button
            type="button"
            onClick={handleExport}
            disabled={filtered.length === 0}
            className="inline-flex items-center gap-2 rounded-lg border border-[#DCE4ED] bg-white px-3 py-1.5 text-xs font-semibold text-[#10243A] hover:bg-slate-50 disabled:opacity-50"
          >
            <Download className="h-4 w-4" />
            Export CSV agrégé (sans PII)
          </button>
        )}
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-start text-xs">
          <thead>
            <tr className="border-b border-[#DCE4ED] text-slate-500">
              <th className="py-2 pe-3">Établissement</th>
              <th className="py-2 pe-3">Statut</th>
              <th className="py-2 pe-3">Élèves</th>
              <th className="py-2 pe-3">Inscriptions actives</th>
              <th className="py-2 pe-3">Assiduité</th>
              {showFinance && <th className="py-2 pe-3">Facturé (scolaire)</th>}
              {showFinance && <th className="py-2 pe-3">Encaissé (scolaire)</th>}
              <th className="py-2">Accès</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((r) => {
              const rate =
                r.attendanceTotalCount > 0
                  ? `${((r.attendancePresentCount / r.attendanceTotalCount) * 100).toFixed(1)}%`
                  : '—';
              return (
                <tr key={r.schoolId} className="border-b border-slate-100">
                  <td className="py-2.5 pe-3 font-medium text-[#10243A]">
                    {r.schoolName}{' '}
                    {r.schoolCode && <span className="font-mono text-slate-400">({r.schoolCode})</span>}
                  </td>
                  <td className="py-2.5 pe-3">
                    <Badge variant={r.schoolStatus === 'active' ? 'success' : 'secondary'}>{r.schoolStatus}</Badge>
                  </td>
                  <td className="py-2.5 pe-3 font-semibold">{r.studentCount}</td>
                  <td className="py-2.5 pe-3">{r.activeEnrollmentCount}</td>
                  <td className="py-2.5 pe-3">{rate}</td>
                  {showFinance && <td className="py-2.5 pe-3">{formatMoneyCents(r.schoolInvoicedCents)}</td>}
                  {showFinance && <td className="py-2.5 pe-3">{formatMoneyCents(r.schoolPaidCents)}</td>}
                  <td className="py-2.5">
                    <Link
                      href={`/school/dashboard?school=${encodeURIComponent(r.schoolId)}`}
                      className="font-semibold text-[#087F78] hover:underline"
                    >
                      Ouvrir
                    </Link>
                  </td>
                </tr>
              );
            })}
            {filtered.length === 0 && (
              <tr>
                <td colSpan={showFinance ? 8 : 6} className="py-6 text-center text-slate-400">
                  Aucun établissement dans ce périmètre groupe.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
