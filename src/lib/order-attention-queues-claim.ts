import type { CostGuide } from "@/lib/order-costs";
import { attentionRow } from "@/lib/order-attention-queues-row";
import type { AttentionOrder, AttentionRow } from "@/lib/order-attention-types";
import type { AttentionQueueDef } from "@/lib/order-attention-queue-defs-type";

/** Cada pedido queda en la primera cola que lo reclama. */
export function claimAttentionRows<T extends AttentionOrder>(
  ordered: AttentionQueueDef<T>[], defs: AttentionQueueDef<T>[], orders: T[], canManageOrderMoney: boolean, costGuides: CostGuide[],
) {
  const claimed = new Set<string>();
  return ordered
    .map((def) => {
      const rows: AttentionRow<T>[] = []; for (const order of orders) {
        if (!def.match(order) || claimed.has(order.id)) continue;
        claimed.add(order.id); rows.push(attentionRow(def, order, defs, canManageOrderMoney, costGuides));
      }
      return { id: def.id, title: def.title, hint: def.hint, rows };
    })
    .filter((queue) => queue.rows.length > 0);
}
