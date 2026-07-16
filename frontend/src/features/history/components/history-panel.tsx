'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { History, Trash2, Calendar, FileText, Database, Layers, Sparkles, RefreshCw } from 'lucide-react';
import { getHistory, clearHistory, type HistoryRecord } from '@/services/historyService';
import { toast } from 'sonner';

export function HistoryPanel() {
  const [records, setRecords] = useState<HistoryRecord[]>([]);
  const [loading, setLoading] = useState(true);
  const [clearing, setClearing] = useState(false);

  useEffect(() => {
    async function fetchHistory() {
      try {
        const data = await getHistory();
        setRecords(data);
      } catch (err) {
        toast.error('Failed to load import logs from server');
        console.error(err);
      } finally {
        setLoading(false);
      }
    }
    fetchHistory();
  }, []);

  const handleClearHistory = async () => {
    if (!confirm('Are you sure you want to clear all import logs? This action is permanent.')) {
      return;
    }
    setClearing(true);
    try {
      await clearHistory();
      setRecords([]);
      toast.success('✓ History logs cleared successfully.');
    } catch (err) {
      toast.error('Failed to clear import history.');
      console.error(err);
    } finally {
      setClearing(false);
    }
  };

  const formatDate = (isoString: string) => {
    const d = new Date(isoString);
    return d.toLocaleString(undefined, {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  if (loading) {
    return (
      <div className="flex min-h-[400px] flex-col items-center justify-center space-y-4">
        <RefreshCw className="h-8 w-8 animate-spin text-violet-600" />
        <p className="text-sm font-medium text-slate-500">Loading import logs...</p>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-5xl space-y-8">
      {/* Page Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="space-y-2">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-violet-600">Import Logs</p>
          <h1 className="text-3xl font-semibold tracking-tight text-slate-900">Activity History</h1>
          <p className="max-w-2xl text-base leading-7 text-slate-600">
            Audit and review details of all prior CSV files processed by the AI normalization pipeline.
          </p>
        </div>

        {records.length > 0 && (
          <button
            onClick={handleClearHistory}
            disabled={clearing}
            className="inline-flex items-center justify-center gap-2 rounded-2xl border border-rose-200 bg-rose-50 px-4 py-2.5 text-sm font-semibold text-rose-700 transition hover:bg-rose-100 disabled:opacity-50"
          >
            <Trash2 className="h-4 w-4" />
            Clear logs
          </button>
        )}
      </div>

      {records.length === 0 ? (
        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          className="flex flex-col items-center justify-center rounded-3xl border border-dashed border-slate-200 bg-white py-16 px-6 text-center"
        >
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-slate-50 text-slate-400">
            <History className="h-6 w-6" />
          </div>
          <h3 className="mt-4 text-lg font-semibold text-slate-900">No import logs found</h3>
          <p className="mt-2 max-w-sm text-sm text-slate-500">
            You haven't run any imports yet. Upload a CSV file inside the "Import CSV" section to begin.
          </p>
        </motion.div>
      ) : (
        <div className="overflow-hidden rounded-3xl border border-slate-200/80 bg-white shadow-sm">
          <div className="overflow-x-auto">
            <table className="w-full border-collapse text-left text-sm text-slate-600">
              <thead className="border-b border-slate-100 bg-slate-50/75 text-xs font-semibold uppercase tracking-wider text-slate-500">
                <tr>
                  <th className="px-6 py-4">Filename</th>
                  <th className="px-6 py-4">Rows</th>
                  <th className="px-6 py-4">Provider</th>
                  <th className="px-6 py-4">Accuracy</th>
                  <th className="px-6 py-4">Processed Date</th>
                  <th className="px-6 py-4">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                <AnimatePresence>
                  {records.map((record) => (
                    <motion.tr
                      key={record.id}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className="transition hover:bg-slate-50/50"
                    >
                      {/* Filename */}
                      <td className="px-6 py-4.5 font-medium text-slate-900">
                        <div className="flex items-center gap-3">
                          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-violet-50 text-violet-600">
                            <FileText className="h-4.5 w-4.5" />
                          </div>
                          <div>
                            <span className="block truncate max-w-xs">{record.filename}</span>
                            <span className="block text-[10px] text-slate-400 tracking-wider uppercase font-semibold">ID: {record.id}</span>
                          </div>
                        </div>
                      </td>

                      {/* Row count */}
                      <td className="px-6 py-4.5">
                        <div className="flex items-center gap-1.5 text-slate-700">
                          <Layers className="h-4 w-4 text-slate-400" />
                          <span>{record.rowCount} rows</span>
                        </div>
                      </td>

                      {/* AI Provider */}
                      <td className="px-6 py-4.5">
                        {record.provider === 'gemini' && (
                          <span className="inline-flex items-center gap-1 rounded-full bg-violet-50 px-2.5 py-1 text-xs font-semibold text-violet-700 border border-violet-100">
                            <Sparkles className="h-3 w-3" /> Gemini
                          </span>
                        )}
                        {record.provider === 'groq' && (
                          <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-1 text-xs font-semibold text-emerald-700 border border-emerald-100">
                            <Database className="h-3 w-3" /> Groq
                          </span>
                        )}
                        {record.provider === 'ollama' && (
                          <span className="inline-flex items-center gap-1 rounded-full bg-blue-50 px-2.5 py-1 text-xs font-semibold text-blue-700 border border-blue-100">
                            <Layers className="h-3 w-3" /> Ollama
                          </span>
                        )}
                      </td>

                      {/* Mapping accuracy */}
                      <td className="px-6 py-4.5">
                        <div className="flex items-center gap-2">
                          <div className="h-2 w-16 overflow-hidden rounded-full bg-slate-100">
                            <div
                              className="h-full rounded-full bg-violet-600"
                              style={{ width: `${record.mappingAccuracy}%` }}
                            />
                          </div>
                          <span className="font-semibold text-slate-900">{record.mappingAccuracy}%</span>
                        </div>
                      </td>

                      {/* Created date */}
                      <td className="px-6 py-4.5 text-slate-500">
                        <div className="flex items-center gap-1.5">
                          <Calendar className="h-4 w-4 text-slate-400" />
                          <span>{formatDate(record.createdAt)}</span>
                        </div>
                      </td>

                      {/* Status */}
                      <td className="px-6 py-4.5">
                        <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-0.5 text-xs font-semibold text-emerald-700">
                          <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                          Success
                        </span>
                      </td>
                    </motion.tr>
                  ))}
                </AnimatePresence>
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
