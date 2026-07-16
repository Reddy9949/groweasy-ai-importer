'use client';

import type { ReactNode } from 'react';

interface ResultsLayoutProps {
  summaryGrid: ReactNode;
  metadataCard: ReactNode;
  timelineCard: ReactNode;
  exportButtons: ReactNode;
  resultsTabs: ReactNode;
}

export function ResultsLayout({
  summaryGrid,
  metadataCard,
  timelineCard,
  exportButtons,
  resultsTabs,
}: ResultsLayoutProps) {
  return (
    <div className="space-y-8">
      {/* Top Banner section */}
      <div className="flex flex-col gap-6 md:flex-row md:items-start md:justify-between">
        <div className="flex-1">{summaryGrid}</div>
        <div className="shrink-0">{exportButtons}</div>
      </div>

      {/* Grid containing main tables and sidebar cards */}
      <div className="grid gap-8 lg:grid-cols-3">
        {/* Main tabs showing records / skipped / logs */}
        <div className="lg:col-span-2 space-y-6">{resultsTabs}</div>

        {/* Sidebar panels */}
        <div className="space-y-6">
          {metadataCard}
          {timelineCard}
        </div>
      </div>
    </div>
  );
}
