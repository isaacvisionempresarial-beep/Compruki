import { appliedCollectionCost, recordedReturnFreight } from "@/lib/order-costs";
import type { CloseOrder } from "@/lib/order-close-types";
import { orderNumbers, sumTotals } from "@/lib/order-close-summarize-helpers";
import { summarizeCloseMargins } from "@/lib/order-close-summarize-result-margins";
const group = (list: CloseOrder[]) => ({ count: list.length, amount: sumTotals(list), numbers: orderNumbers(list) });
export function buildStoreOrderSummary(active: CloseOrder[], confirmed: CloseOrder[], delivered: CloseOrder[], collected: CloseOrder[], returned: CloseOrder[]) {
  const returnFreight = returned.reduce((sum, order) => sum + recordedReturnFreight(order), 0), collectionCost = collected.reduce((sum, order) => sum + appliedCollectionCost(order), 0);
  return {
    registered: group(active), confirmed: group(confirmed), delivered: group(delivered), collected: group(collected), returned: group(returned),
    ...summarizeCloseMargins(confirmed, collected, returnFreight),
    returnFreight, returnFreightNumbers: orderNumbers(returned.filter((order) => recordedReturnFreight(order) > 0)),
    collectionCost, collectionCostNumbers: orderNumbers(collected.filter((order) => appliedCollectionCost(order) > 0)),
  };
}
