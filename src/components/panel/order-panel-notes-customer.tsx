"use client";

import { useState } from "react";
import { customerMessage, whatsAppHref, type StoreOrder } from "@/lib/store-order";
import { CustomerNotice } from "@/components/panel/order-panel-customer-notice";

export function CustomerNote({ order }: { order: StoreOrder }) {
  const text = customerMessage(order);
  const href = whatsAppHref(order.phone, text);
  const [copied, setCopied] = useState<"ok" | "fail" | null>(null);

  function copy() {
    const node = document.getElementById(`mensaje-${order.id}`);
    if (!(node instanceof HTMLTextAreaElement)) return;
    node.focus();
    node.select();
    let copiedByCommand = false;
    try {
      copiedByCommand = document.execCommand("copy");
    } catch {
      copiedByCommand = false;
    }
    if (copiedByCommand) {
      setCopied("ok");
      return;
    }
    void navigator.clipboard.writeText(text).then(
      () => setCopied("ok"),
      () => setCopied("fail"),
    );
  }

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
      <nav aria-label="Consulta" className="flex flex-wrap items-center gap-2">
        <span className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Consulta</span>
        <button
          type="button"
          className="inline-flex h-9 items-center justify-center rounded-[10px] border border-line bg-card px-3 text-sm font-semibold text-ink hover:bg-subtle"
          aria-label={`Copiar mensaje de ${order.number}`}
          onClick={copy}
        >
          {copied === "ok" ? "Mensaje copiado" : "Copiar mensaje"}
        </button>
        {href ? (
          <a
            href={href}
            target="_blank"
            rel="noreferrer"
            title="Abrirlo no envía el mensaje. El total guardado no cambia."
            className="inline-flex h-9 items-center justify-center rounded-[10px] border border-line bg-card px-3 text-sm font-semibold text-ink hover:bg-subtle"
          >
            Abrir en WhatsApp
          </a>
        ) : null}
      </nav>
      {copied === "ok" ? (
        <p role="status" className="text-sm text-accent-strong">
          Listo para pegarlo. Desde aquí no se envía ni cambia el total guardado.
        </p>
      ) : null}
      {copied === "fail" ? (
        <p role="alert" className="text-sm font-semibold text-danger">
          No se pudo copiar. El mensaje queda seleccionado para copiarlo a mano.
        </p>
      ) : null}
      <CustomerNotice order={order} />
    </div>
  );
}