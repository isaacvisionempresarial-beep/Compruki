import { costQueueWarning, needsCatalogCost, orderCostCopyNote, type CostGuide } from "@/lib/order-costs";
import { moneyCostTodayDef } from "@/lib/order-attention-queue-defs-money-cost-today";
import type { AttentionOrder } from "@/lib/order-attention-types";
import type { AttentionQueueDef } from "@/lib/order-attention-queue-defs-type";
import { moneyCostCopy } from "@/lib/order-attention-queue-defs-money-cost-copy";

export function attentionQueueDefsMoneyCost<T extends AttentionOrder>(canManageOrderMoney: boolean, costGuides: CostGuide[]): AttentionQueueDef<T>[] {
  const copy = moneyCostCopy(canManageOrderMoney);
  return [
    {
      id: "cola-costo",
      title: "Sin costo en el pedido",
      hint: copy.costHint,
      short: "costo", cta: copy.costCta,
      match: needsCatalogCost,
      note: (order) => {
        const warning = canManageOrderMoney ? costQueueWarning(order) : copy.ownerWarning;
        const fill = orderCostCopyNote(order, costGuides);
        return fill ? `${warning} ${fill}` : warning;
      },
    },
    moneyCostTodayDef<T>(costGuides, copy),
  ];
}
