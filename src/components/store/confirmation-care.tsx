"use client";

import Link from "next/link";
import { CustomerBuyerNote, CustomerCancel } from "@/components/store/confirmation-actions";
import { customerPayLine, type CustomerOrder } from "@/lib/store-order";

export function ConfirmationCare({
  order,
  token,
}: {
  order: CustomerOrder;
  token: string;
}) {
  const editable = order.status === "pendiente_confirmacion" && token;

  return (
    <>
      <p className="px-0.5 text-xs leading-5 text-muted">
        {customerPayLine(order.status, order.collected)} Sin guía ni fecha exacta.
      </p>

      {editable ? (
        <details className="elevate-1 rounded-[14px] border border-line bg-card px-3 py-2">
          <summary className="cursor-pointer">
            <span className="block text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Cuidado</span>
            <span className="mt-0.5 block text-sm font-semibold text-ink">Aviso para la tienda y cancelar</span>
          </summary>
          <div className="mt-2 space-y-2">
            <CustomerBuyerNote orderId={order.id} token={token} note={order.buyerNote} />
            <CustomerCancel order={order} token={token} />
          </div>
        </details>
      ) : order.buyerNote ? (
        <section className="elevate-1 rounded-[14px] border border-line bg-card px-3 py-2 text-sm leading-5">
          <p className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Aviso</p>
          <h2 className="mt-0.5 text-sm font-semibold">Aviso para la tienda</h2>
          <p className="mt-1">{order.buyerNote}</p>
        </section>
      ) : null}

      <nav aria-label="Vista" className="flex flex-wrap items-center gap-2 pt-0.5">
        <Link
          href="/tienda"
          title="Volver no cobra. El total guardado no cambia."
          className="inline-flex h-9 items-center justify-center rounded-[10px] bg-primary px-3 text-sm font-semibold text-on-dark"
        >
          Volver a la tienda
        </Link>
        <Link
          href="/tienda/condiciones"
          title="Leerlas no cobra. El total guardado no cambia."
          className="inline-flex h-9 items-center rounded-[10px] border border-line bg-canvas px-3 text-sm font-semibold text-ink hover:bg-subtle"
        >
          Condiciones
        </Link>
      </nav>
    </>
  );
}
