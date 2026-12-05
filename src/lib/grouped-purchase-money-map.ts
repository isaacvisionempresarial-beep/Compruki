import type { CatalogProduct } from "@/lib/catalog";
import { unitSameShipDiscountCop } from "@/lib/grouped-purchase-math";
import type { GroupedPurchaseSettings } from "@/lib/grouped-purchase-types";

/** Mapa SKU → descuento COP por unidad adicional (calculado en servidor; no expone costo/flete). */
export function groupedPurchaseUnitDiscountBySku(
  products: CatalogProduct[],
  settings: GroupedPurchaseSettings,
): Record<string, number> {
  return Object.fromEntries(
    products.map((product) => [
      product.sku,
      unitSameShipDiscountCop(
        { price: product.price, cost: product.cost, shipping: product.shipping },
        settings,
      ),
    ]),
  );
}
