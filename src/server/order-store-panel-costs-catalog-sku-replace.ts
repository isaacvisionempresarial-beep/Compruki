import { bogotaNow } from "@/lib/catalog";
import { skuCostScope, type adoptSkuCosts, type StoreOrder } from "@/lib/store-order";
import { newHistoryEventId } from "@/server/order-store-io";
import { skuCostReplaceNote } from "@/server/order-store-panel-costs-catalog-sku-note";

type SkuCostPlan = { current: StoreOrder; adopted: ReturnType<typeof adoptSkuCosts> };

export function replaceSkuCostLines(plans: SkuCostPlan[], actorName: string, scope: "cuentan" | "fuera") {
  let saved = 0;
  const next = plans.map(({ current, adopted }) => {
    if (adopted.mode !== "reemplazar" || skuCostScope(current.status) !== scope) return current;
    saved += 1;
    const entry = { id: newHistoryEventId(), at: bogotaNow(), actorName, summary: skuCostReplaceNote(scope) };
    return { ...current, lines: adopted.lines, total: current.total, history: [entry, ...current.history] } satisfies StoreOrder;
  });
  return { next, saved };
}
