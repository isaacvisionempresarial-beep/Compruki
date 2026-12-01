import type { CustomerOrderSummary } from "@/server/customer-orders";
import { AccountHeroSection } from "@/components/store/account-hero-section";
import { AccountOrdersSection } from "@/components/store/account-orders-section";
import { AccountProfileSection } from "@/components/store/account-profile-section";

export function AccountScreenSignedIn({
  displayName,
  email,
  phone,
  emailOrderUpdates,
  orders,
}: {
  displayName: string;
  email: string;
  phone: string;
  emailOrderUpdates: boolean;
  orders: CustomerOrderSummary[];
}) {
  const firstName = displayName.trim().split(/\s+/).filter(Boolean)[0] || "tu cuenta";
  return (
    <div className="space-y-3">
      <AccountHeroSection
        eyebrow="Tu cuenta"
        title={firstName}
        note="Perfil, avisos del pedido y tus compras en un solo lugar. Nadie cobra aquí."
      />
      <div className="grid gap-3 lg:grid-cols-[minmax(0,22rem)_minmax(0,1fr)]">
        <AccountProfileSection
          displayName={displayName}
          email={email}
          phone={phone}
          emailOrderUpdates={emailOrderUpdates}
        />
        <AccountOrdersSection orders={orders} />
      </div>
    </div>
  );
}
