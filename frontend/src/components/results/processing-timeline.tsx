'use client';

import { motion } from 'framer-motion';
import { Check } from 'lucide-react';

interface Stage {
  name: string;
  description: string;
}

const stages: Stage[] = [
  { name: 'Upload', description: 'CSV file transferred to workspace' },
  { name: 'CSV Parsing', description: 'Raw structure parsed and tokenized' },
  { name: 'Header Detection', description: 'Automatic CRM column mapping matching' },
  { name: 'Normalization', description: 'Standardized layout structure mapped' },
  { name: 'AI Extraction', description: 'Groq/Gemini LLM lead field extraction' },
  { name: 'Validation', description: 'Schema matching and record validation' },
  { name: 'Import Completed', description: 'Records ready for CRM integration' },
];

export function ProcessingTimeline() {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.98 }}
      animate={{ opacity: 1, scale: 1 }}
      className="rounded-3xl border border-slate-200/80 bg-white p-6 shadow-[0_8px_30px_rgba(15,23,42,0.03)]"
    >
      <h3 className="text-sm font-semibold uppercase tracking-wider text-slate-400">
        Processing Pipeline
      </h3>
      <div className="relative mt-6 pl-6">
        {/* Vertical line connecting steps */}
        <div className="absolute top-2 bottom-2 left-2.5 w-[2px] bg-emerald-100" />

        <div className="space-y-6">
          {stages.map((stage, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.08 }}
              className="relative flex gap-4"
            >
              {/* Checked circle indicator */}
              <div className="absolute -left-[27px] flex h-5 w-5 items-center justify-center rounded-full bg-emerald-500 text-white shadow-sm ring-4 ring-emerald-50">
                <Check className="h-3 w-3 stroke-[3]" />
              </div>

              <div>
                <p className="text-sm font-bold text-slate-900 leading-none">
                  {stage.name}
                </p>
                <p className="mt-1 text-xs text-slate-500 font-medium">
                  {stage.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </motion.div>
  );
}
