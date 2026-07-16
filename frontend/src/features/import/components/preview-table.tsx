'use client';

import { useEffect, useMemo, useState } from 'react';
import type { CsvParseResult } from '@/features/import/types';

const ROWS_PER_PAGE = 6;

export function PreviewTable({ result }: { result: CsvParseResult }) {
  const [currentPage, setCurrentPage] = useState(0);

  useEffect(() => {
    setCurrentPage(0);
  }, [result.rows]);

  const totalPages = useMemo(() => Math.max(1, Math.ceil(result.rows.length / ROWS_PER_PAGE)), [result.rows.length]);

  const visibleRows = useMemo(
    () => result.rows.slice(currentPage * ROWS_PER_PAGE, currentPage * ROWS_PER_PAGE + ROWS_PER_PAGE),
    [currentPage, result.rows],
  );

  if (!result.rows.length) {
    return (
      <div className="rounded-3xl border border-slate-200 bg-slate-50 p-8 text-center text-slate-600">
        No data available for preview yet.
      </div>
    );
  }

  return (
    <div className="rounded-3xl border border-slate-200 bg-white p-4 shadow-sm">
      <div className="overflow-x-auto rounded-3xl">
        <div className="max-h-[380px] overflow-y-auto">
          <table className="min-w-full border-separate border-spacing-0 text-sm">
            <thead className="bg-slate-50 text-slate-900">
              <tr>
                {result.headers.map((header) => (
                  <th key={header} className="sticky top-0 border-b border-slate-200 bg-slate-50 px-4 py-3 text-left font-semibold text-slate-600">
                    {header}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {visibleRows.map((row, index) => (
                <tr key={index} className={index % 2 === 0 ? 'bg-slate-50' : ''}>
                  {result.headers.map((header) => (
                    <td key={`${index}-${header}`} className="border-b border-slate-200 px-4 py-3 text-slate-700">
                      {String(row[header] ?? '')}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-sm text-slate-500">Showing {visibleRows.length} of {result.rows.length} rows</p>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setCurrentPage((page) => Math.max(0, page - 1))}
            disabled={currentPage === 0}
            className="rounded-2xl border border-slate-200 bg-white px-3 py-2 text-sm text-slate-700 transition disabled:cursor-not-allowed disabled:opacity-50 hover:border-violet-300"
          >
            Previous
          </button>
          <span className="text-sm text-slate-600">
            Page {currentPage + 1} of {totalPages}
          </span>
          <button
            type="button"
            onClick={() => setCurrentPage((page) => Math.min(totalPages - 1, page + 1))}
            disabled={currentPage === totalPages - 1}
            className="rounded-2xl border border-slate-200 bg-white px-3 py-2 text-sm text-slate-700 transition disabled:cursor-not-allowed disabled:opacity-50 hover:border-violet-300"
          >
            Next
          </button>
        </div>
      </div>
    </div>
  );
}
