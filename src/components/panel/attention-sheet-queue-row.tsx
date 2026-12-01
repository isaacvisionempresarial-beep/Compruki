"use client";

import {
  attentionQueueOrderHref,
  attentionQueues,
  attentionRowCopyText,
  type CostGuide,
  type PriceGuide,
  type StoreOrder,
} from "@/lib/store-order";
import { AttentionSheetQueueRowActions } from "@/components/panel/attention-sheet-queue-row-actions";
import { AttentionSheetQueueRowBody } from "@/components/panel/attention-sheet-queue-row-body";

type AttentionSheetQueueRow = ReturnType<typeof attentionQueues<StoreOrder>>[number]["rows"][number];

export function AttentionSheetQueueRow({
  queueId,
  queueTitle,
  row,
  canManageOrderMoney,
  priceGuides,
  costGuides,
  copiedId,
  failedId,
  onCopy,
}: {
  queueId: string;
  queueTitle: string;
  row: AttentionSheetQueueRow;
  canManageOrderMoney: boolean;
  priceGuides: PriceGuide[];
  costGuides: CostGuide[];
  copiedId: string | null;
  failedId: string | null;
  onCopy: (id: string, text: string) => void;
}) {
  const id = `${queueId}:${row.order.id}`;
  const text = attentionRowCopyText(queueTitle, row, canManageOrderMoney, priceGuides, costGuides);
  return (
    <li className="rounded-[12px] border border-line bg-canvas px-3 py-2.5">
      <div className="flex flex-wrap items-start justify-between gap-2">
        <AttentionSheetQueueRowBody row={row} />
        <AttentionSheetQueueRowActions
          href={attentionQueueOrderHref(queueId, row.order.number)}
          copied={copiedId === id}
          onCopy={() => void onCopy(id, text)}
        />
      </div>
      {failedId === id ? (
        <p role="alert" className="mt-2 text-sm font-semibold text-danger">
          No se pudo copiar. Intenta de nuevo.
        </p>
      ) : null}
    </li>
  );
}
