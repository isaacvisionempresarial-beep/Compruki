import { OrdersAttentionQueueSection } from "@/components/panel/orders-attention-queue";
import { OrdersAttentionSectionEmpty } from "@/components/panel/orders-attention-section-empty";
import type { workQueues } from "@/components/panel/orders-screen-shared";
import type { OrdersAttentionSectionProps } from "@/components/panel/orders-attention-section-props";

export function OrdersAttentionSectionQueues({
  work,
  priceGuides,
  costGuides,
  canManageOrderMoney,
}: Pick<OrdersAttentionSectionProps, "priceGuides" | "costGuides" | "canManageOrderMoney"> & {
  work: ReturnType<typeof workQueues>;
}) {
  if (work.length === 0) return <OrdersAttentionSectionEmpty />;
  return (
    <div className="mt-2">
      {work.map((queue) => (
        <OrdersAttentionQueueSection
          key={queue.id}
          queue={queue}
          costGuides={costGuides}
          canManageOrderMoney={canManageOrderMoney}
          priceGuides={priceGuides}
        />
      ))}
    </div>
  );
}
