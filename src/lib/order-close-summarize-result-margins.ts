import { orderMargin, orderRealizedMargin } from "@/lib/order-costs";
import type { CloseOrder } from "@/lib/order-close-types";
import { marginGroups, marginOf } from "@/lib/order-close-summarize-helpers";
export function summarizeCloseMargins(confirmed: CloseOrder[], collected: CloseOrder[], returnFreight: number) {
  const realized = marginOf(collected, orderRealizedMargin);
  const estimatedGroups = marginGroups(confirmed, orderMargin);
  const realizedGroups = marginGroups(collected, orderRealizedMargin);
  return {
    estimatedMargin: { ...marginOf(confirmed, orderMargin), numbers: estimatedGroups.counted, missingNumbers: estimatedGroups.missing },
    realized: { amount: realized.amount - returnFreight, missing: realized.missing, numbers: realizedGroups.counted, missingNumbers: realizedGroups.missing },
  };
}
