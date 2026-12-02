import { SettingsBackupSection } from "@/components/panel/settings-backup-section";
import { SettingsHealthSection } from "@/components/panel/settings-health-section";
import { SettingsOpsPendingSection } from "@/components/panel/settings-ops-pending-section";
import { SettingsPermissionsSection } from "@/components/panel/settings-permissions-section";
import type { SettingsSectionsProps } from "@/app/panel/ajustes/page-sections-types";
export function SettingsPageSectionsTail({ access, health }: Pick<SettingsSectionsProps, "access" | "health">) {
  return (
    <>
      <SettingsPermissionsSection access={access} /><SettingsBackupSection access={access} />
      <SettingsOpsPendingSection checks={health.checks} /><SettingsHealthSection health={health} />
    </>
  );
}
