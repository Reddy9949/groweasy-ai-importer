'use client';

import { SummaryCard } from './summary-card';
import { CheckCircle2, AlertTriangle, Sparkles, Timer, FileText } from 'lucide-react';

interface ImportSummaryProps {
  imported: number;
  skipped: number;
  total: number;
  processingTime: number;
  averageConfidence: number;
  filename: string;
}

export function ImportSummary({
  imported,
  skipped,
  total,
  processingTime,
  averageConfidence,
  filename,
}: ImportSummaryProps) {
  const successRate = total > 0 ? Math.round((imported / total) * 100) : 0;

  return (
    <div className="space-y-6">
      {/* Header Info */}
      <div className="flex flex-col gap-2 md:flex-row md:items-center md:justify-between">
        <div>
          <div className="flex items-center gap-2">
            <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-0.5 text-xs font-semibold text-emerald-700 border border-emerald-100">
              <CheckCircle2 className="h-3.5 w-3.5" /> Import Completed
            </span>
            <span className="text-sm font-medium text-slate-400">|</span>
            <span className="flex items-center gap-1 text-sm font-medium text-slate-500">
              <FileText className="h-4 w-4" /> {filename}
            </span>
          </div>
          <h2 className="mt-2 text-2xl font-bold tracking-tight text-slate-900">
            Extraction Results Hub
          </h2>
        </div>
      </div>

      {/* Grid of stats */}
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        <SummaryCard
          title="Imported Leads"
          value={imported}
          description="Successfully extracted & validated"
          icon={<CheckCircle2 className="h-5 w-5" />}
          variant="emerald"
        />
        <SummaryCard
          title="Skipped Rows"
          value={skipped}
          description="Failed validation requirements"
          icon={<AlertTriangle className="h-5 w-5" />}
          variant="rose"
        />
        <SummaryCard
          title="AI Confidence"
          value={`${averageConfidence}%`}
          description={
            averageConfidence >= 85 ? "🟢 High Match Confidence" :
            averageConfidence >= 60 ? "🟡 Medium Match Confidence" :
            "🔴 Low Match Confidence"
          }
          icon={<Sparkles className="h-5 w-5" />}
          variant="violet"
        />
        <SummaryCard
          title="Processing Time"
          value={`${processingTime}s`}
          description="Total execution latency"
          icon={<Timer className="h-5 w-5" />}
          variant="amber"
          trend={`Success rate: ${successRate}%`}
        />
      </div>
    </div>
  );
}
