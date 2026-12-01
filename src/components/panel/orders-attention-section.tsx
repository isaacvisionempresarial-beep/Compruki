import { AttentionSheet } from "@/components/panel/attention-sheet";
import { OrdersAttentionQueueSection } from "@/components/panel/orders-attention-queue";
import { OrdersAttentionSectionEmpty } from "@/components/panel/orders-attention-section-empty";
import { OrdersAttentionSectionIntro } from "@/components/panel/orders-attention-section-intro";
import { workQueues } from "@/components/panel/orders-screen-shared";
import type { OrdersAttentionSectionProps } from "@/components/panel/orders-attention-section-props";

export function OrdersAttentionSection({
  orders,
  sizeGuides,
  priceGuides,
  costGuides,
  canManageOrderMoney,
}: OrdersAttentionSectionProps) {
  const work = workQueues(orders, sizeGuides, canManageOrderMoney, costGuides);

  return (
    <section className="mt-5" aria-labelledby="por-atender">
      <p className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Cola</p>
      <h2 id="por-atender" className="mt-0.5 scroll-mt-24 text-base font-bold">
        Por atender
      </h2>
      <OrdersAttentionSectionIntro canManageOrderMoney={canManageOrderMoney} />
      {work.length === 0 ? (
        <OrdersAttentionSectionEmpty />
      ) : (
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
      )}
      <AttentionSheet
        orders={orders}
        guides={sizeGuides}
        priceGuides={priceGuides}
        costGuides={costGuides}
        canManageOrderMoney={canManageOrderMoney}
      />
    </section>
  );
}