import { orderCostCopyNote, type CostGuide } from "@/lib/order-costs";
import { costDrift, costDriftNote } from "@/lib/order-drift";
import type { AttentionOrder } from "@/lib/order-attention-types";
import type { AttentionQueueDef } from "@/lib/order-attention-queue-defs-type";
import type { moneyCostCopy } from "@/lib/order-attention-queue-defs-money-cost-copy";

export function moneyCostTodayDef<T extends AttentionOrder>(costGuides: CostGuide[], copy: ReturnType<typeof moneyCostCopy>): AttentionQueueDef<T> {
  return {
    id: "cola-costo-hoy",
    title: "La ficha de hoy tiene otro costo",
    hint: copy.todayHint,
    short: "costo de hoy", cta: copy.todayCta,
    match: (order) => costDrift(order, costGuides).length > 0,
    note: (order) => {
      const detail = [costDriftNote(costDrift(order, costGuides)), orderCostCopyNote(order, costGuides)].filter(Boolean).join(" ");
      return `${detail} ${copy.todayTail}`;
    },
  };
}
