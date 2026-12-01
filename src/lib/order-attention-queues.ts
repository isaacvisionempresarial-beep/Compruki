import { adoptCatalogCosts, catalogCostMix, type CostGuide } from "@/lib/order-costs";

import { attentionQueueDefs } from "@/lib/order-attention-queue-defs";
import { attentionQueueIsOwnerMoney } from "@/lib/order-attention-queue-owner";
import type { AttentionOrder, AttentionRow } from "@/lib/order-attention-types";
import { type SizeGuide } from "@/lib/order-size";

export { attentionQueueIsOwnerMoney };

export function attentionQueues<T extends AttentionOrder>(orders: T[], guides: SizeGuide[] = [], canManageOrderMoney = true, costGuides: CostGuide[] = []) {
  const defs = attentionQueueDefs<T>(guides, canManageOrderMoney, costGuides);

  const claimed = new Set<string>();
  const ordered = canManageOrderMoney ? defs : [...defs.filter((def) => !attentionQueueIsOwnerMoney(def.id)), ...defs.filter((def) => attentionQueueIsOwnerMoney(def.id))];
  const costReplaced = (order: T) => {
    const adopted = adoptCatalogCosts(order, costGuides);
    return !adopted.error && catalogCostMix(order.lines, adopted.lines).replaced;
  };
  return ordered
    .map((def) => {
      const rows: AttentionRow<T>[] = [];
      for (const order of orders) {
        if (!def.match(order) || claimed.has(order.id)) continue;
        claimed.add(order.id);
        const also = defs.filter((other) => other.id !== def.id && other.match(order))
          .map((other) => (other.id === "cola-costo" && canManageOrderMoney && costReplaced(order) ? "costo y cifras" : other.short));
        const cta = def.id === "cola-costo" && canManageOrderMoney && costReplaced(order) ? "Copiar costo y cifras" : def.cta;
        rows.push({ order, note: def.note(order), also, cta });
      }
      return { id: def.id, title: def.title, hint: def.hint, rows };
    })
    .filter((queue) => queue.rows.length > 0);
}
