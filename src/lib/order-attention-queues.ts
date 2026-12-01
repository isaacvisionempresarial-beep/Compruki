import type { CostGuide } from "@/lib/order-costs";

import { attentionQueueDefs } from "@/lib/order-attention-queue-defs";
import { attentionQueueIsOwnerMoney } from "@/lib/order-attention-queue-owner";
import { claimAttentionRows } from "@/lib/order-attention-queues-claim";
import type { AttentionOrder } from "@/lib/order-attention-types";
import { type SizeGuide } from "@/lib/order-size";

export { attentionQueueIsOwnerMoney };

export function attentionQueues<T extends AttentionOrder>(orders: T[], guides: SizeGuide[] = [], canManageOrderMoney = true, costGuides: CostGuide[] = []) {
  const defs = attentionQueueDefs<T>(guides, canManageOrderMoney, costGuides);

  const ordered = canManageOrderMoney ? defs : [...defs.filter((def) => !attentionQueueIsOwnerMoney(def.id)), ...defs.filter((def) => attentionQueueIsOwnerMoney(def.id))];
  return claimAttentionRows(ordered, defs, orders, canManageOrderMoney, costGuides);
}
