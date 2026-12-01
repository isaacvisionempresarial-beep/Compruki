"use client";

import { CollectedPill, StatusPill } from "@/components/panel/status-pill";
import { orderGrid, rowWarnings } from "@/components/panel/orders-screen-shared";
import { cx } from "@/lib/cx";
import { formatCop, formatDay } from "@/lib/format";
import {
  accountHoldNote,
  costDrift,
  costDriftNote,
  orderCostCopyNote,
  orderFocusHref,
  orderPriceStayNote,
  type CostGuide,
  type PriceGuide,
  type SizeGuide,
  type StoreOrder,
} from "@/lib/store-order";

export function OrdersListRow({
  order,
  sizeGuides,
  priceGuides,
  costGuides,
  canManageOrderMoney,
}: {
  order: StoreOrder;
  sizeGuides: SizeGuide[];
  priceGuides: PriceGuide[];
  costGuides: CostGuide[];
  canManageOrderMoney: boolean;
}) {
  const notes = rowWarnings(order, sizeGuides, canManageOrderMoney);
  const drift = orderPriceStayNote(order, priceGuides);
  const costNote = costDriftNote(costDrift(order, costGuides));
  const copyNote = orderCostCopyNote(order, costGuides);
  const hold = drift || costNote ? accountHoldNote(order.status) : "";

  return (
    <li>
      <a
        href={orderFocusHref(order.number)}
        className={cx("grid items-start gap-3 px-3 py-2 hover:bg-canvas md:gap-4", orderGrid)}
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
          {notes.map((note) => (
            <span key={note} className="mt-2 block text-sm leading-5 text-warning">
              {note}
            </span>
          ))}
          {drift ? <span className="mt-2 block text-sm leading-5 text-warning">{drift}</span> : null}
          {costNote ? <span className="mt-2 block text-sm leading-5 text-warning">{costNote}</span> : null}
          {copyNote ? <span className="mt-1 block text-sm leading-5">{copyNote}</span> : null}
          {hold ? <span className="mt-2 block text-sm leading-5 text-warning">{hold}</span> : null}
        </span>
        <span className="text-sm font-semibold tabular-nums md:pt-0.5 md:text-right">
          <span className="mb-1 block text-[10px] font-bold tracking-[0.08em] text-muted uppercase md:hidden">
            Total guardado
          </span>
          {formatCop(order.total)}
        </span>
        <span className="md:pt-0.5">
          <span className="mb-1 block text-[10px] font-bold tracking-[0.08em] text-muted uppercase md:hidden">
            Estado
          </span>
          <span className="inline-flex flex-wrap items-center gap-1.5">
            <StatusPill status={order.status} />
            {order.collected ? <CollectedPill /> : null}
          </span>
        </span>
        <span className="text-sm font-semibold text-primary md:pt-0.5">Abrir</span>
      </a>
    </li>
  );
}
