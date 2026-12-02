import { STATUS_LABEL } from "@/lib/demo-data";
import type { CustomerOrder } from "@/lib/store-order";
import type { CustomerSizeChoice } from "@/components/store/confirmation-shared";
import { OrderProgressStepList } from "@/components/store/confirmation-progress-step-list";
import { OrderProgressNotes } from "@/components/store/confirmation-progress-notes";
export function OrderProgressSection({ order, sizes, steps }: { order: CustomerOrder; sizes: CustomerSizeChoice[]; steps: Parameters<typeof OrderProgressStepList>[0]["steps"] }) {
  return (
    <section aria-label="Avance" className="elevate-1 rounded-[14px] border border-line bg-card px-3 py-2.5">
      <div className="flex items-baseline justify-between gap-2"><p className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Avance</p><p className="text-[10px] font-bold tracking-[0.06em] text-accent-strong uppercase">{STATUS_LABEL[order.status]}</p></div>
      <OrderProgressStepList steps={steps} />
      <OrderProgressNotes order={order} sizes={sizes} />
    </section>
  );
}
