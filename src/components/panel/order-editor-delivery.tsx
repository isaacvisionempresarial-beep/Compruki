import Link from "next/link";
import {
  BuyerNoteReview,
  ClosedDepartmentForm,
  DeliveryForm,
} from "@/components/panel/order-panel-forms";
import { STATUS_LABEL } from "@/lib/demo-data";
import {
  canEditDelivery,
  needsClosedDepartment,
  orderFocusHref,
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
      <p className="mt-2 text-sm text-muted">
        {order.phone}
        {order.document ? ` · Cédula ${order.document}` : ""}
        {" · "}
        {order.address}
        {order.reference ? ` · ${order.reference}` : ""}
      </p>
      {order.phone ? (
        <p className="mt-2">
          <Link
            href={`/panel/inbox?phone=${encodeURIComponent(order.phone)}&name=${encodeURIComponent(order.customerName || "")}`}
            className="inline-flex h-8 items-center rounded-[8px] border border-line bg-canvas px-2.5 text-xs font-semibold text-ink hover:bg-subtle"
          >
            Abrir en Inbox
          </Link>
        </p>
      ) : null}
      {phoneMatches.length > 0 ? (
        <div className="mt-3">
          <p className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">También</p>
          <p className="mt-0.5 text-sm font-semibold">Este celular también está en</p>
          <ul className="mt-1 space-y-1">
            {phoneMatches.map((item) => (
              <li key={item.id}>
                <a href={orderFocusHref(item.number)} className="text-sm font-semibold underline-offset-2 hover:underline">
                  {item.number}
                </a>
                <span className="text-sm text-muted"> · {STATUS_LABEL[item.status]}</span>
              </li>
            ))}
          </ul>
        </div>
      ) : null}
      {order.buyerNote ? <BuyerNoteReview order={order} /> : null}
      {canEditDelivery(order) ? <DeliveryForm order={order} /> : null}
      {needsClosedDepartment(order) ? <ClosedDepartmentForm order={order} /> : null}
    </section>
  );
}
