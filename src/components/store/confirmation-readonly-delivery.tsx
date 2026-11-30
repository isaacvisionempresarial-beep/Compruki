"use client";

import type { CustomerOrder } from "@/lib/store-order";

export function ConfirmationReadonlyDelivery({ order }: { order: CustomerOrder }) {
  return (
    <section className="elevate-1 rounded-[14px] border border-line bg-card px-3 py-2.5 text-sm leading-5">
      <p className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Destino</p>
      <h2 className="mt-0.5 text-sm font-semibold">Entrega</h2>
      <dl className="mt-2 space-y-1">
        <div>
          <dt className="sr-only">Nombre</dt>
          <dd className="font-semibold">{order.customerName}</dd>
        </div>
        <div className="flex flex-wrap gap-x-3 gap-y-0.5 text-muted">
          <dd>{order.phone}</dd>
          {order.document ? <dd>Cédula {order.document}</dd> : null}
        </div>
        <div>
          <dt className="sr-only">Dirección</dt>
          <dd>
            {order.address}
            {order.reference ? ` · ${order.reference}` : ""}
          </dd>
        </div>
        <div>
          <dt className="sr-only">Ciudad</dt>
          <dd className="text-muted">
            {order.city}
            {order.department ? ` · ${order.department}` : ""}
          </dd>
        </div>
      </dl>
      <p className="mt-2 inline-flex rounded-[8px] border border-line bg-canvas px-2 py-1 text-xs font-semibold">
        Pago contra entrega
      </p>
    </section>
  );
}
