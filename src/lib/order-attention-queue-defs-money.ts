import type { CostGuide } from "@/lib/order-costs";
import type { AttentionOrder } from "@/lib/order-attention-types";
import type { AttentionQueueDef } from "@/lib/order-attention-queue-defs-type";
import { attentionQueueDefsMoneyCollect } from "@/lib/order-attention-queue-defs-money-collect";
import { attentionQueueDefsMoneyCost } from "@/lib/order-attention-queue-defs-money-cost";
import { attentionQueueDefsMoneyNotice } from "@/lib/order-attention-queue-defs-money-notice";

export function attentionQueueDefsMoney<T extends AttentionOrder>(
  canManageOrderMoney: boolean,
  costGuides: CostGuide[] = [],
): AttentionQueueDef<T>[] {
  return [
    ...attentionQueueDefsMoneyCollect<T>(canManageOrderMoney),
    ...attentionQueueDefsMoneyCost<T>(canManageOrderMoney, costGuides),
    ...attentionQueueDefsMoneyNotice<T>(),
  ];
}