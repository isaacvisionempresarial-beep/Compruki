"use client";

import { sizeCountPhrase } from "@/components/panel/profitability-results-copy";
import { ProfitabilityResultRowMetaSources } from "@/components/panel/profitability-results-row-meta-sources";
import { profitabilityResultRowMetaDerived } from "@/components/panel/profitability-results-row-meta-derived";
import type { ProfitabilityResultRowMetaProps } from "@/components/panel/profitability-results-row-meta-props";

export function ProfitabilityResultRowMeta({
  row,
  spanOrders,
  orders,
  priceGuides,
  costGuides,
  holds,
}: ProfitabilityResultRowMetaProps) {
  const { drift, periodCost, outsideCopy, holdPhrase } = profitabilityResultRowMetaDerived(
    row,
    spanOrders,
    orders,
    priceGuides,
    costGuides,
    holds,
  );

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
      {holdPhrase ? <p className="mt-2 text-sm leading-5 text-warning">{holdPhrase}</p> : null}
      <ProfitabilityResultRowMetaSources row={row} />
    </div>
  );
}