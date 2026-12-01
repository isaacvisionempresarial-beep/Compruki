"use client";

import {
  customerMissingReasonNote,
  customerStatusNote,
  customerSteps,
  type CustomerOrder,
} from "@/lib/store-order";
import type { CustomerSizeChoice } from "@/components/store/confirmation-shared";
import { OrderProgressSteps } from "@/components/store/confirmation-progress-steps";

export {
  deliveryFollowUp,
  nextStepCopy,
} from "@/components/store/confirmation-progress-copy";

export function OrderProgress({ order, sizes }: { order: CustomerOrder; sizes: CustomerSizeChoice[] }) {
  const steps = customerSteps(order.status);
  if (!steps) {
    const missing = customerMissingReasonNote(order);
    return (
      <section aria-label="Avance" className="elevate-1 rounded-[14px] border border-line bg-card px-3 py-2.5">
        <p className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Avance</p>
        <p className="mt-1.5 text-sm leading-5 text-muted">
          {customerStatusNote(order.status, order.customerReason, order.cancelledByCustomer, order.collected)}
        </p>
        {missing ? <p className="mt-1.5 text-sm leading-5 font-semibold">{missing}</p> : null}
      </section>
    );
  }
  return <OrderProgressSteps order={order} sizes={sizes} />;
}
