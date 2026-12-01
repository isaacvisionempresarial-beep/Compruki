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

export function OrdersAttentionQueueRow({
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