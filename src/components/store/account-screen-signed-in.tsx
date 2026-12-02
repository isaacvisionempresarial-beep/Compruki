import type { CustomerOrderSummary } from "@/server/customer-orders";
import { AccountHeroSection } from "@/components/store/account-hero-section";
import { AccountScreenSignedInGrid } from "@/components/store/account-screen-signed-in-grid";
export function AccountScreenSignedIn({ displayName, email, phone, emailOrderUpdates, orders }: {
  displayName: string; email: string; phone: string; emailOrderUpdates: boolean; orders: CustomerOrderSummary[];
}) {
  const firstName = displayName.trim().split(/\s+/).filter(Boolean)[0] || "tu cuenta";
  return (
    <div className="space-y-3">
      <AccountHeroSection eyebrow="Tu cuenta" title={firstName} note="Perfil, avisos del pedido y tus compras en un solo lugar. Nadie cobra aquí." />
      <AccountScreenSignedInGrid displayName={displayName} email={email} phone={phone} emailOrderUpdates={emailOrderUpdates} orders={orders} />
    </div>
  );
}
