"use client";

import {
  pendingSizeHoldPhrase,
  resultDriftNote,
  type CostGuide,
  type PriceGuide,
  type ProductResult,
  type StoreOrder,
} from "@/lib/store-order";
import type { SizeKind } from "@/lib/catalog";
import { outsideCopyNote, periodCostPreview } from "@/components/panel/profitability-screen-shared";
import { sizeCountPhrase } from "@/components/panel/profitability-results-copy";
import { ProfitabilityResultRowMetaSources } from "@/components/panel/profitability-results-row-meta-sources";

export function ProfitabilityResultRowMeta({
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
  const drift = resultDriftNote(spanOrders, row.sku, priceGuides, costGuides);
  const periodCost = periodCostPreview(spanOrders, orders, row.sku, costGuides);
  const outsideCopy = outsideCopyNote(orders, row.sku, costGuides);
  const hold = holds.get(row.sku);

  return (
    <div className="min-w-0">
      <h3 className="text-sm font-bold">{row.title}</h3>
      <p className="mt-0.5 text-xs text-muted">{row.sku}</p>
      {drift ? <p className="mt-1 text-xs leading-5 text-warning">{drift}</p> : null}
      {periodCost ? <p className="mt-1 text-xs leading-5">{periodCost}</p> : null}
      {outsideCopy ? <p className="mt-1 text-xs leading-5">{outsideCopy}</p> : null}
      {row.sizes.length > 0 ? (
        <ul className="mt-2 grid gap-1 text-sm leading-5" aria-label={`Tallas o tamaños de ${row.title}`}>
          {row.sizes.map((size) => (
            <li key={size.label}>
              <span className="font-semibold">{size.label}.</span> {sizeCountPhrase(size)}
            </li>
          ))}
        </ul>
      ) : null}
      {hold ? (
        <p className="mt-2 text-sm leading-5 text-warning">{pendingSizeHoldPhrase(hold.orders, hold.kind)}</p>
      ) : null}
      <ProfitabilityResultRowMetaSources row={row} />
    </div>
  );
}
