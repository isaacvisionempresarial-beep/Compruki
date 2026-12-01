import { DashboardAttentionSection } from "@/components/panel/dashboard-attention";
import { DashboardProductSection } from "@/components/panel/dashboard-products";
import type { DashboardMainSectionsTailProps } from "@/components/panel/dashboard-main-sections-tail-props";

export function DashboardMainSectionsTail({ storeOrders, sizeGuides, priceGuides, costGuides, canManageOrderMoney, storePeriod, basis, data }: DashboardMainSectionsTailProps) {
  const shared = { storeOrders, sizeGuides, priceGuides, costGuides, canManageOrderMoney };
  return (
    <>
      <DashboardProductSection
        productResults={data.productResults} productRows={data.productRows} widerStorePeriod={data.widerStorePeriod}
        storePeriod={storePeriod} basis={basis} storeInPeriod={data.storeInPeriod} {...shared}
      />

      <DashboardAttentionSection waiting={data.waiting} attentionEmpty={data.attention.length === 0} {...shared} />
    </>
  );
}
