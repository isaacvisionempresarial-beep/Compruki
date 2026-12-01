import { DashboardEntradasPanel } from "@/components/panel/dashboard-entradas-panel";
import { DashboardStorePanel } from "@/components/panel/dashboard-store-panel";
import type { DashboardMainSectionsProps } from "@/components/panel/dashboard-main-sections-types";

export function DashboardMainSectionsStore({
  canManageOrderMoney,
  storePeriod,
  basis,
  onPeriodChange,
  onBasisChange,
  data,
}: Pick<
  DashboardMainSectionsProps,
  "canManageOrderMoney" | "storePeriod" | "basis" | "onPeriodChange" | "onBasisChange" | "data"
>) {
  return (
    <>
      <DashboardStorePanel
        storePeriod={storePeriod}
        basis={basis}
        onPeriodChange={onPeriodChange}
        onBasisChange={onBasisChange}
        storeCards={data.storeCards}
        storeSummary={data.storeSummary}
        periodShift={data.periodShift}
        canManageOrderMoney={canManageOrderMoney}
      />
      <DashboardEntradasPanel
        orderWorkYours={data.orderWork.yours}
        orderWorkOwnerMoney={data.orderWork.ownerMoney}
        syncWorkCount={data.syncWorkCount}
        canManageOrderMoney={canManageOrderMoney}
      />
    </>
  );
}
