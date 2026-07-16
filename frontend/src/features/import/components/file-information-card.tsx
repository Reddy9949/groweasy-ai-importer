'use client';

import type { CsvParseResult } from '@/features/import/types';

export function FileInformationCard({
  file,
  result,
  onReplace,
  onRemove,
}: {
  file: File;
  result: CsvParseResult;
  onReplace: () => void;
  onRemove: () => void;
}) {
  return (
    <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-sm font-semibold text-slate-500">{file.name}</p>
          <p className="mt-1 text-sm text-slate-600">CSV</p>
        </div>
        <div className="grid gap-3 sm:grid-cols-4">
          <div className="rounded-3xl bg-slate-50 p-4 text-sm text-slate-700">
            <p className="text-xs uppercase tracking-[0.2em] text-slate-400">Size</p>
            <p className="mt-2 font-semibold text-slate-900">{(file.size / (1024 * 1024)).toFixed(2)} MB</p>
          </div>
          <div className="rounded-3xl bg-slate-50 p-4 text-sm text-slate-700">
            <p className="text-xs uppercase tracking-[0.2em] text-slate-400">Rows</p>
            <p className="mt-2 font-semibold text-slate-900">{result.rows.length}</p>
          </div>
          <div className="rounded-3xl bg-slate-50 p-4 text-sm text-slate-700">
            <p className="text-xs uppercase tracking-[0.2em] text-slate-400">Columns</p>
            <p className="mt-2 font-semibold text-slate-900">{result.headers.length}</p>
          </div>
          <div className="rounded-3xl bg-slate-50 p-4 text-sm text-slate-700">
            <p className="text-xs uppercase tracking-[0.2em] text-slate-400">Status</p>
            <p className="mt-2 font-semibold text-emerald-600">Uploaded</p>
          </div>
        </div>
      </div>
      <div className="mt-5 flex flex-wrap gap-2">
        <button
          type="button"
          onClick={onReplace}
          className="rounded-2xl border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-700 transition hover:border-slate-300 hover:bg-slate-50"
        >
          Replace
        </button>
        <button
          type="button"
          onClick={onRemove}
          className="rounded-2xl border border-rose-200 bg-rose-50 px-4 py-2 text-sm font-medium text-rose-700 transition hover:bg-rose-100"
        >
          Remove
        </button>
      </div>
    </div>
  );
}
