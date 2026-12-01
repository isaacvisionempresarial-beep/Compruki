"use client";

import {
  attentionQueues,
  type CostGuide,
  type PriceGuide,
  type StoreOrder,
} from "@/lib/store-order";

type AttentionSheetQueueRow = ReturnType<typeof attentionQueues<StoreOrder>>[number]["rows"][number];

export function AttentionSheetQueueRowBody({
  row,
}: {
  row: AttentionSheetQueueRow;
}) {
  return (
    <div className="min-w-0">
      <p className="text-sm font-bold">{row.order.number}</p>
      <p className="mt-0.5 text-sm font-semibold">{row.order.customerName}</p>
      <p className="mt-0.5 text-xs text-muted">
        {[row.order.city, row.order.department].filter(Boolean).join(" · ")}
      </p>
      <p className="mt-1.5 text-xs leading-5 text-warning">{row.note}</p>
      <p className="mt-1 text-xs font-semibold text-primary">Siguiente: {row.cta}</p>
    </div>
  );
}
