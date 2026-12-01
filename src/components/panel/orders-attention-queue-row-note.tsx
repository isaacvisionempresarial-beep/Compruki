import {
  attentionCostAside,
  orderPriceStayNote,
  type CostGuide,
  type PriceGuide,
  type StoreOrder,
} from "@/lib/store-order";

export function OrdersAttentionQueueRowNote({
  rowNote,
  also,
  order,
  costGuides,
  canManageOrderMoney,
  priceGuides,
}: {
  rowNote: string;
  also: string[];
  order: StoreOrder;
  costGuides: CostGuide[];
  canManageOrderMoney: boolean;
  priceGuides: PriceGuide[];
}) {
  const costAside = attentionCostAside(rowNote, order, costGuides, canManageOrderMoney);
  const priceStay = orderPriceStayNote(order, priceGuides);

  return (
    <span className="min-w-0 leading-5">
      <span className="mb-1 block text-[10px] font-bold tracking-[0.08em] text-muted uppercase md:hidden">
        Siguiente paso
      </span>
      <span className="font-semibold text-warning">{rowNote}</span>
      {also.length > 0 ? (
        <span className="mt-1 block text-xs text-muted">También: {also.join(", ")}</span>
      ) : null}
      {costAside ? <span className="mt-1 block text-xs leading-5 text-muted">{costAside}</span> : null}
      {priceStay ? <span className="mt-1 block text-xs leading-5 text-warning">{priceStay}</span> : null}
    </span>
  );
}
