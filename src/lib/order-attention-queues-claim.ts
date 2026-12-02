import type { CostGuide } from "@/lib/order-costs";
import { attentionRow } from "@/lib/order-attention-queues-row";
import { claimDefRows } from "@/lib/order-attention-queues-claim-rows";
import type { AttentionOrder } from "@/lib/order-attention-types";
import type { AttentionQueueDef } from "@/lib/order-attention-queue-defs-type";
/** Cada pedido queda en la primera cola que lo reclama. */
export function claimAttentionRows<T extends AttentionOrder>(ordered: AttentionQueueDef<T>[], defs: AttentionQueueDef<T>[], orders: T[], canManageOrderMoney: boolean, costGuides: CostGuide[]) {
  const claimed = new Set<string>();
  const build = (def: AttentionQueueDef<T>) => (order: T) => attentionRow(def, order, defs, canManageOrderMoney, costGuides);
  return ordered
    .map((def) => ({ id: def.id, title: def.title, hint: def.hint, rows: claimDefRows(def, orders, claimed, build(def)) }))
    .filter((queue) => queue.rows.length > 0);
}
