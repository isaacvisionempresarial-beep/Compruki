import { SettingsPageFrame } from "@/app/panel/ajustes/page-frame";
import { SettingsPageSections } from "@/app/panel/ajustes/page-sections";
import { getHealthSnapshot } from "@/server/health";
import { getLoyaltySettings } from "@/server/loyalty-settings";
import { requirePanelAccess } from "@/server/panel-auth";
import { getStoreIdentity } from "@/server/store-identity";

export async function SettingsPageBody() {
  const [access, health, identity, loyalty] = await Promise.all([
    requirePanelAccess(),
    getHealthSnapshot(),
    getStoreIdentity(),
    getLoyaltySettings(),
  ]);
  return (
    <SettingsPageFrame>
      <SettingsPageSections access={access} health={health} identity={identity} loyalty={loyalty} />
    </SettingsPageFrame>
  );
}
