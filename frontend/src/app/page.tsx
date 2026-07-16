import { AppShell } from '@/components/layout/app-shell';
import { DashboardPanel } from '@/features/dashboard/components/dashboard-panel';

export default function HomePage() {
  return (
    <AppShell>
      <DashboardPanel />
    </AppShell>
  );
}
