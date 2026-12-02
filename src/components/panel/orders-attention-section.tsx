import { OrdersAttentionSectionBody } from "@/components/panel/orders-attention-section-body";
import type { OrdersAttentionSectionProps } from "@/components/panel/orders-attention-section-props";

export function OrdersAttentionSection(props: OrdersAttentionSectionProps) {
  return (
    <section className="mt-5" aria-labelledby="por-atender">
      <p className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Cola</p>
      <h2 id="por-atender" className="mt-0.5 scroll-mt-24 text-base font-bold">Por atender</h2>
      <OrdersAttentionSectionBody {...props} />
    </section>
  );
}
