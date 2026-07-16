'use client';

import type { ChangeEvent } from 'react';

export function PreviewToolbar({
  search,
  onSearch,
  rowCount,
  columnCount,
  onReset,
  onDownloadSample,
}: {
  search: string;
  onSearch: (value: string) => void;
  rowCount: number;
  columnCount: number;
  onReset: () => void;
  onDownloadSample: () => void;
}) {
  return (
    <div className="mb-6 rounded-3xl border border-slate-200 bg-slate-50 px-4 py-4 shadow-sm sm:flex sm:items-center sm:justify-between">
      <div className="flex flex-wrap gap-3 text-sm text-slate-600">
        <span className="rounded-full bg-white px-3 py-2">Rows: {rowCount}</span>
        <span className="rounded-full bg-white px-3 py-2">Columns: {columnCount}</span>
        <span className="rounded-full bg-white px-3 py-2">Search</span>
        <button
          type="button"
          onClick={onReset}
          className="rounded-full border border-slate-200 bg-white px-3 py-2 text-slate-600 transition hover:border-violet-300 hover:text-violet-700"
        >
          Reset
        </button>
        <button
          type="button"
          onClick={onDownloadSample}
          className="rounded-full border border-slate-200 bg-white px-3 py-2 text-slate-600 transition hover:border-violet-300 hover:text-violet-700"
        >
          Download Sample
        </button>
      </div>
      <div className="mt-4 sm:mt-0">
        <input
          type="text"
          value={search}
          onChange={(event: ChangeEvent<HTMLInputElement>) => onSearch(event.target.value)}
          placeholder="Search rows"
          className="w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 shadow-sm outline-none transition focus:border-violet-500 focus:ring-2 focus:ring-violet-100 sm:w-80"
        />
      </div>
    </div>
  );
}
