import { CatalogCostForm, FreightForm } from "@/components/panel/order-panel-forms";
import { formatCop } from "@/lib/format";
import { orderPriceStayNote, payableTotalLabel, type CostGuide, type PriceGuide, type StoreOrder } from "@/lib/store-order";

export function OrderEditorProductsSummary({ order, priceGuides, costGuides, canManageOrderMoney }: { order: StoreOrder; priceGuides: PriceGuide[]; costGuides: CostGuide[]; canManageOrderMoney: boolean; }) {
  const priceStay = orderPriceStayNote(order, priceGuides);
  return (
    <>
      {priceStay ? <p className="mt-2 text-sm leading-5 text-warning">{priceStay}</p> : null}
      <p className="mt-2 text-sm font-extrabold tabular-nums">{payableTotalLabel(order.status)} {formatCop(order.total)}</p>
      <CatalogCostForm order={order} guides={costGuides} canManageOrderMoney={canManageOrderMoney} />
      <FreightForm order={order} canManageOrderMoney={canManageOrderMoney} />
    </>
  );
}
