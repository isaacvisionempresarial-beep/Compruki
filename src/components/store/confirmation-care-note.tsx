"use client";

import { ConfirmationCareEditable } from "@/components/store/confirmation-care-editable";
import type { CustomerOrder } from "@/lib/store-order";

export function ConfirmationCareNote({ order, token }: { order: CustomerOrder; token: string }) {
  if (order.status === "pendiente_confirmacion" && token) return <ConfirmationCareEditable order={order} token={token} />;
  if (!order.buyerNote) return null;
  return (
    <section className="elevate-1 rounded-[14px] border border-line bg-card px-3 py-2 text-sm leading-5">
      <p className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Aviso</p><h2 className="mt-0.5 text-sm font-semibold">Aviso para la tienda</h2><p className="mt-1">{order.buyerNote}</p>
    </section>
  );
}
