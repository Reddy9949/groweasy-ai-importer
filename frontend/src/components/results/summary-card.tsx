'use client';

import { motion } from 'framer-motion';
import type { ReactNode } from 'react';

interface SummaryCardProps {
  title: string;
  value: string | number;
  description?: string;
  icon: ReactNode;
  trend?: string;
  variant?: 'violet' | 'emerald' | 'rose' | 'amber';
}

export function SummaryCard({
  title,
  value,
  description,
  icon,
  trend,
  variant = 'violet',
}: SummaryCardProps) {
  const styles = {
    violet: {
      bg: 'bg-violet-50/50',
      text: 'text-violet-700',
      border: 'border-violet-100',
      iconBg: 'bg-violet-100/80 text-violet-600 shadow-violet-100',
    },
    emerald: {
      bg: 'bg-emerald-50/50',
      text: 'text-emerald-700',
      border: 'border-emerald-100',
      iconBg: 'bg-emerald-100/80 text-emerald-600 shadow-emerald-100',
    },
    rose: {
      bg: 'bg-rose-50/50',
      text: 'text-rose-700',
      border: 'border-rose-100',
      iconBg: 'bg-rose-100/80 text-rose-600 shadow-rose-100',
    },
    amber: {
      bg: 'bg-amber-50/50',
      text: 'text-amber-700',
      border: 'border-amber-100',
      iconBg: 'bg-amber-100/80 text-amber-600 shadow-amber-100',
    },
  }[variant];

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -4, transition: { duration: 0.2 } }}
      className={`relative overflow-hidden rounded-3xl border ${styles.border} bg-white p-6 shadow-[0_8px_30px_rgba(15,23,42,0.03)] transition-shadow duration-300 hover:shadow-[0_15px_35px_rgba(15,23,42,0.06)]`}
    >
      <div className="flex items-start justify-between">
        <div className="space-y-3">
          <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
            {title}
          </p>
          <div className="flex items-baseline gap-2">
            <h3 className="text-3xl font-bold tracking-tight text-slate-900">
              {value}
            </h3>
            {trend && (
              <span className={`text-xs font-bold ${styles.text}`}>
                {trend}
              </span>
            )}
          </div>
          {description && (
            <p className="text-xs text-slate-500 font-medium">{description}</p>
          )}
        </div>

        <div className={`flex h-12 w-12 items-center justify-center rounded-2xl ${styles.iconBg} shadow-inner`}>
          {icon}
        </div>
      </div>

      {/* Decorative gradient overlay */}
      <div className={`absolute -right-4 -bottom-4 h-24 w-24 rounded-full ${styles.bg} blur-2xl opacity-70`} />
    </motion.div>
  );
}
