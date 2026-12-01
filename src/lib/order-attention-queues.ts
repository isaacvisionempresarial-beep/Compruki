import type { CostGuide } from "@/lib/order-costs";

import { attentionQueueDefs } from "@/lib/order-attention-queue-defs";
import { attentionQueueIsOwnerMoney } from "@/lib/order-attention-queue-owner";
import { attentionRow } from "@/lib/order-attention-queues-row";
import type { AttentionOrder, AttentionRow } from "@/lib/order-attention-types";
import { type SizeGuide } from "@/lib/order-size";

export { attentionQueueIsOwnerMoney };

export function attentionQueues<T extends AttentionOrder>(orders: T[], guides: SizeGuide[] = [], canManageOrderMoney = true, costGuides: CostGuide[] = []) {
  const defs = attentionQueueDefs<T>(guides, canManageOrderMoney, costGuides);

  const claimed = new Set<string>();
  const ordered = canManageOrderMoney ? defs : [...defs.filter((def) => !attentionQueueIsOwnerMoney(def.id)), ...defs.filter((def) => attentionQueueIsOwnerMoney(def.id))];
  return ordered
    .map((def) => {
      const rows: AttentionRow<T>[] = [];
      for (const order of orders) {
        if (!def.match(order) || claimed.has(order.id)) continue;
        claimed.add(order.id);
        rows.push(attentionRow(def, order, defs, canManageOrderMoney, costGuides));
      }
      return { id: def.id, title: def.title, hint: def.hint, rows };
    })
    .filter((queue) => queue.rows.length > 0);
}
