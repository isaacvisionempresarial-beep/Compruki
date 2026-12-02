import type { CostGuide } from "@/lib/order-costs";
import { moneyCostMissingDef } from "@/lib/order-attention-queue-defs-money-cost-missing";
import { moneyCostTodayDef } from "@/lib/order-attention-queue-defs-money-cost-today";
import type { AttentionOrder } from "@/lib/order-attention-types";
import type { AttentionQueueDef } from "@/lib/order-attention-queue-defs-type";
import { moneyCostCopy } from "@/lib/order-attention-queue-defs-money-cost-copy";
export function attentionQueueDefsMoneyCost<T extends AttentionOrder>(canManageOrderMoney: boolean, costGuides: CostGuide[]): AttentionQueueDef<T>[] {
  const copy = moneyCostCopy(canManageOrderMoney);
  return [
    moneyCostMissingDef<T>(canManageOrderMoney, costGuides, copy),
    moneyCostTodayDef<T>(costGuides, copy),
  ];
}
