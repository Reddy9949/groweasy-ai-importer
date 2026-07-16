'use client';

import type { CsvParseResult } from '@/features/import/types';

export function ConfirmPanel({
  result,
  onConfirm,
  isLoading,
}: {
  result: CsvParseResult;
  onConfirm: () => void;
  isLoading: boolean;
}) {
  return (
    <div className="mt-6 rounded-3xl border border-violet-200 bg-violet-50 p-6 text-slate-900 shadow-sm">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-violet-700">Confirm Import</p>
          <p className="mt-2 text-sm text-slate-700">
            {result.rows.length} rows and {result.headers.length} columns are ready to import.
          </p>
        </div>
        <button
          type="button"
          onClick={onConfirm}
          disabled={isLoading}
          className="inline-flex items-center justify-center rounded-2xl bg-violet-700 px-5 py-3 text-sm font-semibold text-white transition hover:bg-violet-800 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {isLoading ? 'Processing...' : 'Confirm Import'}
        </button>
      </div>
    </div>
  );
}
