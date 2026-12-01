"use client";

import { attentionQueueOrderHref, attentionRowCopyText } from "@/lib/store-order";
import { AttentionSheetQueueRowActions } from "@/components/panel/attention-sheet-queue-row-actions";
import { AttentionSheetQueueRowBody } from "@/components/panel/attention-sheet-queue-row-body";
import type { AttentionSheetQueueRowProps } from "@/components/panel/attention-sheet-queue-row-props";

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
}: AttentionSheetQueueRowProps) {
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