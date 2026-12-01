import { variantFits } from "@/lib/catalog";
import type { OrderableProduct } from "@/server/catalog-store";
import type { DraftLine } from "@/components/panel/order-panel-lines-form-item-types";

export function linesFormSizeHold(lines: DraftLine[], products: OrderableProduct[]) {
  return lines.some((line) => {
    const product = products.find((item) => item.sku === line.sku);
    return Boolean(product?.sizeKind && product.variants.length > 0 && !variantFits(product.variants, line.variant ?? ""));
  });
}