"use client";

import { ProfitabilityResultRowMeta } from "@/components/panel/profitability-results-row-meta";
import { ProfitabilityResultRowFigures } from "@/components/panel/profitability-results-row-figures";
import { cx } from "@/lib/cx";
import {
  type CostGuide,
  type PriceGuide,
  type ProductResult,
  type StoreOrder,
} from "@/lib/store-order";
import type { SizeKind } from "@/lib/catalog";
import { profitabilityResultGrid } from "@/components/panel/profitability-results-copy";

export function ProfitabilityResultRow({
  row,
  spanOrders,
  orders,
  priceGuides,
  costGuides,
  holds,
}: {
  row: ProductResult;
  spanOrders: StoreOrder[];
  orders: StoreOrder[];
  priceGuides: PriceGuide[];
  costGuides: CostGuide[];
  holds: Map<string, { orders: number; kind: SizeKind }>;
}) {
  return (
    <li className={cx("grid items-start gap-3 px-3 py-2 md:gap-4", profitabilityResultGrid)}>
      <ProfitabilityResultRowMeta
        row={row}
        spanOrders={spanOrders}
        orders={orders}
        priceGuides={priceGuides}
        costGuides={costGuides}
        holds={holds}
      />
      <ProfitabilityResultRowFigures row={row} />
    </li>
  );
}
