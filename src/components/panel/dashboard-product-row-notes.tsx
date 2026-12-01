import { resultDriftNote } from "@/lib/store-order";
import { outsideCopyNote, periodCostPreview } from "@/components/panel/dashboard-product-helpers";
import type { DashboardProductRowProps } from "@/components/panel/dashboard-product-row-props";

export function DashboardProductRowNotes({ row, storeInPeriod, storeOrders, priceGuides, costGuides }: Omit<DashboardProductRowProps, "canManageOrderMoney">) {
  const drift = resultDriftNote(storeInPeriod, row.sku, priceGuides, costGuides);
  const periodCost = periodCostPreview(storeInPeriod, storeOrders, row.sku, costGuides);
  const outside = outsideCopyNote(storeOrders, row.sku, costGuides);

  return (
    <>
      {drift ? <p className="mt-1 text-xs leading-5 text-warning">{drift}</p> : null}
      {periodCost ? <p className="mt-1 text-xs leading-5">{periodCost}</p> : null}
      {outside ? <p className="mt-1 text-xs leading-5">{outside}</p> : null}
    </>
  );
}
