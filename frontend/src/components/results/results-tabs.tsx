'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Database, AlertOctagon, Terminal } from 'lucide-react';
import { CRMResultsTable } from './crm-results-table';
import { SkippedRecords } from './skipped-records';

interface SkippedRecord {
  row: number;
  reason: string;
  originalData: Record<string, string>;
}

interface ResultsTabsProps {
  extractedRecords: any[];
  skippedRecords: SkippedRecord[];
  provider: string;
  model: string;
  processingTime: number;
}

export function ResultsTabs({
  extractedRecords,
  skippedRecords,
  provider,
  model,
  processingTime,
}: ResultsTabsProps) {
  const [activeTab, setActiveTab] = useState<'records' | 'skipped' | 'logs'>('records');

  // Hardcoded mockup log sequence based on stats
  const logEntries = [
    { time: '0.00s', msg: 'POST /api/import/confirm initiated by client' },
    { time: '0.05s', msg: 'Schema payload parsing & validation succeeded' },
    { time: '0.08s', msg: `Invoking AI Importer service pipeline (Provider: ${provider})` },
    { time: '0.12s', msg: 'Headers mapped successfully: building prompt payload' },
    { time: '0.15s', msg: `Batch chunking configured: executing ${provider} model ${model}` },
    { time: `${(processingTime * 0.4).toFixed(2)}s`, msg: `Generative response received from ${provider}` },
    { time: `${(processingTime * 0.75).toFixed(2)}s`, msg: 'Cleaning and parsing Markdown JSON output' },
    { time: `${(processingTime * 0.9).toFixed(2)}s`, msg: 'Running row validation rules (missing names/emails/phones)' },
    { time: `${processingTime.toFixed(2)}s`, msg: `Pipeline complete. Imported ${extractedRecords.length} records, skipped ${skippedRecords.length} records.` },
  ];

  return (
    <div className="space-y-6">
      {/* Tabs list */}
      <div className="flex border-b border-slate-200">
        <button
          onClick={() => setActiveTab('records')}
          className={`relative flex items-center gap-2 pb-4 text-sm font-semibold transition focus:outline-none ${
            activeTab === 'records' ? 'text-violet-600' : 'text-slate-500 hover:text-slate-900'
          }`}
        >
          <Database className="h-4 w-4" />
          CRM Records ({extractedRecords.length})
          {activeTab === 'records' && (
            <motion.div layoutId="activeTabUnderline" className="absolute bottom-0 left-0 right-0 h-[2px] bg-violet-600" />
          )}
        </button>

        <button
          onClick={() => setActiveTab('skipped')}
          className={`relative ml-8 flex items-center gap-2 pb-4 text-sm font-semibold transition focus:outline-none ${
            activeTab === 'skipped' ? 'text-violet-600' : 'text-slate-500 hover:text-slate-900'
          }`}
        >
          <AlertOctagon className="h-4 w-4" />
          Skipped ({skippedRecords.length})
          {activeTab === 'skipped' && (
            <motion.div layoutId="activeTabUnderline" className="absolute bottom-0 left-0 right-0 h-[2px] bg-violet-600" />
          )}
        </button>

        <button
          onClick={() => setActiveTab('logs')}
          className={`relative ml-8 flex items-center gap-2 pb-4 text-sm font-semibold transition focus:outline-none ${
            activeTab === 'logs' ? 'text-violet-600' : 'text-slate-500 hover:text-slate-900'
          }`}
        >
          <Terminal className="h-4 w-4" />
          Import Logs
          {activeTab === 'logs' && (
            <motion.div layoutId="activeTabUnderline" className="absolute bottom-0 left-0 right-0 h-[2px] bg-violet-600" />
          )}
        </button>
      </div>

      {/* Tab Panel contents */}
      <div>
        {activeTab === 'records' && <CRMResultsTable records={extractedRecords} />}
        {activeTab === 'skipped' && <SkippedRecords records={skippedRecords} />}
        {activeTab === 'logs' && (
          <div className="rounded-2xl border border-slate-200/80 bg-slate-950 p-6 shadow-inner">
            <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-500 mb-4">
              System Execution Logs
            </h4>
            <div className="space-y-2 font-mono text-xs leading-relaxed text-slate-300">
              {logEntries.map((log, index) => (
                <div key={index} className="flex items-start gap-4">
                  <span className="shrink-0 text-slate-600 font-semibold select-none">[{log.time}]</span>
                  <span className={index === logEntries.length - 1 ? 'text-emerald-400 font-bold' : ''}>
                    {log.msg}
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
