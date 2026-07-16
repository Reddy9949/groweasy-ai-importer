import { AppShell } from '@/components/layout/app-shell';
import { SettingsPanel } from '@/features/settings/components/settings-panel';

export default function SettingsPage() {
  return (
    <AppShell>
      <SettingsPanel />
    </AppShell>
  );
}
