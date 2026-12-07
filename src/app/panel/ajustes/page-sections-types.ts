import type { GroupedPurchaseSettings } from "@/lib/grouped-purchase-types";
import type { LoyaltySettings } from "@/lib/loyalty-types";
import type { PrepaidPaymentSettings } from "@/lib/prepaid-payment-types";
import type { getHealthSnapshot } from "@/server/health";
import type { requirePanelAccess } from "@/server/panel-auth";
import type { getStoreIdentity } from "@/server/store-identity";

export type SettingsSectionsProps = {
  access: Awaited<ReturnType<typeof requirePanelAccess>>;
  health: Awaited<ReturnType<typeof getHealthSnapshot>>;
  identity: Awaited<ReturnType<typeof getStoreIdentity>>;
  loyalty: LoyaltySettings;
  grouped: GroupedPurchaseSettings;
  prepaid: PrepaidPaymentSettings;
};

