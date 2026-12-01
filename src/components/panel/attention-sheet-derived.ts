"use client";

import { useMemo, useState } from "react";
import type { AttentionSheetProps } from "@/components/panel/attention-sheet-props";
import { attentionSheetCopyText } from "@/components/panel/attention-sheet-shared";
import { attentionQueues, attentionSheetText } from "@/lib/store-order";

export function useAttentionSheetDerived({
  orders,
  guides,
  priceGuides,
  costGuides,
  canManageOrderMoney,
}: AttentionSheetProps) {
  const queues = useMemo(
    () => attentionQueues(orders, guides, canManageOrderMoney, costGuides),
    [orders, guides, canManageOrderMoney, costGuides],
  );
  const fullText = useMemo(
    () => attentionSheetText(orders, guides, canManageOrderMoney, priceGuides, costGuides),
    [orders, guides, canManageOrderMoney, priceGuides, costGuides],
  );
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [failedId, setFailedId] = useState<string | null>(null);

  async function copy(id: string, text: string) {
    const ok = await attentionSheetCopyText(text);
    setCopiedId(ok ? id : null);
    setFailedId(ok ? null : id);
  }

  const totalRows = queues.reduce((sum, queue) => sum + queue.rows.length, 0);

  return { queues, fullText, copiedId, failedId, copy, totalRows };
}