"use client";

import { cx } from "@/lib/cx";
import { homeProductGrid } from "@/components/panel/dashboard-product-helpers";
import { DashboardProductRowFigures } from "@/components/panel/dashboard-product-row-figures";
import { DashboardProductRowNotes } from "@/components/panel/dashboard-product-row-notes";
import type { DashboardProductRowProps } from "@/components/panel/dashboard-product-row-props";
import { DashboardProductRowSources } from "@/components/panel/dashboard-product-row-sources";

export function DashboardProductRow({ row, storeInPeriod, storeOrders, priceGuides, costGuides, canManageOrderMoney }: DashboardProductRowProps) {
  return (
    <li className={cx("grid items-start gap-3 px-3 py-2 md:gap-4", homeProductGrid)}>
      <div className="min-w-0">
        <p className="text-base font-bold">{row.title}</p><p className="mt-1 text-xs text-muted">{row.sku}</p>
        <DashboardProductRowNotes row={row} storeInPeriod={storeInPeriod} storeOrders={storeOrders} priceGuides={priceGuides} costGuides={costGuides} />
        <DashboardProductRowSources sources={row.sources} />
      </div>
      <DashboardProductRowFigures row={row} canManageOrderMoney={canManageOrderMoney} />
    </li>
  );
}
