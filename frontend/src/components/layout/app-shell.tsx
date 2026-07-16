'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ArrowUpRight, Bell, History, LayoutGrid, Settings, Sparkles, Upload } from 'lucide-react';
import type { ReactNode } from 'react';
import { ROUTES } from '@/constants/routes';
import { Toaster } from 'sonner';

const navItems = [
  { href: ROUTES.dashboard, label: 'Dashboard', icon: LayoutGrid },
  { href: ROUTES.import, label: 'Import CSV', icon: Upload },
  { href: ROUTES.results, label: 'Results', icon: Sparkles },
  { href: ROUTES.history, label: 'History', icon: History },
  { href: ROUTES.settings, label: 'Settings', icon: Settings },
];

export function AppShell({ children }: { children: ReactNode }) {
  const pathname = usePathname();

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-slate-900">
      <div className="mx-auto flex min-h-screen max-w-7xl flex-col px-4 py-4 lg:px-6">
        <header className="mb-4 flex items-center justify-between rounded-2xl border border-slate-200/80 bg-white/90 px-5 py-4 shadow-[0_8px_30px_rgba(15,23,42,0.06)] backdrop-blur">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-violet-600 text-white shadow-lg shadow-violet-200">
              <Sparkles className="h-5 w-5" />
            </div>
            <div>
              <p className="text-sm font-semibold tracking-tight text-slate-900">GrowEasy AI Importer</p>
              <p className="text-sm text-slate-500">Import smarter</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <Link
              href={ROUTES.import}
              className="hidden items-center gap-2 rounded-full border border-violet-200 bg-violet-50 px-4 py-2 text-sm font-medium text-violet-700 transition hover:border-violet-300 hover:bg-violet-100 sm:inline-flex"
            >
              <Upload className="h-4 w-4" />
              Import CSV
            </Link>
            <button className="rounded-full border border-slate-200 bg-white p-2.5 text-slate-600 transition hover:border-slate-300 hover:text-slate-900">
              <Bell className="h-4 w-4" />
            </button>
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-slate-900 text-sm font-semibold text-white">
              U
            </div>
          </div>
        </header>

        <div className="flex flex-1 gap-4">
          <aside className="hidden w-72 shrink-0 flex-col rounded-3xl border border-slate-200/80 bg-white p-5 shadow-[0_8px_30px_rgba(15,23,42,0.06)] lg:flex">
            <div className="mb-8">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-400">Workspace</p>
              <p className="mt-2 text-lg font-semibold text-slate-900">Operations Hub</p>
            </div>

            <nav className="space-y-2">
              {navItems.map((item) => {
                const Icon = item.icon;
                const active = pathname === item.href;
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={`flex items-center justify-between rounded-2xl px-3 py-3 text-sm font-medium transition ${
                      active
                        ? 'bg-violet-50 text-violet-700 shadow-sm'
                        : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
                    }`}
                  >
                    <span className="flex items-center gap-3">
                      <Icon className="h-4 w-4" />
                      {item.label}
                    </span>
                    {active ? <ArrowUpRight className="h-4 w-4" /> : null}
                  </Link>
                );
              })}
            </nav>

            <div className="mt-auto rounded-2xl border border-slate-200 bg-slate-50 p-4">
              <p className="text-sm font-semibold text-slate-900">GrowEasy AI Importer</p>
              <p className="mt-1 text-sm text-slate-500">v1.0.0</p>
            </div>
          </aside>

          <main className="flex-1 rounded-3xl border border-slate-200/80 bg-white p-5 shadow-[0_8px_30px_rgba(15,23,42,0.06)] sm:p-6 lg:p-8">
            {children}
          </main>
          <Toaster position="top-right" richColors />
        </div>
      </div>
    </div>
  );
}
