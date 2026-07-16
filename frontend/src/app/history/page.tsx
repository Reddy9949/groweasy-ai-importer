import { AppShell } from '@/components/layout/app-shell';
import { HistoryPanel } from '@/features/history/components/history-panel';

export default function HistoryPage() {
  return (
    <AppShell>
      <HistoryPanel />
    </AppShell>
  );
}
