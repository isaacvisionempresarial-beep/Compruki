import { queueGrid } from "@/components/panel/orders-screen-shared";
import { OrdersAttentionQueueRowNote } from "@/components/panel/orders-attention-queue-row-note";
import type { OrdersAttentionQueueRowProps } from "@/components/panel/orders-attention-queue-row-props";
import { cx } from "@/lib/cx";
import { formatDay } from "@/lib/format";
import { attentionQueueOpensSync, attentionQueueOrderHref } from "@/lib/store-order";

export function OrdersAttentionQueueRow({
  queueId,
  row,
  costGuides,
  canManageOrderMoney,
  priceGuides,
}: OrdersAttentionQueueRowProps) {
  const order = row.order;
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
        <OrdersAttentionQueueRowNote
          rowNote={row.note}
          also={row.also}
          order={order}
          costGuides={costGuides}
          canManageOrderMoney={canManageOrderMoney}
          priceGuides={priceGuides}
        />
        <span className="whitespace-nowrap font-semibold text-primary md:pt-0.5">{row.cta}</span>
      </a>
    </li>
  );
}