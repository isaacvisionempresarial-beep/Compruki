import { SettingsPageFrame } from "@/app/panel/ajustes/page-frame";
import { SettingsPageSections } from "@/app/panel/ajustes/page-sections";
import { getHealthSnapshot } from "@/server/health";
import { requirePanelAccess } from "@/server/panel-auth";
import { getStoreIdentity } from "@/server/store-identity";
export async function SettingsPageBody() {
  const [access, health, identity] = await Promise.all([requirePanelAccess(), getHealthSnapshot(), getStoreIdentity()]);
  return (
    <SettingsPageFrame>
      <SettingsPageSections access={access} health={health} identity={identity} />
    </SettingsPageFrame>
  );
}
