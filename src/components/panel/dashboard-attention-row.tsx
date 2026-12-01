"use client";

import Link from "next/link";
import { CollectedPill, StatusPill } from "@/components/panel/status-pill";
import { formatCop, formatDay } from "@/lib/format";
import {
  accountHoldNote,
  attentionCostAside,
  costDrift,
  costDriftNote,
  lineName,
  orderCostCopyNote,
  orderFocusHref,
  orderPriceStayNote,
  samePhoneMatches,
  type CostGuide,
  type PriceGuide,
  type StoreOrder,
} from "@/lib/store-order";
import type { DashboardAttentionWaitingRow } from "@/components/panel/dashboard-attention-shared";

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
  const order = row.order;
  const phoneCount = samePhoneMatches(order, storeOrders).length;
  const place = [order.city, order.department].filter(Boolean).join(" · ");
  const products = order.lines.map((line) => `${line.quantity} × ${lineName(line)}`).join(", ");
  const driftNote = orderPriceStayNote(order, priceGuides);
  const costNote = costDriftNote(costDrift(order, costGuides));
  const copyNote = orderCostCopyNote(order, costGuides);
  const costAside = attentionCostAside(row.note, order, costGuides, canManageOrderMoney);
  const hold = driftNote || costNote ? accountHoldNote(order.status) : "";
  const meta = [
    place,
    products,
    order.campaignEntry ? "Campaña" : "",
    phoneCount === 1 ? "mismo celular en otro" : phoneCount > 1 ? `mismo celular en ${phoneCount} más` : "",
    row.also.length > 0 ? `También: ${row.also.join(", ")}` : "",
  ]
    .filter(Boolean)
    .join(" · ");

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
        <span className="min-w-0 flex-1">
          <span className="block truncate font-semibold">{order.customerName}</span>
          <span className="mt-0.5 block truncate text-xs text-muted" title={meta}>
            {meta}
          </span>
          <span className="mt-0.5 block text-[10px] font-bold tracking-[0.08em] text-muted uppercase">
            {row.queueTitle}
          </span>
          <span className="block truncate text-sm font-semibold text-warning" title={row.note}>
            {row.note}
          </span>
          {driftNote ? (
            <span className="mt-0.5 block text-xs leading-5 text-warning" title={driftNote}>
              {driftNote}
            </span>
          ) : null}
          {costNote ? (
            <span className="mt-0.5 block text-xs leading-5 text-warning" title={costNote}>
              {costNote}
            </span>
          ) : null}
          {costAside ? (
            <span className="mt-0.5 block text-xs leading-5">{costAside}</span>
          ) : copyNote ? (
            <span className="mt-0.5 block text-xs leading-5">{copyNote}</span>
          ) : null}
          {hold ? (
            <span className="mt-0.5 block text-xs leading-5 text-warning" title={hold}>
              {hold}
            </span>
          ) : null}
        </span>
        <span className="flex shrink-0 flex-wrap items-center gap-2 sm:justify-end">
          <span className="text-right">
            <span className="block text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Total guardado</span>
            <span className="text-sm font-semibold tabular-nums whitespace-nowrap">{formatCop(order.total)}</span>
          </span>
          <span className="inline-flex flex-wrap items-center gap-1.5">
            <StatusPill status={order.status} />
            {order.collected ? <CollectedPill /> : null}
          </span>
          <span className="text-sm font-semibold whitespace-nowrap text-primary">{row.cta}</span>
        </span>
      </Link>
    </li>
  );
}