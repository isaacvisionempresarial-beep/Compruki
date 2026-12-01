"use client";

import {
  attentionQueues,
  type CostGuide,
  type PriceGuide,
  type StoreOrder,
} from "@/lib/store-order";
import { AttentionSheetQueueRow } from "@/components/panel/attention-sheet-queue-row";

type AttentionSheetQueue = ReturnType<typeof attentionQueues<StoreOrder>>[number];

export function AttentionSheetQueues({
  queues,
  canManageOrderMoney,
  priceGuides,
  costGuides,
  copiedId,
  failedId,
  onCopy,
}: {
  queues: AttentionSheetQueue[];
  canManageOrderMoney: boolean;
  priceGuides: PriceGuide[];
  costGuides: CostGuide[];
  copiedId: string | null;
  failedId: string | null;
  onCopy: (id: string, text: string) => void;
}) {
  return (
    <>
      {queues.map((queue) => (
        <div key={queue.id} className="elevate-1 rounded-[14px] border border-line bg-card px-3 py-2.5">
          <p className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Paso</p>
          <p className="mt-0.5 text-sm font-semibold">
            {queue.title} ({queue.rows.length})
          </p>
          <ul className="mt-2 space-y-2">
            {queue.rows.map((row) => (
              <AttentionSheetQueueRow
                key={`${queue.id}:${row.order.id}`}
                queueId={queue.id}
                queueTitle={queue.title}
                row={row}
                canManageOrderMoney={canManageOrderMoney}
                priceGuides={priceGuides}
                costGuides={costGuides}
                copiedId={copiedId}
                failedId={failedId}
                onCopy={onCopy}
              />
            ))}
          </ul>
        </div>
      ))}
    </>
  );
}
