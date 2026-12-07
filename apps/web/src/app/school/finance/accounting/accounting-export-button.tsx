'use client';

import { neutralizeSpreadsheetCell } from '@sms-pro/domain';

export interface LedgerCsvRow {
  date: string;
  type: string;
  reference: string;
  amountMad: string;
  status: string;
}

export function AccountingExportButton({
  rows,
  schoolCode,
}: {
  rows: LedgerCsvRow[];
  schoolCode: string;
}) {
  const handleDownload = () => {
    const header = ['Date', 'Type', 'Reference', 'Montant_MAD', 'Statut'];
    const lines = [
      header.join(';'),
      ...rows.map((r) =>
        [
          neutralizeSpreadsheetCell(r.date),
          neutralizeSpreadsheetCell(r.type),
          neutralizeSpreadsheetCell(r.reference),
          neutralizeSpreadsheetCell(r.amountMad),
          neutralizeSpreadsheetCell(r.status),
        ]
          .map((cell) => `"${String(cell).replace(/"/g, '""')}"`)
          .join(';')
      ),
    ];
    const blob = new Blob(['\uFEFF' + lines.join('\r\n')], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `rapprochement-${schoolCode || 'ecole'}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <button
      type="button"
      onClick={handleDownload}
      disabled={rows.length === 0}
      className="rounded-lg bg-teal-700 px-4 py-2 text-sm font-medium text-white hover:bg-teal-800 disabled:opacity-50"
    >
      Exporter le grand livre CSV ({rows.length})
    </button>
  );
}
