"use client";

import { STATUS_LABEL } from "@/lib/demo-data";
import {
  customerMissingReasonNote,
  customerProgressNote,
  customerSizeHoldNote,
  customerStatusNote,
  customerSteps,
  type CustomerOrder,
} from "@/lib/store-order";
import type { CustomerSizeChoice } from "@/components/store/confirmation-shared";

export {
  deliveryFollowUp,
  nextStepCopy,
} from "@/components/store/confirmation-progress-copy";

const STEP_WORD = { hecho: "Listo", ahora: "Ahora", despues: "Después" } as const;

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
  const hold = order.status === "pendiente_confirmacion" ? customerSizeHoldNote(order.lines, sizes) : "";
  const note = customerProgressNote(order.status, order.collected);
  return (
    <section aria-label="Avance" className="elevate-1 rounded-[14px] border border-line bg-card px-3 py-2.5">
      <div className="flex items-baseline justify-between gap-2">
        <p className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Avance</p>
        <p className="text-[10px] font-bold tracking-[0.06em] text-accent-strong uppercase">{STATUS_LABEL[order.status]}</p>
      </div>
      <ol className="mt-2 grid grid-cols-2 gap-1.5 sm:grid-cols-5">
        {steps.map((step) => (
          <li
            key={step.label}
            className={`rounded-[10px] border px-2 py-1.5 text-center ${
              step.state === "ahora"
                ? "border-accent/40 bg-accent/10"
                : step.state === "hecho"
                  ? "border-line bg-canvas"
                  : "border-transparent bg-subtle/60"
            }`}
            aria-current={step.state === "ahora" ? "step" : undefined}
          >
            <span className={`block text-[10px] font-bold tracking-[0.06em] uppercase ${step.state === "despues" ? "text-muted" : "text-accent-strong"}`}>
              {STEP_WORD[step.state]}
            </span>
            <span className={`mt-0.5 block text-xs leading-4 ${step.state === "despues" ? "text-muted" : "font-semibold"}`}>
              {step.label}
            </span>
          </li>
        ))}
      </ol>
      {hold ? <p className="mt-2 text-sm leading-5 font-semibold">{hold}</p> : null}
      {note ? <p className="mt-2 text-xs leading-5 text-muted">{note}</p> : null}
    </section>
  );
}
