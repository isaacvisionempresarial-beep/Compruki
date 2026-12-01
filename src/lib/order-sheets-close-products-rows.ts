import type { CloseOrder, OrderSpan } from "@/lib/order-close";
import type { CostGuide } from "@/lib/order-costs";
import { resultDriftNote, type PriceGuide } from "@/lib/order-drift";
import type { ProductResult } from "@/lib/order-close-types";
import { closeProductRowBlock } from "@/lib/order-sheets-close-products-row-block";

export function appendCloseProductRows<T extends CloseOrder>(lines: string[], products: ProductResult[], orders: T[], span: OrderSpan, priceGuides: PriceGuide[], costGuides: CostGuide[], rest: T[]) {
  if (products.some((row) => resultDriftNote(orders, row.sku, priceGuides, costGuides))) {
    lines.push("Si la ficha de hoy no es el precio o el costo guardado, va bajo ese producto. El margen y la utilidad siguen con lo guardado.");
  }
  for (const row of products) lines.push(...closeProductRowBlock(row, orders, span, priceGuides, costGuides, rest));
}
