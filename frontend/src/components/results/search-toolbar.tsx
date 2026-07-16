'use client';

import { Search } from 'lucide-react';

interface SearchToolbarProps {
  value: string;
  onChange: (val: string) => void;
  placeholder?: string;
}

export function SearchToolbar({
  value,
  onChange,
  placeholder = 'Search records...',
}: SearchToolbarProps) {
  return (
    <div className="relative flex-1">
      <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3.5">
        <Search className="h-4.5 w-4.5 text-slate-400" />
      </div>
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="block w-full rounded-2xl border border-slate-200/80 bg-white py-2.5 pl-10.5 pr-4 text-sm text-slate-900 placeholder:text-slate-400 focus:border-violet-500 focus:outline-none focus:ring-1 focus:ring-violet-500"
      />
    </div>
  );
}
