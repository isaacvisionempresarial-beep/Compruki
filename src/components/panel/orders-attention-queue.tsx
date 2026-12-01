import { queueGrid, workQueues } from "@/components/panel/orders-screen-shared";
import { cx } from "@/lib/cx";
import { formatDay } from "@/lib/format";
import {
  attentionCostAside,
  attentionQueueOpensSync,
  attentionQueueOrderHref,
  orderPriceStayNote,
  type CostGuide,
  type PriceGuide,
  type StoreOrder,
} from "@/lib/store-order";

type AttentionQueue = ReturnType<typeof workQueues>[number];
type AttentionRow = AttentionQueue["rows"][number];

export function OrdersAttentionQueueSection({
  queue,
  costGuides,
  canManageOrderMoney,
  priceGuides,
}: {
  queue: AttentionQueue;
  costGuides: CostGuide[];
  canManageOrderMoney: boolean;
  priceGuides: PriceGuide[];
}) {
  return (
    <section className="mt-3 first:mt-0" aria-labelledby={queue.id}>
      <p className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Paso</p>
      <h3 id={queue.id} className="mt-0.5 text-sm font-semibold">
        {queue.title} ({queue.rows.length})
      </h3>
      <p className="mt-0.5 text-xs leading-5 text-muted">{queue.hint}</p>
      <div className="elevate-1 mt-2 overflow-hidden rounded-[14px] border border-line bg-card">
        <OrdersAttentionQueueHeader />
        <ul className="divide-y divide-line">
          {queue.rows.map((row) => (
            <OrdersAttentionQueueRow
              key={row.order.id}
              queueId={queue.id}
              row={row}
              costGuides={costGuides}
              canManageOrderMoney={canManageOrderMoney}
              priceGuides={priceGuides}
            />
          ))}
        </ul>
      </div>
    </section>
  );
}

function OrdersAttentionQueueHeader() {
  return (
    <div
      className={cx(
        "hidden items-end gap-4 border-b border-line bg-canvas px-3 py-2 text-[11px] font-semibold tracking-[0.08em] text-muted uppercase md:grid",
        queueGrid,
      )}
    >
      <span>Pedido</span>
      <span>Cliente</span>
      <span>Siguiente paso</span>
      <span className="whitespace-nowrap">Herramienta</span>
    </div>
  );
}

function OrdersAttentionQueueRow({
  queueId,
  row,
  costGuides,
  canManageOrderMoney,
  priceGuides,
}: {
  queueId: string;
  row: AttentionRow;
  costGuides: CostGuide[];
  canManageOrderMoney: boolean;
  priceGuides: PriceGuide[];
}) {
  const order: StoreOrder = row.order;
  return (
    <li>
      <a
        href={attentionQueueOrderHref(queueId, order.number)}
        title={attentionQueueOpensSync(queueId) ? " El total guardado no cambia." : ""}
        className={cx("grid items-start gap-3 px-3 py-2 text-sm hover:bg-canvas md:gap-4", queueGrid)}
      >
        <span>
          <span className="text-sm font-bold">{order.number}</span>
          <span className="mt-1 block text-xs text-muted">{formatDay(order.createdAt.slice(0, 10))}</span>
        </span>
        <span className="min-w-0">
          <span className="block font-semibold">{order.customerName}</span>
          <span className="mt-1 block text-xs text-muted">
            {order.city}
            {order.department ? ` · ${order.department}` : ""}
          </span>
        </span>
        <span className="min-w-0 leading-5">
          <span className="mb-1 block text-[10px] font-bold tracking-[0.08em] text-muted uppercase md:hidden">
            Siguiente paso
          </span>
          <span className="font-semibold text-warning">{row.note}</span>
          {row.also.length > 0 ? (
            <span className="mt-1 block text-xs text-muted">También: {row.also.join(", ")}</span>
          ) : null}
          {attentionCostAside(row.note, order, costGuides, canManageOrderMoney) ? (
            <span className="mt-1 block text-xs leading-5 text-muted">
              {attentionCostAside(row.note, order, costGuides, canManageOrderMoney)}
            </span>
          ) : null}
          {orderPriceStayNote(order, priceGuides) ? (
            <span className="mt-1 block text-xs leading-5 text-warning">{orderPriceStayNote(order, priceGuides)}</span>
          ) : null}
        </span>
        <span className="whitespace-nowrap font-semibold text-primary md:pt-0.5">{row.cta}</span>
      </a>
    </li>
  );
}