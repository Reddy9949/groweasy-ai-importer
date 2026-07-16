'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { AppShell } from '@/components/layout/app-shell';
import { ImportSummary } from '@/components/results/import-summary';
import { ImportMetadata } from '@/components/results/import-metadata';
import { ProcessingTimeline } from '@/components/results/processing-timeline';
import { ExportButtons } from '@/components/results/export-buttons';
import { ResultsTabs } from '@/components/results/results-tabs';
import { ResultsLayout } from '@/components/results/results-layout';
import { RefreshCw, FileWarning, ArrowLeft } from 'lucide-react';

interface ImportData {
  success: boolean;
  provider: string;
  model: string;
  imported: number;
  skipped: number;
  total: number;
  processingTime: number;
  averageConfidence: number;
  extractedRecords: any[];
  skippedRecords: any[];
  filename?: string;
  headersCount?: number;
  rowsCount?: number;
  received?: {
    headers: number;
    rows: number;
  };
}

export default function ResultsPage() {
  const [data, setData] = useState<ImportData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    try {
      const cached = localStorage.getItem('latestImportResult');
      if (cached) {
        setData(JSON.parse(cached));
      }
    } catch (err) {
      console.error('Failed to parse cached import results:', err);
    } finally {
      setLoading(false);
    }
  }, []);

  if (loading) {
    return (
      <AppShell>
        <div className="flex min-h-[400px] flex-col items-center justify-center space-y-4">
          <RefreshCw className="h-8 w-8 animate-spin text-violet-600" />
          <p className="text-sm font-medium text-slate-500">Loading import details...</p>
        </div>
      </AppShell>
    );
  }

  if (!data) {
    return (
      <AppShell>
        <div className="flex min-h-[400px] flex-col items-center justify-center space-y-6 text-center">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-amber-50 text-amber-600 border border-amber-100 shadow-sm">
            <FileWarning className="h-6 w-6" />
          </div>
          <div className="space-y-2">
            <h3 className="text-lg font-semibold text-slate-900">No import results found</h3>
            <p className="max-w-xs text-sm text-slate-500">
              We couldn't locate any active extraction runs. Upload a CSV file first to inspect results.
            </p>
          </div>
          <Link
            href="/import"
            className="inline-flex items-center gap-2 rounded-2xl bg-violet-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-violet-700"
          >
            <ArrowLeft className="h-4 w-4" /> Go to Import CSV
          </Link>
        </div>
      </AppShell>
    );
  }

  const filename = data.filename || 'Untitled Import';
  const headersCount = data.headersCount || data.received?.headers || 0;
  const rowsCount = data.rowsCount || data.total || 0;

  return (
    <AppShell>
      <ResultsLayout
        summaryGrid={
          <ImportSummary
            imported={data.imported}
            skipped={data.skipped}
            total={data.total}
            processingTime={data.processingTime}
            averageConfidence={data.averageConfidence}
            filename={filename}
          />
        }
        exportButtons={<ExportButtons />}
        metadataCard={
          <ImportMetadata
            filename={filename}
            provider={data.provider}
            model={data.model}
            headersCount={headersCount}
            rowsCount={rowsCount}
          />
        }
        timelineCard={<ProcessingTimeline />}
        resultsTabs={
          <ResultsTabs
            extractedRecords={data.extractedRecords}
            skippedRecords={data.skippedRecords}
            provider={data.provider}
            model={data.model}
            processingTime={data.processingTime}
          />
        }
      />
    </AppShell>
  );
}
