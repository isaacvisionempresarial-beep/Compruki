import { DashboardAttentionSection } from "@/components/panel/dashboard-attention";
import { DashboardProductSection } from "@/components/panel/dashboard-products";
import type { DashboardMainSectionsTailProps } from "@/components/panel/dashboard-main-sections-tail-props";

export function DashboardMainSectionsTail({
  storeOrders,
  sizeGuides,
  priceGuides,
  costGuides,
  canManageOrderMoney,
  storePeriod,
  basis,
  data,
}: DashboardMainSectionsTailProps) {
  return (
    <>
      <DashboardProductSection
        productResults={data.productResults}
        productRows={data.productRows}
        widerStorePeriod={data.widerStorePeriod}
        storePeriod={storePeriod}
        basis={basis}
        storeInPeriod={data.storeInPeriod}
        storeOrders={storeOrders}
        sizeGuides={sizeGuides}
        priceGuides={priceGuides}
        costGuides={costGuides}
        canManageOrderMoney={canManageOrderMoney}
      />

      <DashboardAttentionSection
        waiting={data.waiting}
        attentionEmpty={data.attention.length === 0}
        storeOrders={storeOrders}
        sizeGuides={sizeGuides}
        priceGuides={priceGuides}
        costGuides={costGuides}
        canManageOrderMoney={canManageOrderMoney}
      />
    </>
  );
}