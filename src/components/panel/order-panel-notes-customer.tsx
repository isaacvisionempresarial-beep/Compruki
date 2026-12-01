"use client";

import { useState } from "react";
import { customerMessage, whatsAppHref, type StoreOrder } from "@/lib/store-order";
import { CustomerNotice } from "@/components/panel/order-panel-customer-notice";
import { CustomerNoteActions } from "@/components/panel/order-panel-notes-customer-actions";
import { copyCustomerNoteText } from "@/components/panel/order-panel-notes-customer-copy";

export function CustomerNote({ order }: { order: StoreOrder }) {
  const text = customerMessage(order);
  const href = whatsAppHref(order.phone, text);
  const [copied, setCopied] = useState<"ok" | "fail" | null>(null);

  return (
    <div className="grid gap-3 rounded-[10px] border border-line bg-canvas px-3 py-2">
      <p className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Cliente</p>
      <label className="text-sm font-semibold" htmlFor={`mensaje-${order.id}`}>
        Mensaje para el cliente
        <textarea
          id={`mensaje-${order.id}`}
          title="Leerlo no envía el mensaje ni cobra. El total guardado no cambia."
          readOnly
          rows={4}
          value={text}
          className="mt-1 min-h-24 w-full rounded-[10px] border border-line bg-card px-3 py-2 text-sm leading-5 font-normal text-ink focus:border-accent focus:shadow-[0_0_0_3px_rgba(37,199,165,0.12)] focus:outline-none"
        />
        <span className="mt-1 block font-normal leading-5 text-muted">
          Sale del estado del pedido. Lo envías tú. Copiarlo o abrir WhatsApp no lo envía; el total guardado no cambia.
        </span>
      </label>
      <CustomerNoteActions
        orderNumber={order.number}
        href={href}
        copied={copied}
        onCopy={() => copyCustomerNoteText(order.id, text, setCopied)}
      />
      <CustomerNotice order={order} />
    </div>
  );
}
