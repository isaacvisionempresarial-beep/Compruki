"use client";

import { STATUS_LABEL } from "@/lib/demo-data";
import { customerProgressNote, customerSizeHoldNote, customerSteps, type CustomerOrder } from "@/lib/store-order";
import type { CustomerSizeChoice } from "@/components/store/confirmation-shared";
import { OrderProgressStepList } from "@/components/store/confirmation-progress-step-list";
export function OrderProgressSteps({ order, sizes }: { order: CustomerOrder; sizes: CustomerSizeChoice[] }) {
  const steps = customerSteps(order.status);
  if (!steps) return null;
  const hold = order.status === "pendiente_confirmacion" ? customerSizeHoldNote(order.lines, sizes) : "";
  const note = customerProgressNote(order.status, order.collected);
  return (
    <section aria-label="Avance" className="elevate-1 rounded-[14px] border border-line bg-card px-3 py-2.5">
      <div className="flex items-baseline justify-between gap-2">
        <p className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Avance</p><p className="text-[10px] font-bold tracking-[0.06em] text-accent-strong uppercase">{STATUS_LABEL[order.status]}</p>
      </div>
      <OrderProgressStepList steps={steps} />
      {hold ? <p className="mt-2 text-sm leading-5 font-semibold">{hold}</p> : null}
      {note ? <p className="mt-2 text-xs leading-5 text-muted">{note}</p> : null}
    </section>
  );
}
