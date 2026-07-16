'use client';

import { motion } from 'framer-motion';
import { Database, Cpu, FileSpreadsheet, ListCollapse, Layers } from 'lucide-react';

interface ImportMetadataProps {
  filename: string;
  provider: string;
  model: string;
  headersCount: number;
  rowsCount: number;
}

export function ImportMetadata({
  filename,
  provider,
  model,
  headersCount,
  rowsCount,
}: ImportMetadataProps) {
  // Batch size calculation matching backend smart chunking logic:
  // if <= 100, 1 batch containing all rows
  // if <= 500, chunk by Math.ceil(rowsCount / 5)
  // else, chunk by Math.ceil(rowsCount / 10)
  let batchSize = rowsCount;
  if (rowsCount > 100 && rowsCount <= 500) {
    batchSize = Math.ceil(rowsCount / 5);
  } else if (rowsCount > 500) {
    batchSize = Math.ceil(rowsCount / 10);
  }

  const items = [
    { label: 'Filename', value: filename, icon: <FileSpreadsheet className="h-4 w-4" /> },
    { label: 'AI Provider', value: provider, icon: <Database className="h-4 w-4" /> },
    { label: 'LLM Model', value: model, icon: <Cpu className="h-4 w-4" /> },
    { label: 'Headers Detected', value: `${headersCount} columns`, icon: <ListCollapse className="h-4 w-4" /> },
    { label: 'Total Rows', value: `${rowsCount} rows`, icon: <Layers className="h-4 w-4" /> },
    { label: 'Batch Chunk Size', value: `${batchSize} rows/batch`, icon: <Layers className="h-4 w-4" /> },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.98 }}
      animate={{ opacity: 1, scale: 1 }}
      className="rounded-3xl border border-slate-200/80 bg-white p-6 shadow-[0_8px_30px_rgba(15,23,42,0.03)]"
    >
      <h3 className="text-sm font-semibold uppercase tracking-wider text-slate-400">
        Import Metadata
      </h3>
      <div className="mt-4 divide-y divide-slate-100">
        {items.map((item, index) => (
          <div key={index} className="flex items-center justify-between py-3 text-sm">
            <span className="flex items-center gap-2 text-slate-500 font-medium">
              <span className="text-slate-400">{item.icon}</span>
              {item.label}
            </span>
            <span className="font-semibold text-slate-900 truncate max-w-[180px]" title={item.value}>
              {item.value}
            </span>
          </div>
        ))}
      </div>
    </motion.div>
  );
}
