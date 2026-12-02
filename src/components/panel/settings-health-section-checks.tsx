import { SETTINGS_CHECK_LABELS } from "@/components/panel/settings-check-labels";
import { SettingsHealthSectionChecksIntegrations } from "@/components/panel/settings-health-section-checks-integrations";
import { SettingsHealthSectionChecksItem } from "@/components/panel/settings-health-section-checks-item";
import type { HealthSnapshot } from "@/server/health";

export function SettingsHealthSectionChecks({ health }: { health: HealthSnapshot }) {
  return (
    <dl className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
      {SETTINGS_CHECK_LABELS.map((item) => <SettingsHealthSectionChecksItem key={item.key} item={item} ok={Boolean(health.checks[item.key])} />)}
      <SettingsHealthSectionChecksIntegrations health={health} />
    </dl>
  );
}
