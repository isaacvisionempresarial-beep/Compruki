"use client";

import { cx } from "@/lib/cx";
import { resultDriftNote } from "@/lib/store-order";
import {
  homeProductGrid,
  outsideCopyNote,
  periodCostPreview,
} from "@/components/panel/dashboard-product-helpers";
import { DashboardProductRowFigures } from "@/components/panel/dashboard-product-row-figures";
import type { DashboardProductRowProps } from "@/components/panel/dashboard-product-row-props";
import { DashboardProductRowSources } from "@/components/panel/dashboard-product-row-sources";

export function DashboardProductRow({
  row,
  storeInPeriod,
  storeOrders,
  priceGuides,
  costGuides,
  canManageOrderMoney,
}: DashboardProductRowProps) {
  const drift = resultDriftNote(storeInPeriod, row.sku, priceGuides, costGuides);
  const periodCost = periodCostPreview(storeInPeriod, storeOrders, row.sku, costGuides);
  const outside = outsideCopyNote(storeOrders, row.sku, costGuides);

  return (
    <li className={cx("grid items-start gap-3 px-3 py-2 md:gap-4", homeProductGrid)}>
      <div className="min-w-0">
        <p className="text-base font-bold">{row.title}</p>
        <p className="mt-1 text-xs text-muted">{row.sku}</p>
        {drift ? <p className="mt-1 text-xs leading-5 text-warning">{drift}</p> : null}
        {periodCost ? <p className="mt-1 text-xs leading-5">{periodCost}</p> : null}
        {outside ? <p className="mt-1 text-xs leading-5">{outside}</p> : null}
        <DashboardProductRowSources sources={row.sources} />
      </div>
      <DashboardProductRowFigures row={row} canManageOrderMoney={canManageOrderMoney} />
    </li>
  );
}
