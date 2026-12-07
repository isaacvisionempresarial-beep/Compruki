import { GroupedPurchaseSettingsForm } from "@/components/panel/grouped-purchase-settings-form";
import { LoyaltySettingsForm } from "@/components/panel/loyalty-settings-form";
import { PrepaidPaymentSettingsForm } from "@/components/panel/prepaid-payment-settings-form";
import { SettingsAccountSection } from "@/components/panel/settings-account-section";
import { SettingsPushSection } from "@/components/panel/settings-push-section";
import { StoreIdentityForm } from "@/components/panel/store-identity-form";
import { hasPermission } from "@/server/panel-auth";
import { SettingsPageSectionsTail } from "@/app/panel/ajustes/page-sections-tail";
import type { SettingsSectionsProps } from "@/app/panel/ajustes/page-sections-types";

export function SettingsPageSections({
  access,
  health,
  identity,
  loyalty,
  grouped,
  prepaid,
}: SettingsSectionsProps) {
  return (
    <div className="mt-4 grid gap-3">
      <SettingsAccountSection access={access} />
      <StoreIdentityForm identity={identity} canEdit={hasPermission(access, "store_settings")} />
      <LoyaltySettingsForm settings={loyalty} canEdit={hasPermission(access, "store_settings")} />
      <GroupedPurchaseSettingsForm settings={grouped} canEdit={hasPermission(access, "store_settings")} />
      <PrepaidPaymentSettingsForm settings={prepaid} canEdit={hasPermission(access, "store_settings")} />
      <SettingsPushSection />
      <SettingsPageSectionsTail access={access} health={health} />
    </div>
  );
}
