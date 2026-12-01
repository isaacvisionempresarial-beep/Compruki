import type { HealthChecks } from "@/server/health";
import { SETTINGS_CRM_MIGRATION_KEYS } from "@/components/panel/settings-check-labels-data";

export type { SettingsCheckLabel } from "@/components/panel/settings-check-labels-types";
export { SETTINGS_CHECK_LABELS } from "@/components/panel/settings-check-labels-data";

export function settingsCheckStatusClass(key: keyof HealthChecks, ok: boolean) {
  if (ok) return "text-ink";
  return SETTINGS_CRM_MIGRATION_KEYS.has(key) ? "text-coral" : "text-ink";
}
