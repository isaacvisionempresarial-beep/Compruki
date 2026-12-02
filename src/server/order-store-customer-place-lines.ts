import { variantFits } from "@/lib/catalog";
import type { CheckoutInput, OrderLine } from "@/lib/store-order";
import { checkoutOrderLine, type CatalogProduct } from "@/server/order-store-customer-place-lines-build";

export function buildCheckoutLines(input: CheckoutInput, catalog: CatalogProduct[]): { error: string | null; lines: OrderLine[] } {
  const lines: OrderLine[] = [];
  for (const line of input.lines) {
    const product = catalog.find((item) => item.sku === line.sku.toUpperCase()), variant = (line.variant ?? "").trim();
    if (!product || !product.published || !product.available || !variantFits(product.variants, variant)) {
      return { error: "Un producto del carrito ya no se puede pedir. Vuelve a la tienda y revísalo.", lines: [] };
    }
    lines.push(checkoutOrderLine(product, line.quantity, variant));
  }
  return { error: null, lines };
}
