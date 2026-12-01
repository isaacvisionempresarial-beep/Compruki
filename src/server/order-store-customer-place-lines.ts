import { variantFits } from "@/lib/catalog";
import type { CheckoutInput, OrderLine } from "@/lib/store-order";
import type { listProducts } from "@/server/catalog-store";

type CatalogProduct = Awaited<ReturnType<typeof listProducts>>[number];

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
    lines.push({
      sku: product.sku,
      title: product.title,
      unitPrice: product.price,
      unitCost: product.cost,
      unitShipping: product.shipping,
      unitCommissions: product.commissions,
      quantity: line.quantity,
      ...(variant ? { variant, ...(product.sizeKind ? { sizeKind: product.sizeKind } : {}) } : {}),
    });
  }
  return { error: null, lines };
}