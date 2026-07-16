'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { LayoutGrid, Upload, Settings, Calendar, Sparkles, Database, Layers, ArrowRight, TrendingUp, CheckCircle, RefreshCw } from 'lucide-react';
import { getHistory, type HistoryRecord } from '@/services/historyService';
import { getSettings } from '@/services/settingsService';
import { toast } from 'sonner';

export function DashboardPanel() {
  const [history, setHistory] = useState<HistoryRecord[]>([]);
  const [activeProvider, setActiveProvider] = useState<string>('gemini');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadData() {
      try {
        const [historyData, settingsData] = await Promise.all([
          getHistory(),
          getSettings(),
        ]);
        setHistory(historyData);
        setActiveProvider(settingsData.activeProvider);
      } catch (err) {
        toast.error('Failed to load dashboard metrics');
        console.error(err);
      } finally {
        setLoading(false);
      }
    }
    loadData();
  }, []);

  const totalImports = history.length;
  const totalRows = history.reduce((acc, curr) => acc + curr.rowCount, 0);
  const averageAccuracy = history.length
    ? Math.round(history.reduce((acc, curr) => acc + curr.mappingAccuracy, 0) / history.length)
    : 0;

  const recentHistory = history.slice(0, 3);

  // Prepare chart coordinates based on history data (last 6 imports)
  const chartData = [...history].reverse().slice(-6);

  if (loading) {
    return (
      <div className="flex min-h-[400px] flex-col items-center justify-center space-y-4">
        <RefreshCw className="h-8 w-8 animate-spin text-violet-600" />
        <p className="text-sm font-medium text-slate-500">Compiling analytics metrics...</p>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      {/* Header section */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="space-y-2">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-violet-600">Analytics Overview</p>
          <h1 className="text-3xl font-semibold tracking-tight text-slate-900">Dashboard</h1>
          <p className="max-w-2xl text-base leading-7 text-slate-600">
            Real-time insights on normalization performance, row processing velocity, and active AI engine states.
          </p>
        </div>

        <Link
          href="/import"
          className="inline-flex items-center justify-center gap-2 rounded-2xl bg-violet-700 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-violet-100 transition hover:bg-violet-800"
        >
          <Upload className="h-4 w-4" />
          Import new file
        </Link>
      </div>

      {/* KPI Stats cards */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {/* KPI 1 */}
        <div className="rounded-3xl border border-slate-200/80 bg-white p-6 shadow-sm">
          <p className="text-sm font-medium text-slate-500">Total Imports</p>
          <div className="mt-4 flex items-baseline justify-between">
            <span className="text-3xl font-bold tracking-tight text-slate-900">{totalImports}</span>
            <span className="rounded-full bg-violet-50 px-2.5 py-0.5 text-xs font-semibold text-violet-700">Files</span>
          </div>
        </div>

        {/* KPI 2 */}
        <div className="rounded-3xl border border-slate-200/80 bg-white p-6 shadow-sm">
          <p className="text-sm font-medium text-slate-500">Contacts Processed</p>
          <div className="mt-4 flex items-baseline justify-between">
            <span className="text-3xl font-bold tracking-tight text-slate-900">{totalRows}</span>
            <span className="rounded-full bg-violet-50 px-2.5 py-0.5 text-xs font-semibold text-violet-700">Rows</span>
          </div>
        </div>

        {/* KPI 3 */}
        <div className="rounded-3xl border border-slate-200/80 bg-white p-6 shadow-sm">
          <p className="text-sm font-medium text-slate-500">Average Mapping Accuracy</p>
          <div className="mt-4 flex items-baseline justify-between">
            <span className="text-3xl font-bold tracking-tight text-slate-900">
              {totalImports > 0 ? `${averageAccuracy}%` : '—'}
            </span>
            <span className="rounded-full bg-violet-50 px-2.5 py-0.5 text-xs font-semibold text-violet-700">Match</span>
          </div>
        </div>

        {/* KPI 4 */}
        <div className="rounded-3xl border border-slate-200/80 bg-white p-6 shadow-sm">
          <p className="text-sm font-medium text-slate-500">Active AI Provider</p>
          <div className="mt-4 flex items-baseline justify-between">
            <span className="text-xl font-bold capitalize tracking-tight text-slate-900 flex items-center gap-1.5">
              {activeProvider === 'gemini' && <Sparkles className="h-5 w-5 text-violet-600" />}
              {activeProvider === 'groq' && <Database className="h-5 w-5 text-emerald-600" />}
              {activeProvider === 'ollama' && <Layers className="h-5 w-5 text-blue-600" />}
              {activeProvider}
            </span>
            <Link href="/settings" className="text-xs font-semibold text-violet-600 hover:text-violet-700 flex items-center gap-0.5">
              Config <Settings className="h-3 w-3" />
            </Link>
          </div>
        </div>
      </div>

      {/* Main Section Grid */}
      <div className="grid gap-6 lg:grid-cols-3">
        {/* Chart Column (2cols on lg) */}
        <div className="rounded-3xl border border-slate-200/80 bg-white p-6 shadow-sm lg:col-span-2">
          <div className="flex items-center justify-between pb-4">
            <div>
              <h3 className="text-lg font-semibold text-slate-900">Import Volume</h3>
              <p className="text-sm text-slate-500">Total rows normalized in recent imports</p>
            </div>
            <div className="flex items-center gap-1 text-sm font-semibold text-emerald-600">
              <TrendingUp className="h-4 w-4" /> Live tracking
            </div>
          </div>

          <div className="mt-6 flex h-60 items-center justify-center">
            {chartData.length === 0 ? (
              <p className="text-sm text-slate-400">Data will populate here once files are processed.</p>
            ) : (
              <div className="relative w-full h-full flex flex-col justify-between">
                <svg className="w-full h-44 overflow-visible" viewBox="0 0 500 120" preserveAspectRatio="none">
                  <defs>
                    <linearGradient id="gradient" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#7c3aed" stopOpacity="0.25" />
                      <stop offset="100%" stopColor="#7c3aed" stopOpacity="0.0" />
                    </linearGradient>
                  </defs>
                  
                  {/* SVG Paths */}
                  {(() => {
                    const maxVal = Math.max(...chartData.map(d => d.rowCount), 10);
                    const points = chartData.map((d, index) => {
                      const divisor = chartData.length > 1 ? chartData.length - 1 : 1;
                      const x = chartData.length > 1 ? (index / divisor) * 500 : 250;
                      const y = 100 - (d.rowCount / maxVal) * 80;
                      return { x, y };
                    });
                    
                    const pathD = `M ${points.map(p => `${p.x},${p.y}`).join(' L ')}`;
                    const areaD = `${pathD} L ${points[points.length - 1].x},110 L ${points[0].x},110 Z`;

                    return (
                      <>
                        {/* Area */}
                        <path d={areaD} fill="url(#gradient)" />
                        
                        {/* Grid lines */}
                        <line x1="0" y1="20" x2="500" y2="20" stroke="#f1f5f9" strokeWidth="1" />
                        <line x1="0" y1="60" x2="500" y2="60" stroke="#f1f5f9" strokeWidth="1" />
                        <line x1="0" y1="100" x2="500" y2="100" stroke="#f8fafc" strokeWidth="1.5" />
                        
                        {/* Line */}
                        <path d={pathD} fill="none" stroke="#7c3aed" strokeWidth="2.5" strokeLinecap="round" />
                        
                        {/* Points */}
                        {points.map((p, idx) => (
                          <g key={idx}>
                            <circle cx={p.x} cy={p.y} r="4" fill="#ffffff" stroke="#7c3aed" strokeWidth="2" />
                            <text x={p.x} y={p.y - 10} textAnchor="middle" fontSize="9" fontWeight="bold" fill="#0f172a">
                              {chartData[idx].rowCount}
                            </text>
                          </g>
                        ))}
                      </>
                    );
                  })()}
                </svg>
                
                {/* X Axis Labels */}
                <div className="flex justify-between px-1 pt-2 border-t border-slate-100 text-[10px] font-semibold uppercase tracking-wider text-slate-400">
                  {chartData.map((d, index) => (
                    <span key={index} className="truncate max-w-[70px]">{d.filename.replace(/\.csv$/i, '')}</span>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Recent Imports list (1col on lg) */}
        <div className="rounded-3xl border border-slate-200/80 bg-white p-6 shadow-sm">
          <div className="flex items-center justify-between pb-4 border-b border-slate-100">
            <h3 className="text-lg font-semibold text-slate-900">Recent Activity</h3>
            {history.length > 3 && (
              <Link href="/history" className="text-xs font-semibold text-violet-600 hover:text-violet-700 flex items-center gap-0.5">
                View all <ArrowRight className="h-3 w-3" />
              </Link>
            )}
          </div>

          <div className="mt-4 space-y-4">
            {recentHistory.length === 0 ? (
              <div className="flex flex-col items-center justify-center py-12 text-center">
                <Upload className="h-8 w-8 text-slate-300" />
                <p className="mt-3 text-sm text-slate-500 font-medium">Ready to import data</p>
                <Link href="/import" className="mt-2 text-xs font-semibold text-violet-600 hover:text-violet-700">
                  Select a CSV file →
                </Link>
              </div>
            ) : (
              recentHistory.map((item) => (
                <div key={item.id} className="flex items-start justify-between gap-3 text-sm">
                  <div className="space-y-1">
                    <p className="font-semibold text-slate-900 truncate max-w-[150px]">{item.filename}</p>
                    <div className="flex items-center gap-1.5 text-xs text-slate-400">
                      <Calendar className="h-3 w-3" />
                      <span>{new Date(item.createdAt).toLocaleDateString(undefined, { month: 'short', day: 'numeric' })}</span>
                      <span>•</span>
                      <span>{item.rowCount} rows</span>
                    </div>
                  </div>
                  <div className="flex flex-col items-end gap-1">
                    <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2 py-0.5 text-[10px] font-bold text-emerald-700">
                      <span className="h-1 w-1 rounded-full bg-emerald-500" />
                      Success
                    </span>
                    <span className="text-[10px] font-semibold text-slate-500">{item.mappingAccuracy}% match</span>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>

      {/* Setup Guide Cards */}
      <div className="grid gap-4 md:grid-cols-2">
        <div className="rounded-3xl border border-slate-200/80 bg-slate-50/50 p-6 flex items-start gap-4">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-violet-100 text-violet-700">
            <Upload className="h-5 w-5" />
          </div>
          <div>
            <h4 className="font-semibold text-slate-900">CRM Field Extraction</h4>
            <p className="mt-1.5 text-sm leading-6 text-slate-600">
              Upload contact records via drag-and-drop. Our AI analyzer maps input columns and maps details such as phone numbers, emails, locations, and custom crm notes.
            </p>
            <Link href="/import" className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-violet-700 hover:text-violet-800">
              Start an import <ArrowRight className="h-3 w-3" />
            </Link>
          </div>
        </div>

        <div className="rounded-3xl border border-slate-200/80 bg-slate-50/50 p-6 flex items-start gap-4">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-violet-100 text-violet-700">
            <Settings className="h-5 w-5" />
          </div>
          <div>
            <h4 className="font-semibold text-slate-900">Model Preferences</h4>
            <p className="mt-1.5 text-sm leading-6 text-slate-600">
              Toggle between Google Gemini, Groq, and local Ollama integrations. Set your personal keys and test responsiveness of active hosts dynamically.
            </p>
            <Link href="/settings" className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-violet-700 hover:text-violet-800">
              Configure credentials <ArrowRight className="h-3 w-3" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
