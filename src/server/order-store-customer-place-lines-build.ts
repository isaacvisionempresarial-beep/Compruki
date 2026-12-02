import type { OrderLine } from "@/lib/store-order";
import type { listProducts } from "@/server/catalog-store";

export type CatalogProduct = Awaited<ReturnType<typeof listProducts>>[number];

export function checkoutOrderLine(product: CatalogProduct, quantity: number, variant: string): OrderLine {
  return {
    sku: product.sku, title: product.title, unitPrice: product.price, unitCost: product.cost,
    unitShipping: product.shipping, unitCommissions: product.commissions, quantity,
    ...(variant ? { variant, ...(product.sizeKind ? { sizeKind: product.sizeKind } : {}) } : {}),
  };
}
