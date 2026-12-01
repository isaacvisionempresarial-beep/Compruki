import {
  BuyerNoteReview,
  ClosedDepartmentForm,
  DeliveryForm,
} from "@/components/panel/order-panel-forms";
import { OrderEditorDeliveryMatches } from "@/components/panel/order-editor-delivery-matches";
import { OrderEditorDeliverySummary } from "@/components/panel/order-editor-delivery-summary";
import {
  canEditDelivery,
  needsClosedDepartment,
  samePhoneMatches,
  type StoreOrder,
} from "@/lib/store-order";

export function OrderEditorDelivery({ order, orders }: { order: StoreOrder; orders: StoreOrder[] }) {
  const phoneMatches = samePhoneMatches(order, orders);

  return (
    <section
      className="elevate-1 rounded-[14px] border border-line bg-card px-3 py-2"
      aria-labelledby="pedido-entrega"
    >
      <p className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Destino</p>
      <h2 id="pedido-entrega" className="mt-0.5 scroll-mt-24 text-sm font-semibold">
        Entrega
      </h2>
      <OrderEditorDeliverySummary order={order} />
      <OrderEditorDeliveryMatches phoneMatches={phoneMatches} />
      {order.buyerNote ? <BuyerNoteReview order={order} /> : null}
      {canEditDelivery(order) ? <DeliveryForm order={order} /> : null}
      {needsClosedDepartment(order) ? <ClosedDepartmentForm order={order} /> : null}
    </section>
  );
}
