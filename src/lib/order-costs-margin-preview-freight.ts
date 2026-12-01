import type { CostOrder } from "@/lib/order-costs-types";
import { orderRealizedMargin, recordedReturnFreight } from "@/lib/order-costs-margin-core";

type FreightDraft = { actualShipping?: number | null; collectionCost?: number | null; returnFreight?: number | null };

export function previewMarginsWithFreight(order: CostOrder, draft: FreightDraft) {
  const next: CostOrder = { ...order };
  for (const key of ["actualShipping", "collectionCost", "returnFreight"] as const) {
    if (!(key in draft)) continue;
    const value = draft[key];
    if (typeof value === "number") next[key] = value;
    else delete next[key];
  }
  return {
    realized: orderRealizedMargin(next),
    returnFreight: recordedReturnFreight(next),
  };
}
