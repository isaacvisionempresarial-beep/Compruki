"use client";

import { DashboardAttentionRow } from "@/components/panel/dashboard-attention-row";
import { DashboardAttentionListEmpty } from "@/components/panel/dashboard-attention-list-empty";
import type { DashboardAttentionWaitingRow } from "@/components/panel/dashboard-attention-shared";
import type { CostGuide, PriceGuide, StoreOrder } from "@/lib/store-order";

export function DashboardAttentionList({
  waiting,
  attentionEmpty,
  storeOrders,
  priceGuides,
  costGuides,
  canManageOrderMoney,
}: {
  waiting: DashboardAttentionWaitingRow[];
  attentionEmpty: boolean;
  storeOrders: StoreOrder[];
  priceGuides: PriceGuide[];
  costGuides: CostGuide[];
  canManageOrderMoney: boolean;
}) {
  if (waiting.length === 0) {
    return <DashboardAttentionListEmpty attentionEmpty={attentionEmpty} />;
  }

  return (
    <ul className="elevate-1 mt-2 divide-y divide-line overflow-hidden rounded-[12px] border border-line bg-card">
      {waiting.map((row) => (
        <DashboardAttentionRow
          key={row.order.id}
          row={row}
          storeOrders={storeOrders}
          priceGuides={priceGuides}
          costGuides={costGuides}
          canManageOrderMoney={canManageOrderMoney}
        />
      ))}
    </ul>
  );
}