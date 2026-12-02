import type { CustomerOrderSummary } from "@/server/customer-orders";
import { AccountOrdersSection } from "@/components/store/account-orders-section";
import { AccountProfileSection } from "@/components/store/account-profile-section";

export function AccountScreenSignedInGrid({ displayName, email, phone, emailOrderUpdates, orders }: { displayName: string; email: string; phone: string; emailOrderUpdates: boolean; orders: CustomerOrderSummary[] }) {
  return (
    <div className="grid gap-3 lg:grid-cols-[minmax(0,22rem)_minmax(0,1fr)]">
      <AccountProfileSection displayName={displayName} email={email} phone={phone} emailOrderUpdates={emailOrderUpdates} />
      <AccountOrdersSection orders={orders} />
    </div>
  );
}
