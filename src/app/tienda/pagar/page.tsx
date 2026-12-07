import type { Metadata } from "next";
import { CheckoutScreen } from "@/components/store/checkout-screen";
import { groupedPurchaseUnitDiscountBySku } from "@/lib/grouped-purchase-money-map";
import { prepaidUnitDiscountBySku } from "@/lib/prepaid-payment-math";
import type { CheckoutPaymentMethod } from "@/lib/prepaid-payment-types";
import { listProducts, listPublicProducts } from "@/server/catalog-store";
import { requireCustomerSession } from "@/server/customer-auth";
import { getGroupedPurchaseSettings } from "@/server/grouped-purchase-settings";
import { getLoyaltyBalance } from "@/server/loyalty-ledger";
import { getLoyaltySettings } from "@/server/loyalty-settings";
import { getPrepaidPaymentSettings } from "@/server/prepaid-payment-settings";

export const metadata: Metadata = {
  title: "Confirmar pedido",
  description: "Datos de entrega y pago. El pedido queda pendiente de confirmación.",
};
export const dynamic = "force-dynamic";

function initialPaymentFromQuery(pago?: string): CheckoutPaymentMethod {
  return pago === "prepago" ? "prepago" : "contra_entrega";
}

export default async function CheckoutPage({
  searchParams,
}: {
  searchParams: Promise<{ pago?: string }>;
}) {
  const session = await requireCustomerSession("/tienda/pagar");
  const { pago } = await searchParams;
  const [products, catalog, settings, balance, grouped, prepaid] = await Promise.all([
    listPublicProducts(),
    listProducts(),
    getLoyaltySettings(),
    getLoyaltyBalance(session.user.id),
    getGroupedPurchaseSettings(),
    getPrepaidPaymentSettings(),
  ]);
  const initialPaymentMethod = prepaid.enabled
    ? initialPaymentFromQuery(pago)
    : "contra_entrega";
  return (
    <CheckoutScreen
      products={products}
      defaults={{ customerName: session.profile.displayName, phone: session.profile.phone }}
      loyalty={{ settings, balance }}
      grouped={grouped}
      unitDiscountBySku={groupedPurchaseUnitDiscountBySku(catalog, grouped)}
      prepaid={prepaid}
      prepaidUnitDiscountBySku={prepaidUnitDiscountBySku(catalog, prepaid)}
      initialPaymentMethod={initialPaymentMethod}
    />
  );
}
