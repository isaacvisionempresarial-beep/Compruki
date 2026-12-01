import { OrdersAttentionQueueList, type AttentionQueue } from "@/components/panel/orders-attention-queue-list";
import { type CostGuide, type PriceGuide } from "@/lib/store-order";

export function OrdersAttentionQueueSection({ queue, costGuides, canManageOrderMoney, priceGuides }: { queue: AttentionQueue; costGuides: CostGuide[]; canManageOrderMoney: boolean; priceGuides: PriceGuide[] }) {
  return (
    <section className="mt-3 first:mt-0" aria-labelledby={queue.id}>
      <p className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Paso</p>
      <h3 id={queue.id} className="mt-0.5 text-sm font-semibold">{queue.title} ({queue.rows.length})</h3>
      <p className="mt-0.5 text-xs leading-5 text-muted">{queue.hint}</p>
      <OrdersAttentionQueueList queue={queue} costGuides={costGuides} canManageOrderMoney={canManageOrderMoney} priceGuides={priceGuides} />
    </section>
  );
}
