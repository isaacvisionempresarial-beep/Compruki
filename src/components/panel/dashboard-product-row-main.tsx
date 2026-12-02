import { DashboardProductRowNotes } from "@/components/panel/dashboard-product-row-notes";
import type { DashboardProductRowProps } from "@/components/panel/dashboard-product-row-props";
import { DashboardProductRowSources } from "@/components/panel/dashboard-product-row-sources";

type Props = Pick<DashboardProductRowProps, "row" | "storeInPeriod" | "storeOrders" | "priceGuides" | "costGuides">;

export function DashboardProductRowMain({ row, storeInPeriod, storeOrders, priceGuides, costGuides }: Props) {
  return (
    <div className="min-w-0">
      <p className="text-base font-bold">{row.title}</p><p className="mt-1 text-xs text-muted">{row.sku}</p>
      <DashboardProductRowNotes row={row} storeInPeriod={storeInPeriod} storeOrders={storeOrders} priceGuides={priceGuides} costGuides={costGuides} />
      <DashboardProductRowSources sources={row.sources} />
    </div>
  );
}
