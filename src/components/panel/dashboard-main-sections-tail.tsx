import { DashboardAttentionSection } from "@/components/panel/dashboard-attention";
import { DashboardProductSection } from "@/components/panel/dashboard-products";
import type { DashboardMainSectionsProps } from "@/components/panel/dashboard-main-sections-types";

type TailProps = Pick<
  DashboardMainSectionsProps,
  | "storeOrders"
  | "sizeGuides"
  | "priceGuides"
  | "costGuides"
  | "canManageOrderMoney"
  | "storePeriod"
  | "basis"
  | "data"
>;

export function DashboardMainSectionsTail({
  storeOrders,
  sizeGuides,
  priceGuides,
  costGuides,
  canManageOrderMoney,
  storePeriod,
  basis,
  data,
}: TailProps) {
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
