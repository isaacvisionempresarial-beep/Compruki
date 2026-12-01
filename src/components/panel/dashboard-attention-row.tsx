"use client";

import Link from "next/link";
import { orderFocusHref } from "@/lib/store-order";
import { dashboardAttentionRowMeta } from "@/components/panel/dashboard-attention-row-derived";
import { DashboardAttentionRowAside } from "@/components/panel/dashboard-attention-row-aside";
import { DashboardAttentionRowIdentity } from "@/components/panel/dashboard-attention-row-identity";
import { DashboardAttentionRowNotes } from "@/components/panel/dashboard-attention-row-notes";
import type { DashboardAttentionRowProps } from "@/components/panel/dashboard-attention-row-props";

export function DashboardAttentionRow({
  row,
  storeOrders,
  priceGuides,
  costGuides,
  canManageOrderMoney,
}: DashboardAttentionRowProps) {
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
        <DashboardAttentionRowIdentity number={order.number} createdAt={order.createdAt} />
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
