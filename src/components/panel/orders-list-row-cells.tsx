import { formatDay } from "@/lib/format";
import type { StoreOrder } from "@/lib/store-order";
import type { ordersListRowDerived } from "@/components/panel/orders-list-row-derived";
import { OrdersListRowMeta } from "@/components/panel/orders-list-row-meta";
import { OrdersListRowNotes } from "@/components/panel/orders-list-row-notes";

export function OrdersListRowCells({ order, view }: { order: StoreOrder; view: ReturnType<typeof ordersListRowDerived> }) {
  return (
    <>
      <span>
        <span className="text-sm font-bold">{order.number}</span><span className="mt-1 block text-xs text-muted">{formatDay(order.createdAt.slice(0, 10))}</span>
      </span>
      <OrdersListRowNotes customerName={order.customerName} city={order.city} department={order.department ?? ""} notes={view.notes} drift={view.drift} costNote={view.costNote} copyNote={view.copyNote} hold={view.hold} />
      <OrdersListRowMeta order={order} />
    </>
  );
}
