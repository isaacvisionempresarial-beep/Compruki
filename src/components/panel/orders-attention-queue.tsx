import { workQueues } from "@/components/panel/orders-screen-shared";
import { OrdersAttentionQueueHeader } from "@/components/panel/orders-attention-queue-header";
import { OrdersAttentionQueueRow } from "@/components/panel/orders-attention-queue-row";
import {
  type CostGuide,
  type PriceGuide,
} from "@/lib/store-order";

type AttentionQueue = ReturnType<typeof workQueues>[number];

export function OrdersAttentionQueueSection({
  queue,
  costGuides,
  canManageOrderMoney,
  priceGuides,
}: {
  queue: AttentionQueue;
  costGuides: CostGuide[];
  canManageOrderMoney: boolean;
  priceGuides: PriceGuide[];
}) {
  return (
    <section className="mt-3 first:mt-0" aria-labelledby={queue.id}>
      <p className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Paso</p>
      <h3 id={queue.id} className="mt-0.5 text-sm font-semibold">
        {queue.title} ({queue.rows.length})
      </h3>
      <p className="mt-0.5 text-xs leading-5 text-muted">{queue.hint}</p>
      <div className="elevate-1 mt-2 overflow-hidden rounded-[14px] border border-line bg-card">
        <OrdersAttentionQueueHeader />
        <ul className="divide-y divide-line">
          {queue.rows.map((row) => (
            <OrdersAttentionQueueRow
              key={row.order.id}
              queueId={queue.id}
              row={row}
              costGuides={costGuides}
              canManageOrderMoney={canManageOrderMoney}
              priceGuides={priceGuides}
            />
          ))}
        </ul>
      </div>
    </section>
  );
}