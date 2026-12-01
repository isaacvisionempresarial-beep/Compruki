"use client";

import { OrderCrmPanelForm } from "@/components/panel/order-crm-panel-form";
import { whatsAppHref } from "@/lib/store-order";

export function OrderCrmPanel({
  orderNumber,
  customerName,
  phone,
  flash = false,
  error = null,
}: {
  orderNumber: string;
  customerName: string;
  phone: string;
  flash?: boolean;
  error?: string | null;
}) {
  const first = customerName.trim().split(/\s+/)[0] ?? "";
  const hello = first.length >= 2 ? `Hola ${first}.` : "Hola.";
  const waHref = whatsAppHref(phone, `${hello} Te escribo por tu pedido ${orderNumber}.`.slice(0, 500));

  return (
    <section className="elevate-1 mt-3 rounded-[14px] border border-line bg-card px-3 py-2" aria-labelledby="pedido-crm">
      <p className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">CRM</p>
      <h2 id="pedido-crm" className="mt-0.5 scroll-mt-24 text-sm font-semibold">
        Seguimiento (AG-07)
      </h2>
      <p className="mt-1 text-xs leading-5 text-muted">
        Crea una tarea en Clientes o abre WhatsApp a mano. No envía solo ni cambia el pedido.
      </p>
      {flash ? (
        <p role="status" className="mt-2 text-sm font-medium text-accent-strong">
          Seguimiento guardado. No se envió mensaje.
        </p>
      ) : null}
      {error ? (
        <p role="alert" className="mt-2 text-sm font-medium text-danger">
          {error}
        </p>
      ) : null}
      <OrderCrmPanelForm
        orderNumber={orderNumber}
        customerName={customerName}
        phone={phone}
        waHref={waHref}
      />
    </section>
  );
}
