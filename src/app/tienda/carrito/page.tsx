import type { Metadata } from "next";
import { CartScreen } from "@/components/store/cart-screen";
import { listPublicProducts } from "@/server/catalog-store";
import { getCustomerSession } from "@/server/customer-auth";
import { getGroupedPurchaseSettings } from "@/server/grouped-purchase-settings";
import { getLoyaltyBalance } from "@/server/loyalty-ledger";
import { getLoyaltySettings } from "@/server/loyalty-settings";

export const metadata: Metadata = {
  title: "Carrito",
  description: "Revisa los productos antes de pedir. El total es de los precios publicados e incluye el envío.",
};
export const dynamic = "force-dynamic";

export default async function CartPage() {
  const [products, session, settings, grouped] = await Promise.all([
    listPublicProducts(),
    getCustomerSession(),
    getLoyaltySettings(),
    getGroupedPurchaseSettings(),
  ]);
  const buyerName = session?.profile.displayName.trim() || session?.profile.email || null;
  const balance = session ? await getLoyaltyBalance(session.user.id) : 0;
  const loyalty = settings.enabled ? { balance, settings } : null;
  return <CartScreen products={products} buyerName={buyerName} loyalty={loyalty} grouped={grouped} />;
}
