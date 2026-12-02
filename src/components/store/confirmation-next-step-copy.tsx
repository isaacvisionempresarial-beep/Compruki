"use client";
import { deliveryFollowUp, nextStepCopy } from "@/components/store/confirmation-progress";
import type { CustomerOrder } from "@/lib/store-order";
export function ConfirmationNextStepCopy({ order, contactHref }: { order: CustomerOrder; contactHref: string | null }) {
  return (
    <div className="min-w-0 flex-1">
      <p className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Ahora</p>
      <h2 id="siguiente-paso" className="mt-0.5 text-sm font-semibold">Siguiente paso</h2>
      <p className="mt-1 text-sm leading-5 text-ink">{nextStepCopy(order)}</p>
      <p className="mt-1 text-xs leading-5 text-muted">{deliveryFollowUp(order.status, Boolean(contactHref))}</p>
    </div>
  );
}
