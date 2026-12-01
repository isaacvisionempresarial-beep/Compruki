"use client";

import { ConfirmationCareEditable } from "@/components/store/confirmation-care-editable";
import { ConfirmationCareNav } from "@/components/store/confirmation-care-nav";
import { customerPayLine, type CustomerOrder } from "@/lib/store-order";

export function ConfirmationCare({ order, token }: { order: CustomerOrder; token: string }) {
  const editable = order.status === "pendiente_confirmacion" && token;

  return (
    <>
      <p className="px-0.5 text-xs leading-5 text-muted">{customerPayLine(order.status, order.collected)} Sin guía ni fecha exacta.</p>
      {editable ? (
        <ConfirmationCareEditable order={order} token={token} />
      ) : order.buyerNote ? (
        <section className="elevate-1 rounded-[14px] border border-line bg-card px-3 py-2 text-sm leading-5">
          <p className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Aviso</p><h2 className="mt-0.5 text-sm font-semibold">Aviso para la tienda</h2>
          <p className="mt-1">{order.buyerNote}</p>
        </section>
      ) : null}
      <ConfirmationCareNav />
    </>
  );
}
