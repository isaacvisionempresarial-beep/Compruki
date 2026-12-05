import { formatCop } from "@/lib/format";
import { sameShipDiscountCop } from "@/lib/grouped-purchase-math";
import type { StoreOrder } from "@/lib/store-order";
import { listProducts } from "@/server/catalog-store";
import { getGroupedPurchaseSettings } from "@/server/grouped-purchase-settings";

/** Aplica descuento de compras agrupadas (mismo envío) al pedido recién creado. */
export async function applySameShipDiscountOnPlace(order: StoreOrder): Promise<StoreOrder> {
  const [settings, products] = await Promise.all([getGroupedPurchaseSettings(), listProducts()]);
  if (!settings.enabled) return order;
  const bySku = new Map(products.map((product) => [product.sku, product]));
  const discount = sameShipDiscountCop(
    order.lines.map((line) => {
      const product = bySku.get(line.sku);
      return {
        quantity: line.quantity,
        product: product
          ? {
              sku: product.sku,
              dropiShipGroupId: product.dropiShipGroupId ?? "",
              price: product.price,
              cost: product.cost,
              shipping: product.shipping,
            }
          : {
              sku: line.sku,
              dropiShipGroupId: "",
              price: line.unitPrice,
              cost: line.unitCost,
              shipping: line.unitShipping,
            },
      };
    }),
    settings,
  );
  if (discount <= 0) return order;
  return {
    ...order,
    sameShipDiscountCop: discount,
    history: [
      ...order.history,
      {
        id: `ship_${Date.now().toString(36)}`,
        at: new Date().toISOString(),
        actorName: "Compras agrupadas",
        summary: `Descuento mismo envío (−${formatCop(discount)}) por productos adicionales juntos.`,
      },
    ],
  };
}
