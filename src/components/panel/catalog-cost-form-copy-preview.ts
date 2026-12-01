import {
  orderMargin,
  orderRealizedMargin,
  type StoreOrder,
} from "@/lib/store-order";

export function catalogCostPreview(order: StoreOrder, adoptedLines: StoreOrder["lines"]) {
  return {
    beforeEstimated: orderMargin(order),
    estimated: orderMargin({ ...order, lines: adoptedLines }),
    beforeRealized: orderRealizedMargin(order),
    realized: orderRealizedMargin({ ...order, lines: adoptedLines }),
  };
}

export type CatalogCostPreview = ReturnType<typeof catalogCostPreview>;
