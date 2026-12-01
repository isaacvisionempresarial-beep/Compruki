"use client";

import Link from "next/link";
import { orderFocusHref } from "@/lib/store-order";
import { dashboardAttentionRowMeta } from "@/components/panel/dashboard-attention-row-derived";
import { DashboardAttentionRowContent } from "@/components/panel/dashboard-attention-row-content";
import type { DashboardAttentionRowProps } from "@/components/panel/dashboard-attention-row-props";

export function DashboardAttentionRow({ row, storeOrders, priceGuides, costGuides, canManageOrderMoney }: DashboardAttentionRowProps) {
  const derived = dashboardAttentionRowMeta(row, storeOrders, priceGuides, costGuides, canManageOrderMoney);
  return (
    <li>
      <Link href={orderFocusHref(derived.order.number)} className="flex flex-col gap-2 px-3 py-2 hover:bg-canvas sm:flex-row sm:items-center sm:gap-3">
        <DashboardAttentionRowContent row={row} derived={derived} />
      </Link>
    </li>
  );
}
