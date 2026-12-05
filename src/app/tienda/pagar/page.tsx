import type { Metadata } from "next";
import { CheckoutScreen } from "@/components/store/checkout-screen";
import { groupedPurchaseUnitDiscountBySku } from "@/lib/grouped-purchase-money-map";
import { listProducts, listPublicProducts } from "@/server/catalog-store";
import { requireCustomerSession } from "@/server/customer-auth";
import { getGroupedPurchaseSettings } from "@/server/grouped-purchase-settings";
import { getLoyaltyBalance } from "@/server/loyalty-ledger";
import { getLoyaltySettings } from "@/server/loyalty-settings";

export const metadata: Metadata = {
  title: "Confirmar pedido",
  description: "Datos de entrega y pago contra entrega. El pedido queda pendiente de confirmación.",
};
export const dynamic = "force-dynamic";

export default async function CheckoutPage() {
  const session = await requireCustomerSession("/tienda/pagar");
  const [products, catalog, settings, balance, grouped] = await Promise.all([
    listPublicProducts(),
    listProducts(),
    getLoyaltySettings(),
    getLoyaltyBalance(session.user.id),
    getGroupedPurchaseSettings(),
  ]);
  return (
    <CheckoutScreen
      products={products}
      defaults={{ customerName: session.profile.displayName, phone: session.profile.phone }}
      loyalty={{ settings, balance }}
      grouped={grouped}
      unitDiscountBySku={groupedPurchaseUnitDiscountBySku(catalog, grouped)}
    />
  );
}
