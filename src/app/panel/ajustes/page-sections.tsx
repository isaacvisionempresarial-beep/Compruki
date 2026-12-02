import { SettingsAccountSection } from "@/components/panel/settings-account-section";
import { StoreIdentityForm } from "@/components/panel/store-identity-form";
import { hasPermission } from "@/server/panel-auth";
import { SettingsPageSectionsTail } from "@/app/panel/ajustes/page-sections-tail";
import type { SettingsSectionsProps } from "@/app/panel/ajustes/page-sections-types";
export function SettingsPageSections({ access, health, identity }: SettingsSectionsProps) {
  return (
    <>
      <SettingsAccountSection access={access} />
      <StoreIdentityForm identity={identity} canEdit={hasPermission(access, "store_settings")} />
      <SettingsPageSectionsTail access={access} health={health} />
    </>
  );
}
