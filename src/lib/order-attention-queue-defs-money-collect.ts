import type { AttentionOrder } from "@/lib/order-attention-types";
import type { AttentionQueueDef } from "@/lib/order-attention-queue-defs-type";
import { collectQueueDef } from "@/lib/order-attention-queue-defs-money-collect-queue";
import { attentionQueueDefsMoneyFreight } from "@/lib/order-attention-queue-defs-money-freight";

export function attentionQueueDefsMoneyCollect<T extends AttentionOrder>(canManageOrderMoney: boolean): AttentionQueueDef<T>[] {
  return [collectQueueDef<T>(canManageOrderMoney), ...attentionQueueDefsMoneyFreight<T>(canManageOrderMoney)];
}
