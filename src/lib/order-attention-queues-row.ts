import { adoptCatalogCosts, catalogCostMix, type CostGuide } from "@/lib/order-costs";
import type { AttentionOrder, AttentionRow } from "@/lib/order-attention-types";
import type { AttentionQueueDef } from "@/lib/order-attention-queue-defs-type";

export function attentionRow<T extends AttentionOrder>(def: AttentionQueueDef<T>, order: T, defs: AttentionQueueDef<T>[], canManageOrderMoney: boolean, costGuides: CostGuide[]): AttentionRow<T> {
  const costReplaced = () => {
    const adopted = adoptCatalogCosts(order, costGuides);
    return !adopted.error && catalogCostMix(order.lines, adopted.lines).replaced;
  };
  const also = defs.filter((other) => other.id !== def.id && other.match(order))
    .map((other) => (other.id === "cola-costo" && canManageOrderMoney && costReplaced() ? "costo y cifras" : other.short));
  const cta = def.id === "cola-costo" && canManageOrderMoney && costReplaced() ? "Copiar costo y cifras" : def.cta;
  return { order, note: def.note(order), also, cta };
}
