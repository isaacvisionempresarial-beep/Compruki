import { DashboardMainSectionsStore } from "@/components/panel/dashboard-main-sections-store";
import { DashboardMainSectionsTail } from "@/components/panel/dashboard-main-sections-tail";
import type { DashboardMainSectionsProps } from "@/components/panel/dashboard-main-sections-types";

export function DashboardMainSectionsLower({
  storeOrders,
  sizeGuides,
  priceGuides,
  costGuides,
  canManageOrderMoney,
  storePeriod,
  basis,
  onPeriodChange,
  onBasisChange,
  data,
}: DashboardMainSectionsProps) {
  return (
    <>
      <DashboardMainSectionsStore
        canManageOrderMoney={canManageOrderMoney}
        storePeriod={storePeriod}
        basis={basis}
        onPeriodChange={onPeriodChange}
        onBasisChange={onBasisChange}
        data={data}
      />
      <DashboardMainSectionsTail
        storeOrders={storeOrders}
        sizeGuides={sizeGuides}
        priceGuides={priceGuides}
        costGuides={costGuides}
        canManageOrderMoney={canManageOrderMoney}
        storePeriod={storePeriod}
        basis={basis}
        data={data}
      />
    </>
  );
}