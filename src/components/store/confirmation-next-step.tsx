"use client";

import {
  deliveryFollowUp,
  nextStepCopy,
} from "@/components/store/confirmation-progress";
import type { CustomerOrder } from "@/lib/store-order";

export function ConfirmationNextStep({
  order,
  contactHref,
}: {
  order: CustomerOrder;
  contactHref: string | null;
}) {
  return (
    <section
      className="store-rise elevate-1 rounded-[14px] border border-line bg-card px-3 py-2.5"
      style={{ animationDelay: "90ms" }}
      aria-labelledby="siguiente-paso"
    >
      <div className="flex flex-wrap items-start justify-between gap-2">
        <div className="min-w-0 flex-1">
          <p className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Ahora</p>
          <h2 id="siguiente-paso" className="mt-0.5 text-sm font-semibold">
            Siguiente paso
          </h2>
          <p className="mt-1 text-sm leading-5 text-ink">{nextStepCopy(order)}</p>
          <p className="mt-1 text-xs leading-5 text-muted">{deliveryFollowUp(order.status, Boolean(contactHref))}</p>
        </div>
        {contactHref ? (
          <a
            href={contactHref}
            target="_blank"
            rel="noopener noreferrer"
            title="Abre WhatsApp a mano. Compruki no envía. El total guardado no cambia."
            className="inline-flex h-9 shrink-0 items-center justify-center rounded-[10px] border border-line bg-canvas px-3 text-sm font-semibold text-ink hover:bg-subtle"
          >
            WhatsApp
          </a>
        ) : null}
      </div>
    </section>
  );
}
