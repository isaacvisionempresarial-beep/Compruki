import type { workQueues } from "@/components/panel/orders-screen-shared";
import { OrdersAttentionQueueHeader } from "@/components/panel/orders-attention-queue-header";
import { OrdersAttentionQueueRow } from "@/components/panel/orders-attention-queue-row";
import { type CostGuide, type PriceGuide } from "@/lib/store-order";

export type AttentionQueue = ReturnType<typeof workQueues>[number];

export function OrdersAttentionQueueList({ queue, costGuides, canManageOrderMoney, priceGuides }: { queue: AttentionQueue; costGuides: CostGuide[]; canManageOrderMoney: boolean; priceGuides: PriceGuide[] }) {
  return (
    <div className="elevate-1 mt-2 overflow-hidden rounded-[14px] border border-line bg-card">
      <OrdersAttentionQueueHeader />
      <ul className="divide-y divide-line">
        {queue.rows.map((row) => (
          <OrdersAttentionQueueRow key={row.order.id} queueId={queue.id} row={row} costGuides={costGuides} canManageOrderMoney={canManageOrderMoney} priceGuides={priceGuides} />
        ))}
      </ul>
    </div>
  );
}
