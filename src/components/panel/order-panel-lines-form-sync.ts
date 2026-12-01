"use client";

import { useState } from "react";
import type { StoreOrder } from "@/lib/store-order";
import type { LinesFormLine } from "@/components/panel/order-panel-lines-form-derived";

const toLines = (order: StoreOrder): LinesFormLine[] => order.lines.map((line) => ({ ...line, sourceVariant: line.variant ?? "", quantity: String(line.quantity) }));

export function useOrderPanelLinesFormSync(order: StoreOrder, linesState: { orderId: string | null; error: string | null }) {
  const [lines, setLines] = useState<LinesFormLine[]>(() => toLines(order));
  const [choiceEpoch, setChoiceEpoch] = useState(0);
  const signature = order.lines.map((line) => `${line.sku}:${line.variant ?? ""}:${line.sizeKind ?? ""}:${line.quantity}`).join("|");
  const [syncedSignature, setSyncedSignature] = useState(signature);
  if (signature !== syncedSignature) { setSyncedSignature(signature); setLines(toLines(order)); }
  const errorToken = linesState.orderId === order.id && linesState.error ? String(linesState.error) : "";
  const [syncedError, setSyncedError] = useState(errorToken);
  if (errorToken !== syncedError) { setSyncedError(errorToken); if (errorToken) setChoiceEpoch((value) => value + 1); }
  return { lines, setLines, choiceEpoch, signature };
}
