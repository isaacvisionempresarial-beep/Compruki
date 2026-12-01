import { SettingsAccountSection } from "@/components/panel/settings-account-section";
import { SettingsBackupSection } from "@/components/panel/settings-backup-section";
import { SettingsHealthSection } from "@/components/panel/settings-health-section";
import { SettingsOpsPendingSection } from "@/components/panel/settings-ops-pending-section";
import { SettingsPermissionsSection } from "@/components/panel/settings-permissions-section";
import { StoreIdentityForm } from "@/components/panel/store-identity-form";
import { hasPermission } from "@/server/panel-auth";
import type { SettingsSectionsProps } from "@/app/panel/ajustes/page-sections-types";

export function SettingsPageSections({ access, health, identity }: SettingsSectionsProps) {
  return (
    <>
      <SettingsAccountSection access={access} />
      <StoreIdentityForm identity={identity} canEdit={hasPermission(access, "store_settings")} />
      <SettingsPermissionsSection access={access} />
      <SettingsBackupSection access={access} />
      <SettingsOpsPendingSection checks={health.checks} />
      <SettingsHealthSection health={health} />
    </>
  );
}
