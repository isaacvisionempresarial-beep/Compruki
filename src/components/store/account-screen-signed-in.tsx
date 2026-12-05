import type { CustomerOrderSummary } from "@/server/customer-orders";
import type { LoyaltyLedgerEntry, LoyaltySettings } from "@/lib/loyalty-types";
import { AccountHeroSection } from "@/components/store/account-hero-section";
import { AccountScreenSignedInGrid } from "@/components/store/account-screen-signed-in-grid";

export function AccountScreenSignedIn({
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
  const firstName = displayName.trim().split(/\s+/).filter(Boolean)[0] || "tu cuenta";
  return (
    <div className="space-y-3">
      <AccountHeroSection eyebrow="Tu cuenta" title={firstName} note="Tu perfil, puntos, avisos y pedidos en un solo lugar." />
      <AccountScreenSignedInGrid
        displayName={displayName}
        email={email}
        phone={phone}
        emailOrderUpdates={emailOrderUpdates}
        orders={orders}
        loyalty={loyalty ?? null}
      />
    </div>
  );
}
