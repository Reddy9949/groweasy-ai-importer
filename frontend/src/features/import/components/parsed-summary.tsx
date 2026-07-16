'use client';

import type { CsvParseResult } from '@/features/import/types';

export function ParsedSummary({ result }: { result: CsvParseResult }) {
  return (
    <div className="rounded-3xl border border-slate-200 bg-slate-50 p-6">
      <p className="text-sm font-semibold uppercase tracking-[0.2em] text-violet-600">Parsed CSV</p>
      <div className="mt-4 grid gap-4 sm:grid-cols-4">
        <div className="rounded-3xl bg-white p-4 shadow-sm">
          <p className="text-sm text-slate-500">Headers</p>
          <p className="mt-2 text-2xl font-semibold text-slate-900">{result.headers.length}</p>
        </div>
        <div className="rounded-3xl bg-white p-4 shadow-sm">
          <p className="text-sm text-slate-500">Rows</p>
          <p className="mt-2 text-2xl font-semibold text-slate-900">{result.rows.length}</p>
        </div>
        <div className="rounded-3xl bg-white p-4 shadow-sm">
          <p className="text-sm text-slate-500">Sample</p>
          <p className="mt-2 text-2xl font-semibold text-slate-900">CSV</p>
        </div>
        <div className="rounded-3xl bg-white p-4 shadow-sm">
          <p className="text-sm text-slate-500">Status</p>
          <p className="mt-2 text-2xl font-semibold text-emerald-600">Uploaded</p>
        </div>
      </div>
    </div>
  );
}
