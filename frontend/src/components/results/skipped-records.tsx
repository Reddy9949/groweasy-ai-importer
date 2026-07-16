'use client';

import { useState } from 'react';
import { ChevronDown, ChevronRight, AlertCircle, HelpCircle } from 'lucide-react';

interface SkippedRecord {
  row: number;
  reason: string;
  originalData: Record<string, string>;
}

interface SkippedRecordsProps {
  records: SkippedRecord[];
}

export function SkippedRecords({ records }: SkippedRecordsProps) {
  const [expandedRows, setExpandedRows] = useState<Record<number, boolean>>({});

  const toggleRow = (rowNum: number) => {
    setExpandedRows((prev) => ({
      ...prev,
      [rowNum]: !prev[rowNum],
    }));
  };

  if (records.length === 0) {
    return (
      <div className="rounded-2xl border border-slate-200 bg-white p-8 text-center">
        <div className="mx-auto flex h-10 w-10 items-center justify-center rounded-full bg-emerald-50 text-emerald-600">
          <HelpCircle className="h-5 w-5" />
        </div>
        <p className="mt-4 text-sm font-semibold text-slate-900">No skipped records</p>
        <p className="mt-1 text-xs text-slate-500">Every single row from the import was successfully processed and validated.</p>
      </div>
    );
  }

  return (
    <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
      <div className="overflow-x-auto">
        <table className="w-full border-collapse text-left text-sm text-slate-600">
          <thead className="border-b border-slate-100 bg-slate-50/75 text-xs font-semibold uppercase tracking-wider text-slate-500">
            <tr>
              <th className="w-16 px-6 py-4">Row</th>
              <th className="px-6 py-4">Reason</th>
              <th className="px-6 py-4">Original Data</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {records.map((r) => {
              const isExpanded = !!expandedRows[r.row];
              return (
                <>
                  <tr
                    key={r.row}
                    className="cursor-pointer transition hover:bg-slate-50/50"
                    onClick={() => toggleRow(r.row)}
                  >
                    {/* Row Num */}
                    <td className="px-6 py-4 font-bold text-slate-900">
                      Row {r.row}
                    </td>

                    {/* Reason */}
                    <td className="px-6 py-4">
                      <span className="inline-flex items-center gap-1 rounded-full bg-rose-50 px-2.5 py-0.5 text-xs font-semibold text-rose-700 border border-rose-100 shadow-sm">
                        <AlertCircle className="h-3.5 w-3.5" /> {r.reason}
                      </span>
                    </td>

                    {/* Expand/Collapse Trigger */}
                    <td className="px-6 py-4 font-medium text-slate-400">
                      <div className="flex items-center justify-between text-xs font-semibold">
                        <span>Click to view original CSV row fields</span>
                        {isExpanded ? (
                          <ChevronDown className="h-4 w-4 text-slate-500" />
                        ) : (
                          <ChevronRight className="h-4 w-4 text-slate-500" />
                        )}
                      </div>
                    </td>
                  </tr>

                  {/* Expandable JSON details */}
                  {isExpanded && (
                    <tr className="bg-slate-50/40">
                      <td colSpan={3} className="border-t border-slate-100 px-6 py-4">
                        <div className="rounded-xl border border-slate-200/80 bg-slate-950 p-4 text-[11px] font-mono text-slate-300 shadow-inner overflow-x-auto">
                          <pre>{JSON.stringify(r.originalData, null, 2)}</pre>
                        </div>
                      </td>
                    </tr>
                  )}
                </>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
