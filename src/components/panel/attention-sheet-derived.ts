"use client";

import { useMemo } from "react";
import type { AttentionSheetProps } from "@/components/panel/attention-sheet-props";
import { useAttentionSheetCopy } from "@/components/panel/use-attention-sheet-copy";
import { attentionQueues, attentionSheetText } from "@/lib/store-order";

export function useAttentionSheetDerived({ orders, guides, priceGuides, costGuides, canManageOrderMoney }: AttentionSheetProps) {
  const queues = useMemo(() => attentionQueues(orders, guides, canManageOrderMoney, costGuides), [orders, guides, canManageOrderMoney, costGuides]);
  const fullText = useMemo(() => attentionSheetText(orders, guides, canManageOrderMoney, priceGuides, costGuides), [orders, guides, canManageOrderMoney, priceGuides, costGuides]);
  const { copiedId, failedId, copy } = useAttentionSheetCopy();
  const totalRows = queues.reduce((sum, queue) => sum + queue.rows.length, 0);

  return { queues, fullText, copiedId, failedId, copy, totalRows };
}
