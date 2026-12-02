"use client";
import { ConfirmationNextStepContact } from "@/components/store/confirmation-next-step-contact";
import { ConfirmationNextStepCopy } from "@/components/store/confirmation-next-step-copy";
import type { CustomerOrder } from "@/lib/store-order";
export function ConfirmationNextStep({ order, contactHref }: { order: CustomerOrder; contactHref: string | null }) {
  return (
    <section className="store-rise elevate-1 rounded-[14px] border border-line bg-card px-3 py-2.5" style={{ animationDelay: "90ms" }} aria-labelledby="siguiente-paso">
      <div className="flex flex-wrap items-start justify-between gap-2">
        <ConfirmationNextStepCopy order={order} contactHref={contactHref} />
        <ConfirmationNextStepContact contactHref={contactHref} />
      </div>
    </section>
  );
}
