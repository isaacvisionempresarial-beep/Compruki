import { storedSkuLines } from "@/lib/order-drift";
import { skuCostGroupNote, skuCostGroups } from "@/lib/order-sku-cost-groups";
import type { Order, Product } from "@/lib/order-sku-cost-catalog-block-types";
import { outsideCostCopyNote, skuCostPreviewNote } from "@/lib/order-sku-cost-notes";
export function catalogDriftExtras(product: Product, orders: Order[], figures: Pick<Product, "cost" | "shipping" | "commissions">) {
  const stored = storedSkuLines(orders, product.sku);
  const notes = [skuCostGroupNote(skuCostGroups(stored, figures)), skuCostPreviewNote(orders, product.sku, { sku: product.sku, ...figures }), outsideCostCopyNote(stored, figures)];
  return notes.filter((note): note is NonNullable<typeof note> => Boolean(note));
}
