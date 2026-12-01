"use client";

import { type CostGuide, type PriceGuide, type ProductResult, type StoreOrder } from "@/lib/store-order";
import { DashboardProductRow } from "@/components/panel/dashboard-product-row";
import { DashboardProductsTableHead } from "@/components/panel/dashboard-products-table-head";

export function DashboardProductsTable({
  productResults,
  storeInPeriod,
  storeOrders,
  priceGuides,
  costGuides,
  canManageOrderMoney,
}: {
  productResults: ProductResult[];
  storeInPeriod: StoreOrder[];
  storeOrders: StoreOrder[];
  priceGuides: PriceGuide[];
  costGuides: CostGuide[];
  canManageOrderMoney: boolean;
}) {
  return (
    <div className="elevate-1 mt-3 overflow-hidden rounded-[14px] border border-line bg-card">
      <DashboardProductsTableHead />
      <ul className="divide-y divide-line">
        {productResults.map((row) => (
          <DashboardProductRow
            key={row.sku}
            row={row}
            storeInPeriod={storeInPeriod}
            storeOrders={storeOrders}
            priceGuides={priceGuides}
            costGuides={costGuides}
            canManageOrderMoney={canManageOrderMoney}
          />
        ))}
      </ul>
    </div>
  );
}
