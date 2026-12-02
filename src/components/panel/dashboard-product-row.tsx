"use client";

import { cx } from "@/lib/cx";
import { homeProductGrid } from "@/components/panel/dashboard-product-helpers";
import { DashboardProductRowFigures } from "@/components/panel/dashboard-product-row-figures";
import { DashboardProductRowMain } from "@/components/panel/dashboard-product-row-main";
import type { DashboardProductRowProps } from "@/components/panel/dashboard-product-row-props";

export function DashboardProductRow({ row, storeInPeriod, storeOrders, priceGuides, costGuides, canManageOrderMoney }: DashboardProductRowProps) {
  return (
    <li className={cx("grid items-start gap-3 px-3 py-2 md:gap-4", homeProductGrid)}>
      <DashboardProductRowMain row={row} storeInPeriod={storeInPeriod} storeOrders={storeOrders} priceGuides={priceGuides} costGuides={costGuides} />
      <DashboardProductRowFigures row={row} canManageOrderMoney={canManageOrderMoney} />
    </li>
  );
}
