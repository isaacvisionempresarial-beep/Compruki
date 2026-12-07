import { SettingsPageFrame } from "@/app/panel/ajustes/page-frame";
import { SettingsPageSections } from "@/app/panel/ajustes/page-sections";
import { getGroupedPurchaseSettings } from "@/server/grouped-purchase-settings";
import { getHealthSnapshot } from "@/server/health";
import { getLoyaltySettings } from "@/server/loyalty-settings";
import { requirePanelAccess } from "@/server/panel-auth";
import { getPrepaidPaymentSettings } from "@/server/prepaid-payment-settings";
import { getStoreIdentity } from "@/server/store-identity";

export async function SettingsPageBody() {
  const [access, health, identity, loyalty, grouped, prepaid] = await Promise.all([
    requirePanelAccess(),
    getHealthSnapshot(),
    getStoreIdentity(),
    getLoyaltySettings(),
    getGroupedPurchaseSettings(),
    getPrepaidPaymentSettings(),
  ]);
  return (
    <SettingsPageFrame>
      <SettingsPageSections
        access={access}
        health={health}
        identity={identity}
        loyalty={loyalty}
        grouped={grouped}
        prepaid={prepaid}
      />
    </SettingsPageFrame>
  );
}
