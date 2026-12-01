import type { CostOrder } from "@/lib/order-costs-types";
import {
  orderRealizedMargin,
  recordedReturnFreight,
} from "@/lib/order-costs-margin-core";

export function previewMarginsWithFreight(
  order: CostOrder,
  draft: {
    actualShipping?: number | null;
    collectionCost?: number | null;
    returnFreight?: number | null;
  },
) {
  const next: CostOrder = { ...order };
  if ("actualShipping" in draft) {
    if (typeof draft.actualShipping === "number") next.actualShipping = draft.actualShipping;
    else delete next.actualShipping;
  }
  if ("collectionCost" in draft) {
    if (typeof draft.collectionCost === "number") next.collectionCost = draft.collectionCost;
    else delete next.collectionCost;
  }
  if ("returnFreight" in draft) {
    if (typeof draft.returnFreight === "number") next.returnFreight = draft.returnFreight;
    else delete next.returnFreight;
  }
  return {
    realized: orderRealizedMargin(next),
    returnFreight: recordedReturnFreight(next),
  };
}
