import type { AttentionOrder, AttentionRow } from "@/lib/order-attention-types";
import type { AttentionQueueDef } from "@/lib/order-attention-queue-defs-type";
/** Filas de una cola: salta los pedidos que otra cola ya reclamó y marca los suyos. */
export function claimDefRows<T extends AttentionOrder>(def: AttentionQueueDef<T>, orders: T[], claimed: Set<string>, build: (order: T) => AttentionRow<T>) {
  const rows: AttentionRow<T>[] = [];
  for (const order of orders) {
    if (!def.match(order) || claimed.has(order.id)) continue;
    claimed.add(order.id); rows.push(build(order));
  }
  return rows;
}
