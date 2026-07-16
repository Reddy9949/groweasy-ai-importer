'use client';

import type { ColumnMapping } from '@/features/import/types';

function formatConfidence(confidence: number) {
  return `${confidence}%`;
}

function getStatusBadge(confidence: number) {
  if (confidence >= 90) {
    return 'bg-emerald-50 text-emerald-700 border-emerald-100';
  }

  if (confidence > 0) {
    return 'bg-amber-50 text-amber-700 border-amber-100';
  }

  return 'bg-rose-50 text-rose-700 border-rose-100';
}

function getStatusIcon(confidence: number) {
  if (confidence >= 90) {
    return '✓';
  }

  if (confidence > 0) {
    return '~';
  }

  return '✖';
}

export function FieldDetectionPanel({ mappings }: { mappings: ColumnMapping[] }) {
  return (
    <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
      <p className="text-sm font-semibold uppercase tracking-[0.2em] text-violet-600">Detected CRM Mapping</p>
      <div className="mt-5 space-y-3">
        {mappings.map((mapping) => (
          <div key={mapping.crmField} className="rounded-2xl border border-slate-200 px-4 py-3 text-sm shadow-sm">
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="font-semibold text-slate-900">{mapping.crmField}</p>
                <p className="mt-1 text-xs text-slate-500">
                  {mapping.sourceHeader ? mapping.sourceHeader : 'Not Found'}
                </p>
              </div>
              <div className={`inline-flex items-center rounded-full border px-3 py-1 text-xs font-semibold ${getStatusBadge(mapping.confidence)}`}>
                {getStatusIcon(mapping.confidence)} {formatConfidence(mapping.confidence)}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
