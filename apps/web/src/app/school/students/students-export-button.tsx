'use client';

import * as React from 'react';
import { buildStudentsExportCsv, type StudentExportRow } from '@sms-pro/domain';
import { Download } from 'lucide-react';

export function StudentsExportButton({
  schoolCode,
  rows,
}: {
  schoolCode: string;
  rows: StudentExportRow[];
}) {
  const handleExport = () => {
    const csv = buildStudentsExportCsv(rows);
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `eleves-${schoolCode || 'etablissement'}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <button
      type="button"
      onClick={handleExport}
      disabled={rows.length === 0}
      className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs font-semibold text-slate-800 hover:bg-slate-50 disabled:opacity-50"
    >
      <Download className="h-4 w-4" />
      Exporter CSV ({rows.length})
    </button>
  );
}
