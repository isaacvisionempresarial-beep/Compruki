"use client";

import Link from "next/link";
import { formatDay } from "@/lib/format";
import { orderFocusHref, type CostGuide, type PriceGuide, type StoreOrder } from "@/lib/store-order";
import type { DashboardAttentionWaitingRow } from "@/components/panel/dashboard-attention-shared";
import { dashboardAttentionRowMeta } from "@/components/panel/dashboard-attention-row-derived";
import { DashboardAttentionRowAside } from "@/components/panel/dashboard-attention-row-aside";
import { DashboardAttentionRowNotes } from "@/components/panel/dashboard-attention-row-notes";

export function DashboardAttentionRow({
  row,
  storeOrders,
  priceGuides,
  costGuides,
  canManageOrderMoney,
}: {
  row: DashboardAttentionWaitingRow;
  storeOrders: StoreOrder[];
  priceGuides: PriceGuide[];
  costGuides: CostGuide[];
  canManageOrderMoney: boolean;
}) {
  const { order, meta, driftNote, costNote, copyNote, costAside, hold } = dashboardAttentionRowMeta(
    row,
    storeOrders,
    priceGuides,
    costGuides,
    canManageOrderMoney,
  );

  return (
    <li>
      <Link
        href={orderFocusHref(order.number)}
        className="flex flex-col gap-2 px-3 py-2 hover:bg-canvas sm:flex-row sm:items-center sm:gap-3"
      >
        <span className="w-[4.75rem] shrink-0">
          <span className="block text-sm font-bold">{order.number}</span>
          <span className="block text-xs text-muted">{formatDay(order.createdAt.slice(0, 10))}</span>
        </span>
        <DashboardAttentionRowNotes
          customerName={order.customerName}
          meta={meta}
          queueTitle={row.queueTitle}
          note={row.note}
          driftNote={driftNote}
          costNote={costNote}
          costAside={costAside}
          copyNote={copyNote}
          hold={hold}
        />
        <DashboardAttentionRowAside order={order} cta={row.cta} />
      </Link>
    </li>
  );
}
