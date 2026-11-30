"use client";

import { STATUS_LABEL } from "@/lib/demo-data";
import type { CustomerOrder } from "@/lib/store-order";

export function ConfirmationHero({
  order,
  heroEyebrow,
  heroNote,
}: {
  order: CustomerOrder;
  heroEyebrow: string;
  heroNote: string;
}) {
  return (
    <section
      className="store-hero store-rise relative overflow-hidden rounded-[18px] border border-line bg-card"
      style={{ animationDelay: "40ms" }}
    >
      <div className="absolute inset-0 bg-gradient-to-r from-card via-card to-[#e8eef5]" aria-hidden="true" />
      <div className="store-hero-glow pointer-events-none absolute inset-0 opacity-45" aria-hidden="true" />
      <div className="relative z-10 grid items-center gap-3 p-3.5 sm:grid-cols-[minmax(0,1fr)_minmax(8.5rem,12.5rem)] sm:gap-4 sm:p-4">
        <div className="min-w-0">
          <p className="text-[10px] font-bold tracking-[0.1em] text-accent-strong uppercase">{heroEyebrow}</p>
          <h1 className="store-display mt-1 text-[1.7rem] leading-tight font-extrabold tracking-[-0.03em]">{order.number}</h1>
          <p className="mt-1.5 inline-flex items-center rounded-[8px] bg-accent/15 px-2 py-0.5 text-xs font-bold text-accent-strong">
            {STATUS_LABEL[order.status]}
          </p>
          <p className="mt-1.5 text-sm leading-5 text-muted">{heroNote}</p>
        </div>
        <div className="relative isolate mx-auto w-full max-w-[12.5rem] sm:mx-0 sm:justify-self-end" aria-hidden="true">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/store/order-hero.jpg?v=1"
            alt=""
            width={640}
            height={360}
            decoding="async"
            className="h-24 w-full rounded-[14px] object-cover object-center ring-1 ring-line/80 sm:h-28"
          />
        </div>
      </div>
    </section>
  );
}
