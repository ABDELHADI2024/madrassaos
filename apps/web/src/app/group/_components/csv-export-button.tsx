'use client';

import { buildSafeDomainCsv } from '@sms-pro/domain';
import { Download } from 'lucide-react';

export function GroupCsvExportButton({
  filename,
  headers,
  rows,
  label = 'Exporter CSV (sécurisé)',
}: {
  filename: string;
  headers: string[];
  rows: Array<Array<string | number | null | undefined>>;
  label?: string;
}) {
  const handleExport = () => {
    const csv = buildSafeDomainCsv(headers, rows);
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <button
      type="button"
      onClick={handleExport}
      disabled={rows.length === 0}
      className="inline-flex items-center gap-2 rounded-lg border border-[#DCE4ED] bg-white px-3 py-1.5 text-xs font-semibold text-[#10243A] hover:bg-slate-50 disabled:opacity-50"
    >
      <Download className="h-4 w-4" />
      {label}
    </button>
  );
}
