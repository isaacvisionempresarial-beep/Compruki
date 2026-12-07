import { variantFits } from "@/lib/catalog";
import { maxOrderQtyForStock, quantityBySku, trackedManualStock } from "@/lib/catalog-stock";
import type { CheckoutInput, OrderLine } from "@/lib/store-order";
import { checkoutOrderLine, type CatalogProduct } from "@/server/order-store-customer-place-lines-build";

export function buildCheckoutLines(
  input: CheckoutInput,
  catalog: CatalogProduct[],
): { error: string | null; lines: OrderLine[] } {
  const lines: OrderLine[] = [];
  for (const line of input.lines) {
    const product = catalog.find((item) => item.sku === line.sku.toUpperCase());
    const variant = (line.variant ?? "").trim();
    if (!product || !product.published || !product.available || !variantFits(product.variants, variant)) {
      return {
        error: "Un producto del carrito ya no se puede pedir. Vuelve a la tienda y revísalo.",
        lines: [],
      };
    }
    const maxQty = maxOrderQtyForStock(product.stock);
    if (!Number.isInteger(line.quantity) || line.quantity < 1 || line.quantity > maxQty) {
      return {
        error: `Cada producto se puede pedir de 1 a ${maxQty} unidades según disponibilidad.`,
        lines: [],
      };
    }
    lines.push(checkoutOrderLine(product, line.quantity, variant));
  }
  for (const product of catalog) {
    const tracked = trackedManualStock(product.stock);
    if (tracked == null) continue;
    const asked = quantityBySku(input.lines, product.sku);
    if (asked > tracked) {
      return {
        error: `No hay suficiente stock de ${product.title}. Disponible: ${tracked}.`,
        lines: [],
      };
    }
  }
  return { error: null, lines };
}
