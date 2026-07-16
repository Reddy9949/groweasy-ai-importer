'use client';

export function MappingProgress({ label, progress }: { label: string; progress: number }) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4 shadow-sm">
      <div className="mb-2 flex items-center justify-between text-sm">
        <span className="font-medium text-slate-700">{label}</span>
        <span className="text-slate-500">{progress}%</span>
      </div>
      <div className="h-2 rounded-full bg-slate-200">
        <div className="h-2 rounded-full bg-violet-600 transition-all" style={{ width: `${progress}%` }} />
      </div>
    </div>
  );
}
