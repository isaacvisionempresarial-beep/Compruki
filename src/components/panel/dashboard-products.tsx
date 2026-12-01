"use client";

import { CloseSheet } from "@/components/panel/close-sheet";
import { DashboardProductsEmpty } from "@/components/panel/dashboard-products-empty";
import { DashboardProductsHeader } from "@/components/panel/dashboard-products-header";
import { DashboardProductsTable } from "@/components/panel/dashboard-products-table";
import { type Period } from "@/lib/demo-data";
import { type CloseBasis, type CostGuide, type PriceGuide, type ProductResult, type SizeGuide, type StoreOrder } from "@/lib/store-order";
export { productSearchHaystack } from "@/components/panel/dashboard-product-helpers";

export function DashboardProductSection({
  productResults,
  productRows,
  widerStorePeriod,
  storePeriod,
  basis,
  storeInPeriod,
  storeOrders,
  sizeGuides,
  priceGuides,
  costGuides,
  canManageOrderMoney,
}: {
  productResults: ProductResult[];
  productRows: ProductResult[];
  widerStorePeriod: Period | null;
  storePeriod: Period;
  basis: CloseBasis;
  storeInPeriod: StoreOrder[];
  storeOrders: StoreOrder[];
  sizeGuides: SizeGuide[];
  priceGuides: PriceGuide[];
  costGuides: CostGuide[];
  canManageOrderMoney: boolean;
}) {
  return (
    <section className="mt-4" aria-labelledby="por-producto">
      <DashboardProductsHeader productCount={productResults.length} />
      {productResults.length === 0 ? (
        <DashboardProductsEmpty productRows={productRows} widerStorePeriod={widerStorePeriod} basis={basis} />
      ) : (
        <DashboardProductsTable
          productResults={productResults}
          storeInPeriod={storeInPeriod}
          storeOrders={storeOrders}
          priceGuides={priceGuides}
          costGuides={costGuides}
          canManageOrderMoney={canManageOrderMoney}
        />
      )}
      <CloseSheet
        orders={storeInPeriod}
        rest={storeOrders.filter((order) => !storeInPeriod.some((shown) => shown.number === order.number))}
        period={storePeriod}
        basis={basis}
        guides={sizeGuides}
        priceGuides={priceGuides}
        costGuides={costGuides}
        fieldId="cierre-tienda"
      />
    </section>
  );
}
