'use client';

import { Download } from 'lucide-react';
import { toast } from 'sonner';

export function ExportButtons() {
  const baseURL = process.env.NEXT_PUBLIC_API_BASE_URL ?? 'http://localhost:5000';

  const handleExport = (format: 'csv' | 'json') => {
    try {
      const url = `${baseURL}/api/import/export/${format}`;
      // Open standard download in new window/tab
      window.open(url, '_blank');
      toast.success(`✓ Downloading CRM leads in ${format.toUpperCase()} format...`);
    } catch (err) {
      toast.error('Failed to trigger export download');
      console.error(err);
    }
  };

  return (
    <div className="flex items-center gap-3">
      <button
        onClick={() => handleExport('csv')}
        className="inline-flex items-center justify-center gap-2 rounded-2xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 shadow-sm transition hover:bg-slate-50"
      >
        <Download className="h-4 w-4" />
        Export CSV
      </button>

      <button
        onClick={() => handleExport('json')}
        className="inline-flex items-center justify-center gap-2 rounded-2xl bg-slate-900 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-slate-800"
      >
        <Download className="h-4 w-4" />
        Export JSON
      </button>
    </div>
  );
}
