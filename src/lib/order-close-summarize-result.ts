import {
  appliedCollectionCost,
  orderMargin,
  orderRealizedMargin,
  recordedReturnFreight,
} from "@/lib/order-costs";
import type { CloseOrder } from "@/lib/order-close-types";
import {
  marginGroups,
  marginOf,
  orderNumbers,
  sumTotals,
} from "@/lib/order-close-summarize-helpers";

export function buildStoreOrderSummary(
  active: CloseOrder[],
  confirmed: CloseOrder[],
  delivered: CloseOrder[],
  collected: CloseOrder[],
  returned: CloseOrder[],
) {
  const returnFreight = returned.reduce((sum, order) => sum + recordedReturnFreight(order), 0);
  const realized = marginOf(collected, orderRealizedMargin);
  const collectionCost = collected.reduce((sum, order) => sum + appliedCollectionCost(order), 0);
  const estimatedGroups = marginGroups(confirmed, orderMargin);
  const realizedGroups = marginGroups(collected, orderRealizedMargin);
  return {
    registered: { count: active.length, amount: sumTotals(active), numbers: orderNumbers(active) },
    confirmed: { count: confirmed.length, amount: sumTotals(confirmed), numbers: orderNumbers(confirmed) },
    delivered: { count: delivered.length, amount: sumTotals(delivered), numbers: orderNumbers(delivered) },
    collected: { count: collected.length, amount: sumTotals(collected), numbers: orderNumbers(collected) },
    returned: { count: returned.length, amount: sumTotals(returned), numbers: orderNumbers(returned) },
    estimatedMargin: {
      ...marginOf(confirmed, orderMargin),
      numbers: estimatedGroups.counted,
      missingNumbers: estimatedGroups.missing,
    },
    realized: {
      amount: realized.amount - returnFreight,
      missing: realized.missing,
      numbers: realizedGroups.counted,
      missingNumbers: realizedGroups.missing,
    },
    returnFreight,
    returnFreightNumbers: orderNumbers(returned.filter((order) => recordedReturnFreight(order) > 0)),
    collectionCost,
    collectionCostNumbers: orderNumbers(collected.filter((order) => appliedCollectionCost(order) > 0)),
  };
}
