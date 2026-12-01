"use client";

import { cx } from "@/lib/cx";
import { type CostGuide, type PriceGuide, type ProductResult, type StoreOrder } from "@/lib/store-order";
import { homeProductGrid } from "@/components/panel/dashboard-product-helpers";
import { DashboardProductRow } from "@/components/panel/dashboard-product-row";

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
      <div
        className={cx(
          "hidden items-end gap-4 border-b border-line bg-canvas px-3 py-2 text-[11px] font-semibold tracking-[0.08em] text-muted uppercase md:grid",
          homeProductGrid,
        )}
      >
        <span>Producto</span>
        <span className="text-right">Margen estimado</span>
        <span className="text-right">Utilidad realizada</span>
        <span className="text-right">Devuelto</span>
      </div>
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
