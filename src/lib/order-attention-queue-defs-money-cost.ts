import { costQueueWarning, needsCatalogCost, orderCostCopyNote, type CostGuide } from "@/lib/order-costs";

import { costDrift, costDriftNote } from "@/lib/order-drift";
import type { AttentionOrder } from "@/lib/order-attention-types";
import type { AttentionQueueDef } from "@/lib/order-attention-queue-defs-type";
import { moneyCostCopy } from "@/lib/order-attention-queue-defs-money-cost-copy";

export function attentionQueueDefsMoneyCost<T extends AttentionOrder>(
  canManageOrderMoney: boolean,
  costGuides: CostGuide[],
): AttentionQueueDef<T>[] {
  const copy = moneyCostCopy(canManageOrderMoney);
  return [
    {
      id: "cola-costo",
      title: "Sin costo en el pedido",
      hint: copy.costHint,
      short: "costo",
      cta: copy.costCta,
      match: needsCatalogCost,
      note: (order) => {
        const warning = canManageOrderMoney ? costQueueWarning(order) : copy.ownerWarning;
        const fill = orderCostCopyNote(order, costGuides);
        return fill ? `${warning} ${fill}` : warning;
      },
    },
    {
      id: "cola-costo-hoy",
      title: "La ficha de hoy tiene otro costo",
      hint: copy.todayHint,
      short: "costo de hoy",
      cta: copy.todayCta,
      match: (order) => costDrift(order, costGuides).length > 0,
      note: (order) => {
        const detail = [costDriftNote(costDrift(order, costGuides)), orderCostCopyNote(order, costGuides)].filter(Boolean).join(" ");
        return `${detail} ${copy.todayTail}`;
      },
    },
  ];
}
