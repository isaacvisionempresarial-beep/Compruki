import type { CustomerOrderSummary } from "@/server/customer-orders";
import type { LoyaltyLedgerEntry, LoyaltySettings } from "@/lib/loyalty-types";
import { AccountLoyaltySection } from "@/components/store/account-loyalty-section";
import { AccountOrdersSection } from "@/components/store/account-orders-section";
import { AccountProfileSection } from "@/components/store/account-profile-section";

export function AccountScreenSignedInGrid({
  displayName,
  email,
  phone,
  emailOrderUpdates,
  orders,
  loyalty,
}: {
  displayName: string;
  email: string;
  phone: string;
  emailOrderUpdates: boolean;
  orders: CustomerOrderSummary[];
  loyalty?: { settings: LoyaltySettings; balance: number; entries: LoyaltyLedgerEntry[] } | null;
}) {
  return (
    <div className="grid gap-3 lg:grid-cols-[minmax(0,22rem)_minmax(0,1fr)]">
      <div className="space-y-3">
        <AccountProfileSection displayName={displayName} email={email} phone={phone} emailOrderUpdates={emailOrderUpdates} />
        {loyalty ? (
          <AccountLoyaltySection balance={loyalty.balance} settings={loyalty.settings} entries={loyalty.entries} />
        ) : null}
      </div>
      <AccountOrdersSection orders={orders} />
    </div>
  );
}
